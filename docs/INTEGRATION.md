# 기존 앱 / React / Tailwind 통합

## 기존 앱

이 키트는 특정 앱의 전체 소스를 분석한 결과물이 아닙니다. 기존 정의를 변경할 때는 내보낸 `design-profile.json`의 scope를 우선합니다. 다크만 변경할지, 라이트만 변경할지, 두 모드를 바꿀지는 적용 대상에 맞게 선택합니다.

1. 확인·내보내기 단계에서 기존 앱 / 다크만으로 내보내면 `selected-theme.css`에 다크 선언만 담깁니다.
2. 기존 `html[data-theme="dark"]` 등 프로젝트의 canonical 테마 정의에 선언값을 병합합니다. 기존 토큰 이름과 다른 역할만 명시적으로 매핑합니다. 새 override 파일을 계속 쌓지 않습니다.
3. 기존 앱 대비 검증의 전경·배경 쌍을 갱신합니다. 키트의 `data/contrast-pairs.json`에서 실제 사용 쌍을 참고하세요. 이 키트의 검사기는 그 프로젝트 테스트를 대체하지 않습니다.

확인된 이전 토큰 이름은 모두 새 카탈로그에 있습니다. 예: `--color-canvas`, `--color-raised`, `--color-line-strong`, `--color-status-passed`, `--color-sev-critical`, `--color-card-active`, `--color-code-bg`. `docs/LEGACY-MAP.md`에 전체 목록을 제공합니다. 이 이름들이 React 클래스 이름이라는 뜻은 아닙니다. 기존 `.card`, `.badge` 등의 컴포넌트 클래스는 유지하고 색상 속성을 의미 토큰에 연결하세요.

**원래 라이트 토큰을 유지하려면 두 모드가 들어 있는 단일 팔레트 파일을 통째로 import하지 마세요.** 미리보기의 새 라이트안은 비교 후보입니다.

## 신규 앱: plain CSS

`examples/vanilla/index.html`은 더블클릭으로 실행됩니다. 제품용 최소 경로는 팔레트 1개 + 필요한 스타일입니다. `.cp-scope` 예제 컴포넌트를 사용한다면 foundation 뒤에 스타일을 import하세요. 의미 토큰만 가져오면 foundation과 utilities는 필요 없습니다.

팔레트 단일 파일은 `:root`에 light 기본값, `:root[data-theme="dark"]`에 dark 값을 둡니다. 전체 팔레트 파일은 `[data-palette][data-theme]` 조합을 지원하며 여러 미리보기를 한 페이지에서 독립적으로 표시합니다. 전체 파일은 비교 화면용입니다. 제품에 불필요한 32종을 싣지 마세요.

## Tailwind v4

```css
@import "tailwindcss";
@import "./palette-studio/css/palettes/graphite-plum.css";
@import "./palette-studio/css/tailwind-v4.css";
```

```tsx
<button className="rounded-lg border px-4 py-2 cp-bg-accent cp-text-on-accent cp-border-accent hover:cp-bg-accent-hover hover:cp-border-accent-hover focus-visible:outline-3 focus-visible:outline-offset-3 [outline-color:var(--color-focus)]">
  프로젝트 추가
</button>
```

의미값은 `@theme inline`의 `var()` 별칭으로 합치지 않고, `@utility`에서 토큰을 속성값으로 소비합니다. `css/utilities.css`는 일반 CSS용, `css/tailwind-v4.css`는 Tailwind 빌드 입력용입니다. 둘을 동시에 import하지 마세요. `@utility` 파일은 브라우저에 직접 주입하지 않습니다. Tailwind 공식 문서의 custom utilities 방식에 맞춘 소스 예제입니다. 프로젝트 버전과 빌드 환경에서 최종 컴파일을 확인하세요.

기존 `bg-*` 클래스와 충돌하지 않게 `cp-` 접두사를 씁니다. 다크 색상은 `data-theme`가 토큰을 바꾸므로 같은 의미 클래스가 두 모드에 그대로 적용됩니다. 색상에 `dark:` 클래스를 중복 작성할 필요가 없습니다. 레이아웃·아이콘 등 실제 모드별 구조 차이에만 프로젝트의 다크 variant를 사용하세요.

## React

