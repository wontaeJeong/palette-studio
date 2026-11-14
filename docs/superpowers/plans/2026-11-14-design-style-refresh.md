# Design Style Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Refresh nine existing concepts and add fifteen usable styles, with searchable previews and matching selected design contracts.

**Architecture:** Keep the offline vanilla workbench and shared UMD concept module. Store metadata, tokens, role recipes and exported guidance in data/design-concepts.js; generate CSS for vanilla and existing React preview adapters from that source. Update catalog discovery and the shared handoff without replacing saved selections or application architecture.

**Tech Stack:** JavaScript, CSS, existing Python bundler, Node assertions, Playwright, pinned React library preview.

**Spec:** docs/superpowers/specs/2026-11-14-design-style-refresh-design.md (approved by user with “ok”).

## Global Constraints

- 24 concepts: existing minimal, soft, editorial, compact, brutalist, glass, expressive, terminal, tactile; new swiss, bento, paper, typographic, gallery, bauhaus, geometric, clay, layered, industrial, blueprint, pixel, retro, deco, y2k.
- 6 categories; existing 32 palettes, 6 density styles, 6 task sets, 24 OFL fonts and saved IDs remain supported.
- Literal semantic HEX ownership stays in scripts/build.py. No new fonts, libraries, services or framework migration.
- Explicit palette/font/navigation/motion choices win. Interactive controls stay at least 40px. Scope remains dark-only/light-only/both.
- Offline operation, portal scoping, reduced motion/transparency, forced colors, Korean/English overflow and keyboard operation are required.
- Work only in /Users/wt.jeong/.codex/worktrees/7101/palette-studio; preserve source main and .serena. No merge or deployment.

## Review Focus

- Search punctuation and Korean composition must not become HTML or lose focus; Task 2 tests escaped/no-result input and incremental typing.
- Filtering out the selected concept must not change stored choices or hide the selection summary; Task 2 tests filtering, reload and selection independence.
- Motion none and portal roots must preserve selected appearance without accidental transforms; Task 3 tests actual library and vanilla overlays.
- Long text at 320px must remain usable with elaborate borders and large headings; Task 4 tests all concepts and reviews screenshots.
- Exported standalone CSS must include functional fallback rules and only one selected concept; Tasks 1 and 3 test all scopes, contracts and offline parity.

### Task 1: Shared concept contracts and appearance

**Files:** data/design-concepts.js, scripts/build-concepts.cjs, css/concepts.css, data/handoff-config.schema.json, data/handoff-profile.schema.json, scripts/test-design-concepts.cjs, scripts/test-concept-refresh.cjs.

**Interfaces:** Preserve concepts/get(id)/css(id)/brief(id). Add groups: {id,name}[], search(query='', group='all'): Concept[], checklist(id): string[]. Concept adds group, era, useCases, principles:{layout,typography,surface,interaction,responsive}, avoid:string[], recommended:{palettes:string[],body:string,code:string,style:string}, references:{title,url}[], reviewed:string. Tokens extend existing shape variables without semantic colors or font-family changes.

- [x] Write test-concept-refresh.cjs: assert exact 24 IDs, six nonempty groups, searchable Korean/English/whitespace, valid recommended IDs, selected metadata/guidance, all new IDs accepted by both schemas, invalid IDs rejected, and legacy normalization preserved.
- [x] Run `node scripts/test-concept-refresh.cjs`; Expected: FAIL because only nine concepts exist.
- [x] Implement structured metadata, distinct CSS role recipes, responsive/reduced-state guards and detailed brief/checklist. Preserve legacy ID order before appended IDs. Build generated CSS and extend schema enums.
- [x] Run `node scripts/test-concept-refresh.cjs` and `node scripts/test-design-concepts.cjs`; Expected: PASS. Existing test enumerates the new authoritative list while separately asserting legacy IDs.
- [x] Commit shared source, generated CSS, schemas and tests: `feat: expand shared design concepts to 24 styles`.

### Task 2: Searchable concept selection

**Files:** index.html, catalog.html, catalog.js, css/catalog.css, scripts/check-concept-discovery.cjs.

**Interfaces:** Consume groups/search/get from Task 1. Add #concept-search, #concept-group, #concept-count, #concept-current, #concept-reset. Keep [data-choose-concept] and #catalog-concept compatibility. Discovery state is local to catalog.js and never serialized.

