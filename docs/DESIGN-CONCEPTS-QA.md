# 디자인 콘셉트 검증 기록

검증일: 2026-11-14. Chromium에서 실제 작업실 DOM과 라이브러리 컴포넌트를 검사했다.

## 비교 조건과 관찰

모든 비교는 Slate Blue, Operational, Pretendard/D2Coding, 동일한 프로젝트 콘텐츠를 사용한다. 비교 이미지는 실제 DOM을 복제한 구획의 위쪽 760px를 보여준다. 이미지 아래쪽 잘림은 비교 프레임의 의도적인 크롭이며, 전체 화면의 가로 넘침·입력·버튼은 별도 브라우저 검사로 확인했다. 12개 비교 이미지를 직접 확인했으며 아래는 이름이나 반경 외에 관찰되는 차이다.

| 콘셉트 | 관찰 1 | 관찰 2 | 관찰 3 | 비교 이미지 |
|---|---|---|---|---|
| `minimal` | 작은 제목과 일정한 시작축 | 그림자 없는 얇은 외곽 | 수치·본문의 평면 구획 | [라이트](../previews/concepts/ordered-light.png) · [다크](../previews/concepts/ordered-dark.png) |
| `soft` | 넓은 섹션 간격 | 큰 둥근 구획 | 얕은 하단 그림자 | [라이트](../previews/concepts/ordered-light.png) · [다크](../previews/concepts/ordered-dark.png) |
| `compact` | 작고 굵은 제목 | 조밀한 표 행과 섹션 간격 | 작은 모서리와 평면 경계 | [라이트](../previews/concepts/ordered-light.png) · [다크](../previews/concepts/ordered-dark.png) |
| `swiss` | 굵은 제목과 촘촘한 자간 | 직각 구획 | 강한 상단 규칙선 | [라이트](../previews/concepts/ordered-light.png) · [다크](../previews/concepts/ordered-dark.png) |
| `bento` | 크기가 다른 수치 모듈 | 반복되는 둥근 경계 | 모듈 사이의 일정한 간격 | [라이트](../previews/concepts/ordered-light.png) · [다크](../previews/concepts/ordered-dark.png) |
| `editorial` | 크고 가벼운 제목 | 제목 아래 가로 규칙선 | 상하 경계 중심의 읽기 면 | [라이트](../previews/concepts/content-light.png) · [다크](../previews/concepts/content-dark.png) |
| `paper` | 문서식 제목·본문 간격 | 이중 상단선 | 불투명 평면 구획 | [라이트](../previews/concepts/content-light.png) · [다크](../previews/concepts/content-dark.png) |
| `typographic` | 매우 크고 굵은 제목 | 좁은 제목 자간 | 하단 규칙선과 평평한 면 | [라이트](../previews/concepts/content-light.png) · [다크](../previews/concepts/content-dark.png) |
| `gallery` | 가벼운 제목 | 넓은 콘텐츠 여백 | 가로 외곽을 줄인 구획 | [라이트](../previews/concepts/content-light.png) · [다크](../previews/concepts/content-dark.png) |
| `brutalist` | 굵고 강한 제목 | 직각 2px 경계 | 한 방향 오프셋 그림자 | [라이트](../previews/concepts/bold-light.png) · [다크](../previews/concepts/bold-dark.png) |
| `expressive` | 큰 제목과 굵기 대비 | 비대칭 곡선의 카드 | 주요 버튼의 넓은 곡선 | [라이트](../previews/concepts/bold-light.png) · [다크](../previews/concepts/bold-dark.png) |
| `bauhaus` | 굵고 정렬된 제목 | 한쪽만 둥근 구획 | 둥근 제어부와 사각 구획의 대비 | [라이트](../previews/concepts/bold-light.png) · [다크](../previews/concepts/bold-dark.png) |
| `geometric` | 열린 제목 자간 | 각진 구획과 비대칭 곡선 | 장식층의 모서리 표시 | [라이트](../previews/concepts/bold-light.png) · [다크](../previews/concepts/bold-dark.png) |
| `glass` | 탐색 영역의 재질층 | 불투명 본문 구획 | 부드러운 모서리와 얕은 깊이 | [라이트](../previews/concepts/material-light.png) · [다크](../previews/concepts/material-dark.png) |
| `tactile` | 단단한 중간 크기 제목 | 8px 구획 곡선 | 낮은 하단 깊이 | [라이트](../previews/concepts/material-light.png) · [다크](../previews/concepts/material-dark.png) |
| `clay` | 넓고 둥근 구획 | 안쪽 광택과 바깥 깊이 | 굵은 제목과 분명한 입력 경계 | [라이트](../previews/concepts/material-light.png) · [다크](../previews/concepts/material-dark.png) |
| `layered` | 단계가 구분되는 면 | 어긋난 바깥 경계 | 제목과 본문의 일정한 시작축 | [라이트](../previews/concepts/material-light.png) · [다크](../previews/concepts/material-dark.png) |
| `terminal` | 열린 제목 간격 | 점선 구획 | 직각과 그림자 없는 면 | [라이트](../previews/concepts/technical-light.png) · [다크](../previews/concepts/technical-dark.png) |
| `industrial` | 작고 굵은 제목 | 두꺼운 상단 경계 | 2px 프레임과 작은 곡선 | [라이트](../previews/concepts/technical-light.png) · [다크](../previews/concepts/technical-dark.png) |
| `blueprint` | 정렬된 제목·주석형 라벨 | 직각 면 | 이중으로 보이는 모서리 규칙선 | [라이트](../previews/concepts/technical-light.png) · [다크](../previews/concepts/technical-dark.png) |
| `pixel` | 굵고 열린 제목 | 계단 형태의 직각 외곽 | 선명한 구획과 넓은 표 행 | [라이트](../previews/concepts/retro-light.png) · [다크](../previews/concepts/retro-dark.png) |
| `retro` | 제목 띠 | 직각 패널 | 이중 하단 깊이 | [라이트](../previews/concepts/retro-light.png) · [다크](../previews/concepts/retro-dark.png) |
| `deco` | 가운데 정렬된 제목 | 제목의 이중 규칙선 | 본문 구획의 상하 이중선 | [라이트](../previews/concepts/retro-light.png) · [다크](../previews/concepts/retro-dark.png) |
| `y2k` | 굵은 섹션 제목 | 둥근 제어부와 카드 | 가장자리 광택과 하단 깊이 | [라이트](../previews/concepts/retro-light.png) · [다크](../previews/concepts/retro-dark.png) |