`examples/react/ThemeProvider.tsx`는 React 앱에 합쳐 쓸 수 있는 소스 예제입니다. `light/dark/system` 설정과 로컬 저장, OS 테마 변경을 다룹니다. 기존 ThemeProvider가 있으면 이 파일을 추가하지 말고 기존 구현에 필요한 값만 연결하세요.

첫 페인트 깜박임을 줄이는 `examples/theme-init.js`는 `<head>`에서 CSS보다 먼저 실행할 수 있습니다. CSP가 있는 앱은 기존 nonce/hash 또는 외부 script 정책에 맞춰 사용하세요. 그 정책을 완화할 필요는 없습니다. SSR이면 서버 쿠키·기존 프레임워크 테마 처리와 중복되지 않게 조정합니다.

폰트 선택은 컬러 변경 범위와 별개이며 두 모드에 공통입니다. 기존 로더에 `design-profile.json`의 fonts 정책을 병합하세요. 통합 작업실과 CLI의 `selected-theme.css`는 색상 토큰을, `selected-fonts.css`는 글꼴 선언을 담당합니다. 선택한 스타일 수치가 필요하면 `selected-style.css`도 연결하고, 각 파일은 한 번만 import합니다. 라이선스·CSP·경로는 `docs/FONTS.md`를 따릅니다.

포털로 렌더링하는 dialog/tooltip은 토큰을 읽는 DOM 범위 밖으로 나가지 않도록 합니다. 앱 토큰을 `html`에 두면 보통 body 포털도 상속합니다. 일부 패널에만 토큰을 둘 때는 포털 컨테이너도 같은 테마 범위로 맞춰야 합니다. 미리보기는 각 테마 범위 안에 dialog를 배치합니다.

## OpenCode 연동

로컬 공용 카탈로그로 둘 때는 예를 들어 `~/design-kits/palette-studio/`에 압축을 풀고 OpenCode 작업지시에서 **실제 절대 경로**를 지정합니다. 앱에는 채택한 CSS·프로필·짧은 규칙만 넣어도 됩니다. 앱별 프로필을 고정해 공용 카탈로그를 바꿔도 기존 앱의 디자인이 자동으로 흔들리지 않게 하세요.

앱 저장소 안에 보관한다면 권장 위치는 `design/palette-studio/`, 내보낸 프로필은 `design/design-profile.json`, 선택 CSS는 `design/selected-theme.css`입니다. UI의 프로필 `$schema` 경로는 이 구조를 기준으로 합니다. 다른 위치로 저장하면 `$schema` 경로도 조정하세요. 프로필 안의 integration 경로는 키트 루트 기준입니다.

자동으로 사용자 전역 설정을 수정하는 스크립트는 없습니다. `agents/ROOT-AGENTS-SNIPPET.md`를 기존 앱 `AGENTS.md`에 병합하거나, `agents/opencode.instructions.example.json`의 instructions 항목을 기존 `opencode.json`에 병합합니다. 경로 예시는 앱 루트 아래 `design/palette-studio/`에 키트를 둔 기준입니다. 실제 경로를 바꾸면 참조도 바꾸세요. Superpowers 활성화는 사용자의 기존 워크플로를 따릅니다.

## 파일 변경·검사

생성 원본은 `scripts/build.py`입니다. JSON과 CSS를 따로 손으로 바꿔 drift를 만들지 마세요. `node scripts/audit.mjs`는 모든 테마와 생성 CSS의 값 일치도 확인합니다. raw ramp에 대해서는 접근성 승인 결과를 제공하지 않습니다. 색상 변경 후에는 기존 앱의 실제 상태·겹침·focus-ring을 별도로 확인하세요.

## 독립 콘셉트와 컴포넌트 미리보기

작업실의 여섯 세트는 업무 시작점이고, 24개 콘셉트는 별도로 선택하는 형태·타이포 위계·재질 기준입니다. 정돈된 UI·콘텐츠·형태 강조·재질·기술·레트로 6개 분류와 한국어/영어 검색으로 탐색합니다. 전체 ID와 적용 원리는 [DESIGN-CONCEPTS.md](DESIGN-CONCEPTS.md)에 있습니다. 기존 9개 ID와 누락 시 세트별 기본 매핑(studio/precision → minimal, bloom → soft, editorial → editorial, console → compact, signal → brutalist)은 유지합니다. 새 콘셉트 선택은 팔레트·폰트·메뉴·모션·개별 요소 표현을 변경하지 않습니다. 검색과 필터는 내보낸 프로필에 포함하지 않습니다.

