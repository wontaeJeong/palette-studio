import { normalizeSelection } from './selection-store';
import type { SelectionConfig, SelectionDependencies, SelectionSnapshot, StorageSource, ViewSettings } from './types';

const selectionKey = 'palette-studio-handoff-v1';
function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}
function read(storage: StorageSource, key: string): { value: unknown; failed: boolean } {
  try {
    const source = typeof storage === 'function' ? storage() : storage;
    const raw = source?.getItem(key);
    return { value: raw ? JSON.parse(raw) as unknown : null, failed: false };
  } catch {
    return { value: null, failed: true };
  }
}
function initial(dependencies: SelectionDependencies): SelectionConfig {
  return normalizeSelection(dependencies, { ...dependencies.designs.sets[0].config, designSelection: dependencies.designs.selection('studio') });
}
function restoreView(dependencies: SelectionDependencies, params: URLSearchParams, storage: StorageSource, currentView?: ViewSettings): ViewSettings {
  const saved = currentView ?? read(storage, 'palette-studio-view-v1').value;
  const view = object(saved) ? saved : {};
  const mode = params.get('mode') || view.mode || 'split';
  const compare = params.get('compare') || view.compare || 'slate-indigo';
  const compareMode = params.get('compareMode') || view.compareMode || 'light';
  const validPalette = dependencies.palettes.palettes.some(palette => palette.id === compare);
  return {
    mode: mode === 'light' || mode === 'dark' || mode === 'compare' ? mode : 'split',
    compare: validPalette ? compare as ViewSettings['compare'] : 'slate-indigo',
    compareMode: validPalette && compareMode === 'dark' ? 'dark' : 'light',
  };
}

export function isStudioFragment(dependencies: SelectionDependencies, params: URLSearchParams): boolean {
  return dependencies.core.hasSelectionFragment(params) || ['mode', 'compare', 'compareMode'].some(key => params.has(key));
}

export function restoreSelection(dependencies: SelectionDependencies, hash: string, storage?: StorageSource, current?: { config: SelectionConfig; view: ViewSettings }): { config: SelectionConfig; view: ViewSettings; recovery: string } {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const defaults = initial(dependencies);
  const view = restoreView(dependencies, params, storage, current?.view);
  const { core, palettes, fonts, icons, designs } = dependencies;
  const saved = current ? {value: current.config, failed: false} : read(storage, selectionKey);
  let base = saved.value;
  if (base == null) {
    const legacy = read(storage, 'palette-studio-v1').value;
    if (object(legacy)) base = {
      ...defaults, ...legacy,
      fonts: {body: legacy.bodyFont || defaults.fonts.body, code: legacy.codeFont || defaults.fonts.code, source: legacy.fontSource || defaults.fonts.source},
    };
  }
  const restored = core.restoreSelectionFragment(params, base, defaults, palettes, fonts, icons);
  const config = {...restored.config, designSelection: restored.config.designSelection ?? designs.selection('studio')};
  const readError = saved.failed && !params.has('selection') && !params.has('catalogConfig');
  return { config, view, recovery: restored.recovery || (readError ? '저장된 선택을 읽지 못했습니다. 링크의 선택값을 우선 사용합니다.' : '') };
}

export function serializeSelectionURL(url: string | URL, config: SelectionSnapshot, view: ViewSettings): string {
  const result = new URL(url);
  result.hash = new URLSearchParams({ selection: JSON.stringify(config), mode: view.mode, compare: view.compare, compareMode: view.compareMode }).toString();
  return result.href;
}

export function persistSelection(storage: StorageSource, config: SelectionSnapshot): { saved: boolean; message: string } {
  try {
    const source = typeof storage === 'function' ? storage() : storage;
    if (!source) throw Error('Storage unavailable');
    source.setItem(selectionKey, JSON.stringify(config));
    return { saved: true, message: '자동 저장됨' };
  } catch {
    return { saved: false, message: '브라우저 저장을 사용할 수 없습니다. 링크나 설정 JSON으로 보관하세요.' };
  }
}