- [x] Write browser test: offline index/catalog have 24 cards; search Swiss and Korean terms; filter material; selected item remains selected when hidden; no results/reset; typing retains focus and caret; concept selection retains palette/fonts/navigation/motion; reload restores concept; 390px keyboard selection works.
- [x] Run `NODE_PATH=/private/tmp/palette-workspace-qa/node_modules node scripts/check-concept-discovery.cjs`; Expected: FAIL missing discovery controls.
- [x] Add accessible search/category/count/current/empty state UI, partial discovery rendering, escaped metadata, recommendation labels and reference links. Keep selection focus with preventScroll, share URLs and old dropdowns.
- [x] Run discovery test plus check-preset-recommendations.cjs and check-studio-flow.cjs; Expected: PASS.
- [x] Commit: `feat: add searchable categorized concept discovery`.

### Task 3: Shared exports, motion and actual library previews

**Files:** data/handoff-core.js, data/ui-libraries.js if needed, workspace.js, catalog.js, component-demos.js, library-workspace.js, examples/library-preview/src/shared.tsx, examples/library-preview/src/preview.css, generated library assets, scripts/test-concept-handoff.cjs, scripts/check-concept-library.cjs.

**Interfaces:** Consume brief/checklist/css from Task 1. Add motion?:string to PreviewOptions; pass data-ps-motion to preview and portal roots. All .ps-* surfaces and controls use the same generated concept CSS from selected-style.css or css/concepts.css; adapter CSS only defines library-specific base behavior.

- [x] Write tests: each concept exports its own brief and QA at all three scopes; CLI selected CSS matches core and --check is nonmutating; one selected CSS contract; selected fonts unchanged. Browser test asserts new shape rules in each library and glass/expressive/brutalist overlays, motion none and reduced settings.
- [x] Run the handoff and browser tests; Expected: FAIL missing QA and motion/role integration.
- [x] Wire shared checklist and selected contract. Propagate motion to vanilla and React scopes, remove duplicated per-concept adapter rules, keep overlay positions and original library behavior. Build pinned library sources with `npm ci`, `npm test`, `npm run build` in examples/library-preview.
- [x] Run test-concept-handoff.cjs, test-design-handoff.cjs, test-ui-libraries.cjs, check-handoff-schemas.cjs, check-concept-library.cjs, check-library-browser.cjs and check-component-concepts.cjs; Expected: PASS.
- [x] Commit: `feat: synchronize concept exports and library surfaces`.

### Task 4: Browser verification, documentation and offline delivery

**Files:** scripts/check-concept-visuals.cjs, scripts/check-component-concepts.cjs, scripts/capture-previews.cjs if needed, docs/DESIGN-CONCEPTS.md, README.md, design.md, agents/DESIGN-CONTRACT.md, docs/INTEGRATION.md, START-HERE.html, previews and verification result artifacts.

**Interfaces:** Consume the finished 24-concept UI and contracts. Save a reproducible visual contact sheet and concise 24-row evidence table, with at least three visible distinctions per concept, source dates, responsive/fallback results and limitations.

- [x] Add browser coverage for all 24 concepts at desktop/390/320 in both modes with long text, meaningful computed geometry checks, screenshot capture, control/error/focus states and none/reduced/forced-color behavior. Update old hardcoded nine-card assertions.
- [x] Run new browser suite; Expected: all usable states pass, or a reproducible visual failure guides a narrowly scoped fix.
- [x] Inspect actual screenshots/contact sheets, repair verified clipping or indistinct styles with a reproducing assertion, document the 24 design contracts and recommendations. Preserve source links and public/project design.md distinction.
- [x] Run all existing pure tests and impacted browser regressions, `node scripts/audit.mjs`, `python3 scripts/bundle.py`, standalone offline browser tests, `node scripts/capture-previews.cjs`, `node scripts/check-screenshot-freshness.cjs`, `git diff --check`; Expected: PASS. Browser commands use the existing external Playwright NODE_PATH and approved local execution when needed.
- [x] Commit: `docs: verify and document refreshed design catalog`.

### Task 5: Whole-branch review and completion

**Files:** Review package and ledger in the plan scratch workspace; any fixes belong to files above.

**Interfaces:** Entire branch against baseline 54c77a1 and approved spec. No publishing interfaces.

- [ ] Request one fresh whole-branch review with spec, plan, tests, Review Focus and recorded decisions.
- [ ] Classify findings by user impact; reproduce material defects with failing tests, fix and rerun the affected suite plus final checks.
- [ ] Confirm clean feature worktree, only intended changes, source main safely up to date, and recorded evidence; commit any fixes.
- [ ] Provide implementation summary, verification evidence, limitations, branch/worktree and local preview entry point. Keep branch available for review; do not merge or deploy.