`data/design-concepts.js`가 브라우저와 CLI의 단일 원본입니다. `node scripts/build-concepts.cjs`는 미리보기용 `css/concepts.css`와 콘셉트 문서를 생성합니다. 내보내기의 `selected-style.css`에는 선택한 콘셉트 하나만 같은 함수로 들어갑니다. 샘플 클래스명을 앱의 클래스라고 가정하지 말고 `--concept-*`를 현재 컴포넌트에 연결하세요. 형태·위계·깊이는 콘셉트가, 밀도·컨트롤 크기는 스타일이 담당하며 본문/코드 글꼴 선택은 그대로 유지합니다.

포털 루트에 `data-theme`, `data-palette`, `data-style`, `data-concept`를 전달합니다. Glass의 장식층은 내비게이션·팝오버·대화상자에 제한되고 본문에는 불투명 의미 표면을 유지합니다. 선택된 재질도 토큰의 literal HEX 규칙과 dark-only 색상 범위를 바꾸지 않습니다.

프레임워크 중립 예시는 통계·진행 상태·데이터 요소를 포함해 47종입니다. 툴팁은 고정 앵커·hover/focus·Escape 후 재열기를 지원하며 인터랙티브 내용은 별도 Popover를 씁니다. Toast는 최대 3개, 남은 시간 기준 hover/focus 일시정지, 되돌리기, 영구 오류 안내를 제공합니다. 모달에서 실행하는 알림은 해당 모달 아래 DOM에 두고 top layer로 표시해 보이면서도 조작 가능하게 합니다. 기존 앱에서는 이미 사용하는 접근성 라이브러리를 우선 재사용하세요.

검증: `node scripts/test-concept-refresh.cjs`, `node scripts/test-concept-handoff.cjs`, `node scripts/check-concept-discovery.cjs`, `node scripts/check-concept-visuals.cjs`, `node scripts/check-concept-library.cjs`, `node scripts/test-design-concepts.cjs`, `node scripts/check-component-concepts.cjs`(Playwright), 기존 카탈로그·작업실·handoff 회귀 검사, `node scripts/audit.mjs`. 최종 단일 HTML은 `python3 scripts/bundle.py`로 다시 만듭니다.

## 실제 UI 라이브러리 비교와 내보내기

`uiLibrary`는 색상·콘셉트·프레임워크와 독립된 선택입니다. 이전 설정은 `vanilla`(기존 UI 재사용)로 정규화됩니다. Base UI, Radix Primitives, React Aria, MUI, Mantine을 고르면 작업실의 별도 실제 라이브러리 영역에서 Button · Tooltip · Dialog · Popover · 알림을 비교합니다. 프로젝트와 컴포넌트 도감 예시는 계속 프레임워크 중립이며, 실제 패키지를 사용한 화면으로 표시하지 않습니다. 기존 앱에서는 선택한 참고 라이브러리보다 현재 앱의 컴포넌트·Provider를 우선합니다.

- Base UI는 자체 Toast, MUI는 Snackbar/Alert, Mantine은 자체 Notifications를 사용합니다. Radix와 React Aria의 알림은 명시적으로 Sonner입니다. React Aria의 alpha Toast API는 사용하지 않습니다. Radix Primitives에는 스타일된 Button이 없으므로 실제 Trigger에 연결한 네이티브 버튼이 올바른 예입니다.
- 모든 외부 대상은 React 런타임이 필요합니다. Astro는 `@astrojs/react`와 클라이언트 island, Vanilla 대상은 의도적인 React root/bundle 추가가 필요합니다. 선택 버튼은 실제 예시가 보이도록 미리보기 내부를 스크롤하고 모바일에서는 기존 확대 미리보기를 엽니다. 선택 패널 위치와 포커스는 유지합니다. 미리보기 선택만으로 프레임워크가 변경되지 않으며 UI와 `library-README.md`에서 이 조건을 표시합니다.
- shadcn/ui는 독립 런타임 패키지가 아니라 복사해서 관리하는 컴포넌트 레시피입니다. Base UI/Radix 선택 시 실제 선택 HEX의 `shadcn-tokens.css`가 함께 나옵니다. 현재 컴포넌트의 Tailwind 매핑에 연결하고 과거 `hsl(var(...))` 래퍼를 제거해야 합니다. `shadcn` CLI 다운로드를 컴포넌트 사용량으로 해석하지 않습니다.

