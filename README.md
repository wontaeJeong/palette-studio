# Palette Studio

웹 UI의 색상·스타일·폰트·아이콘·컴포넌트 표현을 선택하고, 선택 결과를 CSS·JSON·에이전트 작업지시로 내보내는 오프라인 HTML 도구입니다. 특정 프레임워크에 종속되지 않습니다.

## 실행

[Palette Studio 작업실](https://wontaejeong.github.io/palette-studio/)을 열거나, 저장소의 `index.html`을 브라우저에서 여세요. 별도의 서버나 설치가 필요하지 않습니다. `START-HERE.html`은 폰트까지 내장한 단일 파일이며 다른 폴더로 옮겨도 동작합니다.

기본 화면은 **하나의 디자인 작업실**입니다. 왼쪽에서 세트를 고르고 색상·형태·글꼴·배치·움직임·컴포넌트·아이콘을 조정하면 오른쪽의 프로젝트 미리보기에 바로 반영됩니다. 기능별 탭이나 다른 편집 화면으로 이동할 필요가 없습니다. 모바일에는 선택한 디자인의 축소 미리보기와 확대 버튼을 제공합니다.

상단 **확인 · 내보내기**에서 프로젝트 이름, 적용 범위와 프레임워크를 확인하고 모든 산출물을 생성합니다. 각 선택과 파일은 하나의 설정을 공유하며 브라우저와 CLI는 동일한 생성기를 사용합니다.

기존 `catalog.html`과 `handoff.html`은 예전 링크 호환과 독립 실행을 위해 유지합니다. `icons.html`은 SVG 표현·코드 복사·개별 저장이 필요한 경우 사용하는 독립 아이콘 브라우저입니다. 예전 팔레트·도감·핸드오프 선택 링크의 설정은 작업실에서도 읽을 수 있습니다.

GitHub Pages는 `main` 브랜치의 루트 디렉터리를 배포합니다.

## 기능

### 디자인 세트와 컴포넌트 도감

- 6개 세트: 기본 프로젝트, 설정·개인화, 입력·승인, 문서·콘텐츠, 운영·데이터, 상태·알림.
- 세트 선택 시 팔레트·스타일·본문/코드 폰트·컴포넌트 기본 표현을 적용합니다.
- 47개 요소를 한국어 설명, 정식 이름, 영문 이름, 용도로 검색할 수 있습니다.
- 입력·피드백·오버레이·탐색·콘텐츠·통계·진행 상태·데이터로 분류합니다.
- 요소별로 기본 배경 / 윤곽선 / 강조색 표현을 선택합니다. 세트를 다시 고르면 개별 표현이 초기화됩니다.
- 알림, 확인창, 드로어, 입력, 스위치, 체크박스, 탭, 페이지 이동, 접기 등의 동작을 확인할 수 있습니다.
- 모든 프리셋·요소·배치·애니메이션은 Light/Dark를 나란히 표시합니다. 도구 자체의 라이트/다크 설정은 별도로 저장하며 내보내는 프로필에 포함하지 않습니다.
- 프리셋마다 권장 팔레트 3개와 권장 요소 5~6개, 기본 메뉴 배치·애니메이션·요소별 표현을 지정합니다. 권장 요소만 표시할 수 있으며 전체 목록도 사용할 수 있습니다.
- 메뉴 배치는 상단 / 좌측 / 상단+좌측 3종입니다. 메뉴 크기와 모바일 드로어 전환 기준을 작업지시에 포함합니다.
- CSS 애니메이션은 전환 없음(0ms) / 빠른 전환(120ms) / 기본 전환(180ms) / 긴 전환(260ms) 4종입니다. 메뉴 · 전환 → 애니메이션 팔레트에서 업로드 완료 알림, 문서 저장 상태, 알림 메뉴, 탐색 서랍, 보관 확인창, 보고서 미리보기의 등장 효과를 비교합니다. 각 카드의 재생 버튼은 라이트·다크 장면을 함께 재생합니다. ¼배속은 미리보기에만 적용되며, 카드에 표시된 클래스는 내보낸 `selected-motion.css`에서 사용할 수 있습니다. 시스템 동작 줄이기 설정을 따릅니다.
- 선택은 로컬 저장소와 URL fragment에 저장합니다. 공유 링크는 같은 키트 파일에 접근할 수 있는 환경에서 선택을 복원합니다.
- 생성된 작업지시에는 선택 프로필, 범위별 실제 색상 HEX, 스타일 수치, 요소별 표현과 동작 기준을 포함합니다.

| 분류 | 요소 |
|---|---|
| 입력 | Button, Text field, Select, Switch, Checkbox, Radio group, Textarea, Slider, Date picker, File upload, Combobox |
| 피드백 | Toast, Alert |
| 오버레이 | Dialog, Drawer, Tooltip, Popover |
| 탐색 | Dropdown menu, Tabs, Breadcrumb, Pagination |
| 콘텐츠 | Card, Badge, Accordion, Empty state, Avatar, List, Separator |
| 통계 | Bar, Stacked bar, Line, Area, Donut, Pie, Histogram, Scatter, Heatmap, Sparkline |
| 진행·상태 | Progress bar, Circular progress, Stepper, Skeleton, Spinner, Error state |
| 데이터 | Metric card, Data table, Timeline |


### UI/UX 패턴 용어 사전

- [UI 패턴 용어 사전](docs/UI-PATTERN-GLOSSARY.md): 레이아웃·카드·화면 상태·여백·입력·오버레이·콘텐츠·모션 81개 용어의 의미와 구현 기준.
- [기계 판독용 용어 데이터](data/ui-pattern-glossary.json): 표준 영문명, 한국어명, 관련 기존 도감 ID와 확인 출처를 담은 확장 레퍼런스. 기존 47개 시연 요소 및 선택 프로필과 별개로 사용합니다.
- 프로젝트의 필수 디자인 시스템과 선택된 디자인 계약을 우선하며, 용어 사전은 불필요한 컴포넌트 추가나 디자인 강제를 의미하지 않습니다.

### 통계와 대시보드 미리보기

- 프로젝트 미리보기에서 지표·막대·선·도넛 차트와 진행률을 함께 비교합니다. 전체 47종은 컴포넌트 검색과 종류 필터로 확인합니다.
- 차트 8색은 선택 팔레트의 포인트색을 기준으로 생성되며, 히트맵은 수치 크기에 따른 5단계 색상과 각 단계의 글자색을 사용합니다. 데이터 시리즈와 성공·오류 등의 상태색은 별개입니다.
- 차트는 고정 샘플 데이터로 표시하며 축·단위·범례·값과 펼칠 수 있는 데이터 표를 제공합니다. 선그래프는 선 패턴과 점 모양으로도 구분합니다.
- 표 검색·진행률 정렬, 키보드 슬라이더, 단계 이동, 파일 선택 결과, 오류 재시도를 확인할 수 있습니다. 파일은 전송하지 않습니다.
- 새 요소의 표현 선택도 공유 링크·프로필·브라우저/CLI 작업지시에 포함됩니다. 미리보기는 HTML/CSS/SVG이며 실제 앱에서는 기존 차트·컴포넌트 라이브러리를 재사용합니다.

![통계와 진행률이 포함된 대시보드](previews/studio-statistics-desktop.png)

#### KPI 카드 대체 레이아웃

작업실의 **대시보드 요약 프리셋**에서 9종을 비교할 수 있습니다. 선택한 팔레트·폰트·콘셉트로 예시를 확인하고 적용하면 프로젝트 미리보기의 요약 영역이 바뀝니다. 모든 패턴은 샘플이며 실제 앱의 수치나 지표를 대체하지 않습니다.

| 프리셋 | 적합한 상황 |
|---|---|
| 카드형 (비교 기준) | 독립적인 핵심 지표를 각각 강조 |
| 분리선 요약 (Metric strip) | 목록 위 간단한 등록 수·사용량 |
| 상태 분포 바 (Segmented status bar) | 상호 배타적인 상태별 비율 |
| 조치 우선 목록 (Action-first queue) | 검토·처리 대기열, 운영 작업함 |
| 핵심 지표 + 보조 수치 | 화면의 대표 총량·비율을 중심으로 설명 |
| 예외 알림 + 요약 | 실패·기한 초과 등 먼저 조치할 예외 |
| 상태 필터 탭 (Counted status filters) | 상태별 수치를 눌러 실제 목록을 필터링 |
| 미니 추세 목록 (Sparkline metric rows) | 실제 일별·주별 시계열과 최근 값 |
| 목표 대비 진척 (Target progress summary) | 명시된 목표·할당량과 현재 실적 |

각 패턴에는 적합한 상황·피할 상황과 **패턴 작업지시 복사**가 제공됩니다. 선택은 디자인 세트를 변경해도 유지되며 `designSelection.dashboardLayout`, `AGENT-TASK.md`, `design.md`, `QA-CHECKLIST.md`에 반영됩니다. 기존 설정은 카드형으로 호환됩니다.

### 독립 콘셉트와 실제 UI 라이브러리

- 세트와 별도로 **24개 디자인 콘셉트**를 비교합니다. 정돈된 UI·콘텐츠·형태 강조·재질·기술·레트로 6개 분류와 이름·특징·용도 검색을 제공합니다. 기존 9종에 Swiss, Bento, Paper, Typographic, Gallery, Bauhaus, Geometric, Clay, Layered, Industrial, Blueprint, Pixel, Retro, Deco, Y2K를 추가했습니다.
- 같은 프로젝트에서 형태·제목 위계·구획·경계·깊이를 비교합니다. 선택한 팔레트·본문/코드 폰트·메뉴·모션은 유지됩니다. 검색 결과 밖에 있는 현재 선택도 표시하며, 추천 조합은 자동 적용하지 않습니다.
- [콘셉트별 원리·추천·출처](docs/DESIGN-CONCEPTS.md)와 [24종 비교·검증 기록](docs/DESIGN-CONCEPTS-QA.md)을 확인할 수 있습니다. 내보낸 `design.md`, 작업지시와 QA에는 선택한 콘셉트의 기준만 들어갑니다. 현대적 활용과 역사적 양식의 재해석을 구분하며 전체를 신규 트렌드로 표시하지 않습니다.
- 기존 UI/Vanilla와 Base UI, Radix Primitives, React Aria, MUI, Mantine을 선택합니다. 별도의 실제 라이브러리 영역은 로컬에 번들한 패키지의 Button·Tooltip·Dialog·Popover·알림을 실행합니다. 일반 프로젝트/도감 예시는 프레임워크 중립입니다.
- Radix·React Aria 알림은 Sonner 보조 런타임입니다. shadcn/ui는 Base UI/Radix 기반으로 복사해 관리하는 레시피이며 독립 런타임으로 설치하지 않습니다. 선택은 기존 앱의 라이브러리 교체를 승인하거나 대상 프레임워크를 자동 변경하지 않습니다.
- 라이브러리 카드의 **지표 새로고침**을 누르면 공개 GitHub REST와 npm 다운로드 API를 조회합니다. 초기 메트릭 요청은 0건이며 인증·서버가 필요 없습니다. 소스별 정상 값을 1시간 캐시하고, 부분 실패 시 이전 값·실패·조회 시각을 함께 표시합니다.
- Stars는 저장소 관심도이며 monorepo 전체일 수 있습니다. npm은 명시된 대표 패키지의 `last-week` 응답 기간 다운로드이며 CI·반복 설치를 포함합니다. Radix는 `@radix-ui/react-dialog`, shadcn은 `shadcn` **CLI 다운로드**입니다. 고유 사용자 수·품질 순위·전체 설치 기반이 아닙니다. 검증 패키지 버전과 저장소의 최신 정식 릴리스(초안·사전 릴리스 제외)는 구분됩니다.
- 라이브 지표는 선택 프로필·공유 URL·내보내기 파일에 포함되지 않습니다. 지표 조회가 차단되어도 오프라인 미리보기·내보내기는 동작합니다.

### 팔레트·스타일·폰트

- 32개 팔레트 × Light/Dark 2개 모드.
- 색상과 독립적인 6개 스타일: Operational, Soft, Outline, Editorial, Compact, Clear Boundaries.
- OFL 폰트 24종: 본문용 15종, 코드용 9종. 역할별 검색·한글 지원·글자 견본·라이선스를 확인합니다.
- 폰트 공급: 버전이 고정된 CDN 우선 / 동봉 파일 / 시스템 폰트. CDN 실패 시 동봉·시스템 폰트로 폴백합니다.
- 같은 프로젝트 UI에서 두 팔레트 비교, 데스크톱 고정 미리보기, 모바일 미리보기 확대.
- 새 앱/기존 앱 및 Light+Dark / Dark only / Light only 적용 범위 선택.

### 아이콘

- Lucide SVG 95개. 이름·한국어 검색과 카테고리 필터.
- Outline / Accent / Duotone / Filled tile 표현, 크기·선 두께 조정.
- 선택 팔레트의 Light/Dark 미리보기, SVG 복사·다운로드.
- [React 패키지](packages/icons-react/README.md)는 정적 named export, TypeScript, SSR, 접근성 속성을 지원합니다. npm 레지스트리에 공개된 패키지가 아니며 로컬 tarball로 사용합니다.

### 에이전트 핸드오프

작업실 상단의 **확인 · 내보내기**를 열어 프로젝트 이름, 기존/신규 앱, 색상 적용 범위, 레이아웃 목적, React/Vanilla/Astro와 폰트 공급 방식을 확인합니다. 아이콘과 디자인 선택값은 편집 중인 설정 그대로 전달됩니다.

| 산출물 | 내용 |
|---|---|
| `handoff-config.json` | 브라우저와 CLI에서 사용할 입력 설정 |
| `design-profile.json` | 선택값과 제약을 담은 기계 판독 프로필 |
| `design.md` | 프로젝트 디자인 기준과 적용 규칙 |
| `selected-theme.css` | 선택한 팔레트와 허용된 모드의 색상 토큰 |
| `selected-style.css` | 반경·간격·높이 등 스타일 변수 |
| `selected-motion.css` | 선택한 애니메이션과 동작 줄이기 규칙 |
| `selected-fonts.css` | 본문·코드 폰트와 공급 정책 |
| `AGENT-TASK.md` | 요소별 선택과 구현 동작을 포함한 작업지시 |
| `QA-CHECKLIST.md` | 상태·키보드·반응형·테마 검증 항목 |

브라우저에서는 개별 파일을 저장합니다. CLI는 선택한 SVG·WOFF2·라이선스와 검증 스키마도 함께 저장합니다. 기존 설정은 그대로 사용할 수 있으며, 도감 선택은 `designSelection` 필드로 추가됩니다. 브라우저와 CLI는 `data/handoff-core.js`의 생성 함수를 공유합니다.

```bash
node scripts/create-design-handoff.cjs --config handoff-config.json --out design/handoff
node scripts/create-design-handoff.cjs --config handoff-config.json --out design/handoff --check
```

`--check`는 파일을 수정하지 않고 누락·변경된 파일과 현재 선택에서 제외된 생성물을 검사합니다. 같은 폴더에 다시 생성할 때 CLI는 `.palette-studio-files.json`에 기록한 이전 생성물만 정리합니다. 과거 버전의 폴더는 마지막 디자인 프로필로 소유 목록을 복원합니다. 예전 CLI로 이미 여러 선택을 겹쳐 쓴 폴더는 이전 SVG·폰트의 소유 기록이 없으므로 새 출력 폴더에 다시 생성하세요. 제외된 생성물을 직접 편집했다면 갱신 전에 다른 이름으로 보관하세요.

## 현재 화면

다음 캡처는 현재 HTML을 오프라인 Chromium에서 실행해 생성합니다. 이미지와 UI 소스의 해시는 `previews/screenshots.json`에 기록합니다.

| 통합 작업실 · Light | 통합 작업실 · Dark |
|---|---|
| ![팔레트 선택 라이트](previews/studio-overview-light.png) | ![팔레트 선택 다크](previews/studio-overview-dark.png) |

| 글꼴을 다듬는 작업실 | 모바일 작업실 |
|---|---|
| ![미리보기를 유지하며 본문과 코드 글꼴 선택](previews/studio-fonts-desktop.png) | ![모바일 작업실과 확대 가능한 미리보기](previews/studio-mobile-light.png) |

| 콘셉트 비교 | 실제 로컬 Base UI · Light/Dark |
|---|---|
| ![24개 독립 콘셉트와 실제 프로젝트](previews/studio-concepts-desktop.png) | ![실제 Base UI 컴포넌트](previews/studio-library-base-ui.png) |

| 제목·설명·작업이 있는 알림 | 실제 메트릭의 캐시 표시 |
|---|---|
| ![다크 알림과 남은 시간 동작](previews/studio-toast-desktop.png) | ![실제 Base UI 공개 API 관측값](previews/studio-library-metrics-light.png) |

메트릭 이미지는 `previews/library-metrics-observation.json`의 실제 2026-11-14 공개 API 응답을 오프라인 캐시로 다시 표시한 화면입니다. 현재 실시간 수치라는 뜻은 아닙니다. [다크 지표](previews/studio-library-metrics-dark.png) · [모바일 지표](previews/studio-library-metrics-mobile.png) · [모바일 팝오버](previews/studio-popover-mobile.png) · [Radix](previews/studio-library-radix.png) · [React Aria](previews/studio-library-react-aria.png) · [MUI](previews/studio-library-mui.png) · [Mantine](previews/studio-library-mantine.png)

[라이브러리 내보내기 안내](previews/studio-export-desktop.png) · [모바일 내보내기](previews/studio-export-mobile.png): 화면에는 선택 라이브러리·적용 범위·필요 런타임만 간결하게 표시하고, 전체 기술 지침은 `library-README.md`로 저장합니다.

독립 실행 도구의 추가 화면:

| 디자인 도감 | 컴포넌트 Light / Dark |
|---|---|
| ![프리셋 선택과 도감](previews/design-catalog-desktop.png) | ![컴포넌트의 라이트·다크 동시 비교](previews/design-catalog-components.png) |

| 요소 상세 | 모바일 도감 |
|---|---|
| ![요소 설명과 표현 선택](previews/design-catalog-detail.png) | ![모바일 세트 선택과 컴포넌트 도감](previews/design-catalog-mobile.png) |

| 아이콘 | 에이전트 핸드오프 |
|---|---|
| ![아이콘 검색과 미리보기](previews/icon-studio-desktop.png) | ![핸드오프 설정과 문서 미리보기](previews/agent-handoff-desktop.png) |

[메뉴 배치](previews/design-catalog-layout.png) · [애니메이션](previews/design-catalog-motion.png) · [도구 다크 UI](previews/design-catalog-ui-dark.png)

추가 캡처: [폰트 선택](previews/studio-fonts-desktop.png), [모바일 팔레트](previews/studio-mobile-light.png), [모바일 아이콘](previews/icon-studio-mobile.png), [모바일 핸드오프](previews/agent-handoff-mobile.png).

## 프로젝트에 적용

기존 앱의 컴포넌트·테마 설정·폰트 로더를 우선 사용하고, 선택한 토큰을 해당 구조에 연결합니다. `dark-only`는 기존 라이트 색상을 유지합니다. 색상 토큰 선언은 모드별 단일 HEX 값으로 두고, 컴포넌트에서 `var(--color-...)`로 소비합니다.

작업지시와 프로필을 함께 전달하고, 대상 저장소에 있는 `AGENTS.md`는 유지합니다. 지침을 추가하려면 [병합 예시](agents/ROOT-AGENTS-SNIPPET.md)를 참고하세요.

프로젝트 예시의 데이터와 저장 동작은 시연용입니다. 라이브러리 지표만 명시적 새로고침으로 실제 공개 API에 연결합니다. 정적 색상 대비 검사 결과는 전체 앱의 접근성 검증을 대체하지 않으며, 실제 화면의 키보드·상태·모바일 레이아웃을 별도로 확인해야 합니다.

## 파일 구성

| 경로 | 역할 |
|---|---|
| `catalog.html`, `catalog.js`, `css/catalog.css` | 디자인 세트와 컴포넌트 도감 화면 |
| `library-metrics.js`, `library-workspace.js` | 소스별 메트릭 캐시·명시적 조회·실제 라이브러리 작업실 |
| `examples/library-preview/`, `data/ui-libraries.js` | 실제 패키지 원본·잠금 버전·공유 내보내기 레시피 |
| `data/design-concepts.js` | 독립 콘셉트 24종, 검색·분류·공유 CSS·구현 기준 |
| `component-demos.js` | 툴팁·토스트·메뉴·팝오버·모달 수명과 접근성 |
| `data/design-catalog.js` | 세트·요소·표현 정의, 선택 검증, 작업지시 규칙 |
| `src/studio/`, `assets/studio.js`, `css/workspace.css` | React 통합 편집·프로젝트 미리보기·확인 및 내보내기 |
| `src/core/`, `catalog.js` | 타입 지정 선택 상태와 독립 도감의 프리셋·컴포넌트 동작 |
| `app.js`, `css/studio.css` | 이전 단계형 편집기의 보존 소스 |
| `handoff.html`, `handoff.js`, `data/handoff-core.js` | 핸드오프 설정과 공용 생성기 |
| `scripts/create-design-handoff.cjs` | 오프라인 핸드오프 CLI |
| `css/palettes/`, `data/palettes.json` | 팔레트별 CSS와 실제 색상 데이터 |
| `css/foundation.css`, `css/styles/` | 선택적 컴포넌트 예제와 스타일 변수 |
| `css/utilities.css`, `css/tailwind-v4.css` | 일반 CSS / Tailwind v4 의미 유틸리티 |
| `font-loader.js`, `data/fonts.json`, `assets/fonts/` | 폰트 로더·카탈로그·WOFF2·라이선스 |
| `assets/icons/`, `data/icon-parts/`, `packages/icons-react/` | SVG 원본·브라우저 카탈로그·React 패키지 |
| `agents/`, `docs/`, `examples/` | 적용 계약·사용 지침·프레임워크별 예제 |
| `previews/`, `scripts/capture-previews.cjs` | 실제 브라우저 캡처와 생성 스크립트 |

## 개발·검증

개발 도구에는 Python 3.10+와 Node 22+가 필요합니다. 루트 패키지는 npm workspaces를 사용하지 않습니다. 의존성 없는 핸드오프 CLI는 설치 없이 Node 18+에서 계속 실행할 수 있습니다. 브라우저 검사에는 고정된 Playwright와 Chromium, 팔레트 보드 생성에는 Pillow를 사용합니다.

```bash
npm ci
npx playwright install chromium
npm run dev
# http://127.0.0.1:4173/
```

`dev`는 처음 한 번 빌드하고 `out/web/`을 로컬 HTTP로 제공합니다. 자동 재빌드는 하지 않으므로 소스 수정 후 중지하고 다시 실행합니다. 이미 빌드한 결과만 보려면 `npm run preview`, 하위 경로는 `npm run preview -- --base /palette-studio/ --port 4174`를 사용합니다.

```bash
npm test
npm run build
npm run check:build
npm run test:studio
npm run test:distributions
```

`build`는 canonical 팔레트 생성기를 실행하고 같은 React 소스로 두 배포본을 만듭니다. 루트 `index.html` + `assets/studio.js`는 classic 스크립트로 `file://`와 기존 Pages 경로를 지원합니다. `START-HERE.html`은 모든 라이브러리·로컬 폰트·전체 런타임 라이선스를 내장한 이동 가능한 단일 파일입니다. 독립적인 `out/web/`은 ESM 청크와 상대 경로 자료·폰트·문서·라이선스를 포함하며 실제 라이브러리를 선택할 때 해당 어댑터만 불러옵니다. 웹 배포본은 HTTP 서버가 필요합니다. 실패하면 다시 시도할 수 있고, 늦게 도착한 이전 선택은 현재 선택을 바꾸지 않습니다.

`check:build`는 파일을 다시 생성하고 이전 결과와 비교하여 커밋 산출물의 드리프트와 재현성을 검사합니다. `out/`은 커밋하지 않습니다. 기존 공개 배포 설정은 루트 classic 파일을 계속 사용하며 split 웹 결과를 자동 배포하지 않습니다. 전체 검증 범위와 측정값은 [VERIFICATION](docs/VERIFICATION.md)에 있습니다.

독립 라이브러리 미리보기의 소스·내보내기 타입 검사는 해당 폴더의 설치를 사용합니다.

```bash
npm ci --prefix examples/library-preview
npm test --prefix examples/library-preview
```

```bash
python3 scripts/vendor_fonts.py
python3 scripts/audit-fonts.py
python3 scripts/build.py
node scripts/audit.mjs
npm run build
node scripts/check-handoff-schemas.cjs
node scripts/test-design-handoff.cjs
node scripts/test-design-catalog.cjs
node scripts/test-design-concepts.cjs
node scripts/test-navigation-designs.cjs
node scripts/test-ui-libraries.cjs
node --test scripts/test-library-metrics.cjs
```

Playwright가 설치된 환경에서 실행합니다.

```bash
node scripts/check-studio-flow.cjs
node scripts/check-fonts.cjs
node scripts/check-icon-studio.cjs
node scripts/check-handoff-browser.cjs
node scripts/check-catalog-browser.cjs
node scripts/check-component-concepts.cjs
node scripts/check-component-gallery.cjs
node scripts/test-dashboard-components.cjs
CHECK_BUNDLE=1 node scripts/check-dashboard-browser.cjs
node scripts/check-library-browser.cjs
node scripts/check-library-selection.cjs
node scripts/check-navigation-library-integration.cjs
node scripts/check-library-export-summary.cjs
node scripts/check-library-metrics-browser.cjs
node scripts/capture-previews.cjs
node scripts/check-screenshot-freshness.cjs
```

## 문서·라이선스

- [통합 방법](docs/INTEGRATION.md), [에이전트 워크플로](docs/AGENT-WORKFLOW.md), [디자인 원칙](design.md), [검증 범위](docs/VERIFICATION.md)
- [폰트 카탈로그](docs/FONT-CATALOG.md), [폰트 라이선스](docs/FONT-LICENSES.md), [아이콘 사용 규칙](docs/ICON-KIT.md)
- 코드와 자체 산출물: [LICENSE](LICENSE). 폰트: 각 OFL 라이선스. Lucide SVG: 동봉 라이선스와 고정된 공식 원본.
- 외부 자료와 출처: [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md), [PROVENANCE.md](docs/PROVENANCE.md).