## 재현 가능한 검사

- `scripts/check-concept-visuals.cjs`: 24종 × 라이트/다크 × 1440/390/320px. 긴 한글·공백 없는 영문, 문서·미리보기 넘침, 입력 유효성, 포커스, 비활성 버튼, 40px 조작 높이, 재질의 투명도 줄이기 대체 표시. [48개 데스크톱 측정값](../previews/concepts/checks.json)을 저장한다.
- `scripts/check-concept-discovery.cjs`: index/catalog/START-HERE에서 네트워크를 차단하고 검색, 분류, 특수문자, 결과 없음, 초기화, 선택 유지·복원, 모바일 키보드 선택을 검사한다.
- `scripts/check-concept-library.cjs`: Base UI, Radix, React Aria, MUI, Mantine의 실제 컨트롤·포털에서 신규 형태와 굵은 경계·비대칭·재질 계열, 모션 없음, 강제 색상 대체 표시를 검사한다.
- `scripts/check-component-concepts.cjs`: 24개 일반 컴포넌트, 모달·툴팁·토스트·팝오버·메뉴, Escape·포커스 복원, 모션 줄이기와 강제 색상을 검사한다.
- `scripts/test-concept-handoff.cjs`: 모든 콘셉트와 세 가지 범위에서 선택 CSS·design.md·작업지시·QA, 폰트 독립성, CLI 일치와 비수정 `--check`를 검사한다.

브라우저 검사는 외부에 설치된 Playwright의 `NODE_PATH`를 지정해 실행한다. `SKIP_CONCEPT_CAPTURES=1`은 이미지 파일 쓰기만 생략한다. `PALETTE_URL=file:///절대경로/START-HERE.html`로 시각·라이브러리 검사를 오프라인 번들에 적용할 수 있다.

## 최종 검토 회귀 검사

`scripts/check-concept-regressions.cjs`는 기존 드롭다운의 포커스 유지, 선택한 스타일의 주의사항, 5개 라이브러리 × Glass/Y2K × 라이트/다크 × 데스크톱/390px의 팝업·팝오버·토스트를 검사한다. 장식층의 실제 크기가 각 표면 안에 머무는지 확인하며, 라이브러리의 fixed 위치 지정도 유지되는지 검사한다.

최종 독립 검토에서 발견한 드롭다운 포커스 이동과 React Aria/Mantine 재질층의 뷰포트 확장을 재현한 뒤 수정했다. 회귀 검사는 120개 라이브러리 표면 조합을 통과했다. 정적 위치의 표면에 낮은 우선순위의 containing block을 제공하므로 기존 fixed/absolute 위치 지정을 보존한다. 선택 시 주의사항도 같은 원본에서 표시한다.

수정 후 순수/계약 검사 19개와 브라우저 스크립트 16개를 모두 다시 통과했다. 단일 HTML에서도 5개 라이브러리의 Glass/Y2K 재질층 범위를 별도로 확인했다. 기존 캡처 34개와 콘셉트 비교 12개를 최종 소스로 갱신했으며 freshness 검사도 통과했다. 선언된 대비 검사 11,392건의 실패는 0건이다.

## 확인 범위와 제한

레이아웃과 상호작용은 Chromium에서 확인했다. Safari/Firefox, 실제 터치 장치, 화면 읽기 프로그램의 음성 출력은 이번 검증에 포함하지 않았다. 대비 감사는 선언된 의미 색상 쌍을 검사하며 모든 재질 픽셀 조합의 전수 대비 측정은 아니다. 비교 이미지에는 hover/pressed/error 등 모든 순간 상태가 함께 보이지 않으므로 동작 검사를 함께 봐야 한다.

스타일의 참고 출처와 검토일은 [콘셉트 문서](DESIGN-CONCEPTS.md)에 기록했다. 역사적 양식도 포함하며 24개 전체를 2026년의 신규 유행이나 순위로 주장하지 않는다.