`data/ui-libraries.js`의 순수 `recipe(config,catalog)`를 `PaletteHandoff.libraryFiles`가 공유합니다. 확인·내보내기 화면과 독립 handoff 화면 및 CLI는 같은 파일을 생성합니다. `library-theme.ts`에는 허용된 색상 모드의 실제 HEX만 있고 제외 모드는 `applyLibraryTokens(existing,mode)`가 기존 값을 그대로 반환합니다. `library-components.tsx`, 실제 `library-adapter.tsx`, `library-shared.tsx`, `library.css`, 정확한 의존성 목록 `library-packages.json`, 적용 설명이 함께 나옵니다. 내보내기 화면의 짧은 한국어 안내는 선택 라이브러리·색상 범위·React 또는 Astro 요구사항을 요약합니다. 전체 기술 지침은 생략하지 않고 `library-README.md`에 저장합니다. 이 샘플 전체로 앱을 대체하지 말고 이미 쓰는 Provider에 토큰/shape/font를 병합하세요. 폰트 파일과 OFL은 기존 CLI의 fonts 폴더 내보내기를 사용합니다.

포털은 선택 색상·본문 폰트·콘셉트 변수를 가진 별도 DOM 컨테이너 안에 렌더합니다. 실제 앱에 매핑할 때도 해당 스코프와 모드가 포털까지 이어져야 합니다. Light/Dark 예시는 각각 별도 Base UI Provider, Sonner toaster ID, Mantine notification store와 MUI 상태를 소유합니다. 한쪽 알림이 다른 쪽에 복제되지 않으며 해제 시 React root와 포털을 제거합니다. Mantine CSS는 파서로 `.ps-library` 안에 한정하고 CssBaseline 같은 전역 reset은 사용하지 않습니다. 유지해야 할 필수 오류는 토스트에만 두지 마세요.

사용자 실행에는 npm이나 네트워크가 필요하지 않습니다. 번들은 classic script이며 `START-HERE.html`에 그대로 인라인됩니다. 개발 재빌드는 다음과 같습니다.

```bash
cd examples/library-preview
npm ci
npm test
npm run build
cd ../..
node scripts/test-ui-libraries.cjs
node scripts/check-library-browser.cjs  # Playwright + Chromium 필요
python3 scripts/bundle.py
```

원본은 `examples/library-preview/src/`, 버전과 무결성은 `package-lock.json`에 고정합니다. 빌드는 `assets/library-preview.js`, 스코프 CSS, `data/library-sources.js`(같은 실제 소스를 내보내는 생성물), 완전한 `assets/library-preview-LICENSES.txt`를 만듭니다. 번들 재배포 시 전체 라이선스와 고지를 유지하세요. npm tarball에 누락된 한 MIT 라이선스는 `examples/library-preview/licenses/`에 출처와 함께 보존합니다. 검증한 패키지 버전과 온라인 최신 정식 릴리스/다운로드 지표는 별개입니다. 메타데이터는 초기 로드에서 네트워크를 요청하지 않습니다.

## 라이브러리 지표와 오프라인 경계

카드의 **지표 새로고침**만 원격 조회를 시작합니다. `library-metrics.js`의 `PaletteLibraryMetrics.createClient({fetch,storage,now,timeoutMs,ttlMs})`는 `load(library,{force})`, `peek(id)`를 제공합니다. 기본 TTL은 1시간, 소스 요청 제한은 동시에 3개, 슬롯을 확보한 뒤 시작하는 타임아웃은 8초입니다. 같은 카드의 진행 중 조회는 공유합니다. UI 버튼은 `force:true`로 명시적으로 재조회하며, `peek`와 최초 렌더링은 캐시만 읽습니다. 타임아웃 응답이 늦게 도착해도 정상 값으로 반영하지 않습니다.

GitHub 저장소의 stars, `/releases/latest`의 최신 정식 릴리스(게시된 non-prerelease 릴리스, 초안 제외), npm `downloads/point/last-week/<encoded-package>`를 독립적으로 조회합니다. 이 엔드포인트의 404는 “최신 정식 릴리스 없음”으로 표시합니다. 사전 릴리스나 초안까지 없다는 뜻은 아닙니다. 저장소 릴리스는 monorepo의 다른 패키지 릴리스일 수 있고, 카드의 **검증 버전**을 바꾸지 않습니다. npm이 반환한 시작·종료 날짜와 대표 패키지를 그대로 표시합니다. shadcn은 CLI 다운로드이며 Radix의 대표 패키지 수치를 전체 Radix 사용량으로 해석하지 않습니다.

소스마다 정확한 정수, 원본 링크, 정상 조회 시각(UTC), 캐시/기한 경과/오류 상태를 표시합니다. 0은 실제 응답이 0일 때만 유효합니다. 실패·403/429·오프라인·잘못된 JSON/수치/날짜/패키지 응답은 이전 정상 값을 지우지 않으며, 서버가 브라우저에 노출한 재시도 헤더가 있으면 그 시각을 표시합니다. `localStorage` 접근자·읽기·쓰기 실패는 메모리 캐시로 계속 동작하고 나중에 새로고침할 수 있습니다. 차단된 저장소에서는 재시작 후 캐시 복원을 보장하지 않습니다.

`palette-library-metrics:v1:<id>:<source>` 캐시는 관측값 전용입니다. 디자인 설정, `design-profile.json`, 공유 URL, UI/CLI 생성 파일은 변동 지표를 포함하지 않습니다. 대상 앱에 메트릭 클라이언트를 설치할 필요가 없습니다. 오프라인 번들 및 일반 미리보기는 원격 지표 없이 동작하며, 폰트 CDN을 선택한 경우의 기존 폰트 요청 정책은 별도입니다.

```bash
node --test scripts/test-library-metrics.cjs
node scripts/check-library-metrics-browser.cjs  # 실제 UI/client, HTTP 경계만 fixture
node scripts/smoke-library-metrics.cjs          # 선택 실행: 실제 공개 API, Base UI 한 카드
```

마지막 명령은 네트워크와 공개 API 가용성/할당량에 의존하므로 결정적 CI에 포함하지 않습니다. 성공 시 `previews/library-metrics-observation.json`을 실제 응답으로 갱신하므로, 화면 증거를 새로 유지하려면 이어서 캡처와 freshness 검사를 실행하세요.

## 메뉴 선택

작업실의 **메뉴 · 전환**에서 메뉴 위치, 구성과 선택 표시를 각각 선택합니다.
- 위치: 상단, 왼쪽, 상단+왼쪽
- 구성: 목록, 그룹, 아이콘
- 선택 표시: 옆선, 밑줄, 알약, 채움, 테두리, 점

프리셋마다 기본 조합이 다릅니다. 팔레트를 바꿔도 메뉴 선택은 유지됩니다. 미리보기의 프로젝트·설정 메뉴를 눌러 선택 표시와 화면 전환을 확인할 수 있습니다.

`designSelection.navigationStyle`과 `navigationStructure`가 설정 JSON, 프로필, 공유 링크에 저장됩니다. 기존 설정에 두 값이 없으면 해당 프리셋의 기본값을 사용합니다. `selected-style.css`에 선택한 메뉴 CSS가 포함되고 `design.md`와 작업지시에 같은 선택 및 마크업 예시가 들어갑니다. 대상 앱에서는 기존 내비게이션을 우선하며 경로 이동은 링크, 화면 내 동작은 버튼으로 연결합니다. 색상 범위가 제한된 경우 기존 테마 토큰을 유지하세요.


## 통계·진행 상태 컴포넌트

`data/dashboard-components.js`는 추가 28종의 선택·동작 계약이며 `data/design-catalog.js`가 기존 요소와 함께 정규화합니다. 이전 설정에는 새 요소의 프리셋 기본 표현이 자동으로 채워집니다. 브라우저와 CLI가 같은 선택을 내보내며, `dashboard-demos.js`와 `css/dashboard.css`는 고정 샘플의 미리보기 소스입니다. 앱에 이 도감 전체를 추가할 필요는 없습니다.

`--color-chart-1..8`은 팔레트별 범주형 시리즈, `--color-heatmap-1..5`와 `--color-on-heatmap-1..5`는 순차 색상과 해당 값의 글자색입니다. 생성 원본은 `scripts/build.py`입니다. 상태 결과에는 기존 status/severity 의미 토큰을 사용하고, 증가·감소를 자동으로 성공·실패로 해석하지 않습니다. 제품의 기존 차트 패키지에 선택 범위의 토큰을 연결하며, 축·단위·범례·직접 값·표 대안을 유지하세요. 선언된 대비 검사는 시리즈 간 식별성이나 색각 이상 적합성의 인증이 아닙니다.

검증: `node scripts/test-dashboard-components.cjs`, `CHECK_BUNDLE=1 node scripts/check-dashboard-browser.cjs`, `node scripts/check-component-gallery.cjs`, `node scripts/audit.mjs`.

### 대시보드 요약 레이아웃

작업실의 대시보드 요약 프리셋은 개별 `metric`, `card`, 차트의 표현 방식과 별개로 상단 요약의 정보 구조를 선택합니다. `data/design-catalog.js`의 `dashboardLayouts`가 명칭·사용 조건·작업지시의 원본입니다. `designSelection.dashboardLayout`은 공유 링크와 프로필에 저장되고 브라우저/CLI에서 같은 계약으로 내보냅니다. 생략한 과거 설정은 `cards`로 정규화됩니다. 디자인 세트를 바꿔도 이 선택은 유지되며 기존 앱에서는 요청한 대시보드 영역만 개선합니다.

- 분리선 요약·핵심 지표 강조는 수치의 위계를 정리합니다. 상태 분포 바는 동일한 분모에 속하는 서로 배타적인 범주에만 적용하고 겹치는 상태를 합산하지 않습니다.
- 조치 우선·예외 요약은 실제 대응이 필요한 항목을 우선합니다. 0건을 경고로 표시하지 않습니다. 상태 필터는 실제 목록과 동일한 조회 범위의 개수를 사용하고 키보드·빈 결과를 지원합니다.
- 미니 추세에는 실제 시계열이, 목표 진척에는 명확한 목표·분모가 필요합니다. 추세·목표를 샘플 수치로 만들어 내지 않습니다.

미리보기의 샘플은 `src/studio/DashboardSummary.tsx`에 있고, 스타일은 `css/dashboard.css`의 KPI 레이아웃 영역입니다. 실제 앱에 도감을 복제하지 말고 기존 컴포넌트·필터·접근성 계약에 선택한 구조를 연결하세요. `node scripts/test-dashboard-layouts.cjs`와 빌드 후 `node scripts/check-dashboard-layouts.cjs`로 선택·핸드오프·상태 비율·필터·좁은 화면·오프라인 동작을 확인합니다.

## 프리셋 추천과 현재 선택

컴포넌트 표현과 메뉴 선택 표시의 `프리셋 추천`은 선택한 세트의 기본 디자인이고, `선택됨`은 현재 적용한 디자인입니다. 메뉴 배치·구성·전환 속도는 옵션과 필드 아래에서 추천값을 확인합니다. 개별 변경 후에도 추천 기준은 유지되며 내보내기에는 실제 선택이 반영됩니다.

다이얼로그·패널·토스트·툴팁·팝업 메뉴는 상세 미리보기에 바로 표시됩니다. 동작 확인 버튼으로 실제 열기·닫기를 확인할 수 있습니다.


## 콘셉트 CSS와 실제 라이브러리의 적용 순서

기본 라이브러리 CSS 뒤에 `selected-style.css`와 `selected-motion.css`를 한 번씩 연결합니다. 내보낸 `library-components.tsx`는 이 순서를 사용합니다. `data-concept`와 `data-ps-motion`을 본문 스코프와 포털에 함께 전달하세요. 공통 CSS는 일반 예시의 클래스와 `data-concept-part` 역할, `.ps-control`/`.ps-surface`를 같은 생성 원본에서 처리합니다. 앱에서는 해당 역할을 현재 선택자에 연결하고 프리뷰 클래스를 전제로 구조를 재작성하지 않습니다.

콘셉트의 반경·경계·깊이·제목 위계와 스타일의 간격·본문·컨트롤 크기는 서로 다른 축입니다. 명시적인 본문·코드 폰트 선택이 우선하며, `none` 모션은 눌림 이동도 제거합니다. Glass의 기능 레이어와 Y2K의 광택은 별도 장식층이며 읽기 면은 불투명합니다. 투명도 줄이기·강제 색상에서는 장식층을 제거합니다. 외부 출처는 참고 링크이며 선택이나 내보내기에 네트워크가 필요하지 않습니다.
