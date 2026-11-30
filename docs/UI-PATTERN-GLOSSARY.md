# UI 패턴 용어 사전

영문 명칭으로 구현 요청을 구체화하려는 개발자와 에이전트를 위한 81개 UI/UX 용어 레퍼런스다. 이름, 의미, 사용할 때 지킬 점을 분리했다. 기존 47개 시연 컴포넌트와 별개의 확장 목록이며, 아래 관련 도감 ID는 구현 참고용이지 해당 패턴의 별도 시연이 이미 구현되었다는 뜻이 아니다.

기계 판독 데이터: [`data/ui-pattern-glossary.json`](../data/ui-pattern-glossary.json). 기존 선택값·프로필·내보내기 스키마를 변경하지 않는다.

## 이용 범위

- 적용할 프로젝트의 DSDS 등 필수 디자인 시스템, 프로젝트 `design.md`, 선택된 `design-profile.json`과 접근성 요구가 먼저다. 일반 용어는 그 제약 안에서 선택한다.
- 원하는 디자인을 요청할 때 용어 + 위치 + 동작 및 상태 + 반응형 제약을 명시한다. 관련 컴포넌트와 라이브러리가 이미 있으면 재사용한다.
- 모바일 중심 사전의 패턴을 데스크톱에 그대로 복제하지 않는다. 화면 목적, 데이터 밀도, 터치 및 키보드 사용에 맞춰 선택한다.
- 인스타그램 [@uxwoodytips](https://www.instagram.com/uxwoodytips/)의 공개 썸네일과 [제작자의 공개 글](https://brunch.co.kr/@cliche-cliche/409)을 2026-11-30 확인했다. 이름이 명확히 보이는 항목만 수집했으며 정의와 설계 규칙은 자체 작성했다. 개별 게시물·추가 스크롤은 로그인이 필요해 모든 게시물이나 100개 종합 이미지 전체를 열람하지 못했다. 제작자의 유료 사전 내용·그림·영상·캡션은 복제하지 않는다.

## 항목

### 레이아웃

| UI 이름 | 영문 | 의미 | 구현 시 확인 | 관련 도감 | 공개 근거 |
|---|---|---|---|---|---|
| 히어로 섹션 | Hero section | 페이지 첫 구간에 제품의 가치와 핵심 행동을 집중시킨다. | 내부 운영 화면에 습관적으로 적용하지 말고 랜딩의 주요 목표에 사용한다. | — | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |
| 벤토 그리드 | Bento grid | 서로 다른 크기의 셀을 모아 여러 주제를 한 화면에 배치한다. | 셀 크기로 중요도를 전달하고 좁은 화면에서 읽는 순서를 유지한다. | — | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |
| 분할 화면 | Split screen | 두 영역을 나란히 배치해 비교하거나 목록과 상세를 연결한다. | 독립 스크롤과 모바일 단일 열 전환을 설계한다. | — | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |
| 카드 그리드 | Card grid | 독립 객체를 카드 단위로 반복해서 배열한다. | 정렬 기준과 정보 밀도가 높은 데이터의 표·목록 대안을 검토한다. | `card` | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |
| 사이드바 레이아웃 | Sidebar layout | 주 탐색 또는 관련 작업을 화면 측면에 배치한다. | 메뉴 활성 상태, 접힌 상태, 모바일 드로어 전환을 정의한다. | — | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |
| 매거진 레이아웃 | Magazine layout | 콘텐츠 중요도에 따라 열·이미지·텍스트 블록의 비중을 다르게 둔다. | 편집형 콘텐츠에 적합하며 운영 데이터의 반복 비교에는 사용하지 않는다. | — | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |
| 대시보드 | Dashboard | 관찰과 판단에 필요한 지표·상태·작업 진입점을 한 화면에 묶는다. | 값에 기간·단위·맥락을 표시하고 모든 지표를 KPI 카드로 만들지 않는다. | `metric`, `data-table`, `line-chart` | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |
| Z 패턴 | Z-pattern | 시선이 좌우와 대각선 방향으로 이동하도록 주요 요소를 배치한다. | 간단한 소개 화면의 후보로 사용하며 복잡한 업무 흐름에는 강제하지 않는다. | — | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |
| 풀블리드 | Full bleed | 이미지 또는 강조 영역을 컨테이너 안쪽 여백 없이 가장자리까지 확장한다. | 본문의 읽기 폭과 안전 영역은 별도로 유지한다. | — | [layout](https://www.instagram.com/uxwoodytips/reel/DfloH6HFD6-/) |

### 카드 유형

| UI 이름 | 영문 | 의미 | 구현 시 확인 | 관련 도감 | 공개 근거 |
|---|---|---|---|---|---|
| 상품 카드 | Product card | 상품 이미지, 이름, 가격, 핵심 속성과 이동 동작을 묶는다. | 가격·재고 상태·비교에 필요한 속성의 순서를 일관되게 한다. | `card` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |
| 리스트 카드 | List card | 대표 정보와 보조 메타데이터를 행에 가까운 카드로 표시한다. | 행 전체 이동과 내부 보조 동작의 충돌을 방지한다. | `list`, `card` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |
| 오버레이 카드 | Overlay card | 이미지나 배경 위에 텍스트·작업 컨트롤을 겹친다. | 가변 이미지에서도 텍스트 대비를 확보하고 읽기 영역을 분리한다. | `card` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |
| 캐러셀 카드 | Carousel card | 카드 묶음을 가로로 넘겨 탐색한다. | 키보드·터치 대안을 제공하고 자동 재생을 기본값으로 삼지 않는다. | `card` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |
| 펼침 카드 | Expandable card | 요약에서 추가 내용을 같은 자리에서 확장한다. | 확장·축소 상태를 명시하고 초점과 레이아웃이 예측 가능해야 한다. | `card`, `accordion` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |
| 스와이프 카드 | Swipe card | 좌우 제스처로 카드의 작업 또는 이동을 실행한다. | 제스처 외 버튼 대안을 제공하고 되돌릴 수 있게 한다. | `card` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |
| 뒤집기 카드 | Flip card | 한 카드의 앞면과 뒷면 사이에서 서로 다른 정보를 전환한다. | 필수 정보가 hover나 모션에만 존재하지 않도록 한다. | `card` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |
| 지표 카드 | Stat card / Metric card | 핵심 숫자와 단위·기간·비교값을 표시한다. | 많은 수치를 모두 카드화하지 말고 비교에는 표·차트를 사용한다. | `metric` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |
| 선택 카드 | Selectable card | 카드 전체 또는 명시적인 컨트롤을 통해 옵션을 고른다. | 선택 가능한 개수, 선택 여부, 키보드 동작을 명확하게 한다. | `card`, `radio`, `checkbox` | [cards](https://www.instagram.com/uxwoodytips/reel/DgWEVQgozBc/) |

### 화면 상태

| UI 이름 | 영문 | 의미 | 구현 시 확인 | 관련 도감 | 공개 근거 |
|---|---|---|---|---|---|
| 처음 사용 상태 | First-use state | 아직 시작하지 않은 사용자가 첫 행동을 선택하게 한다. | 하나의 명확한 시작 행동과 필요한 최소 설명을 제공한다. | `empty` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |
| 불러오는 상태 | Loading state | 데이터 요청이나 작업의 진행을 보여준다. | 기존 콘텐츠를 유지할지 스켈레톤으로 대체할지 결정하고 중복 요청을 막는다. | `spinner`, `skeleton` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |
| 부분 로딩 상태 | Partial loading | 사용 가능한 일부 정보는 먼저 보여주고 나머지는 상태를 분리한다. | 부분 오류와 전체 오류를 구분하고 완료된 영역의 조작을 보존한다. | `skeleton`, `error-state` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |
| 빈 상태 | Empty state | 목록에 항목이 없거나 조건에 맞는 결과가 없음을 알린다. | 첫 사용·검색 결과 없음·권한 없음·오류를 서로 다른 메시지로 구분한다. | `empty` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |
| 오류 상태 | Error state | 실패한 요청이나 작업과 복구 방법을 보여준다. | 원인과 재시도·문의 등의 다음 행동을 제공하고 입력값은 보존한다. | `error-state` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |
| 오프라인 상태 | Offline state | 연결이 끊어진 상태와 사용 가능한 기능을 알린다. | 캐시 여부와 동기화 재시도를 구분하며 저장 완료를 거짓 표시하지 않는다. | `alert`, `error-state` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |
| 권한 없음 상태 | No-permission state | 접근 권한이 부족한 상황을 표시한다. | 데이터를 노출하지 않고 요청 가능한 권한 또는 이전 화면을 안내한다. | `empty`, `alert` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |
| 성공 상태 | Success state | 작업이 실제 완료되었음을 보여준다. | 짧은 피드백 또는 지속적인 결과 영역 중 결과의 중요도에 맞게 선택한다. | `toast`, `alert` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |
| 업데이트 필요 상태 | Update-required state | 호환성 또는 버전 변경으로 갱신해야 함을 보여준다. | 선택적 업데이트와 필수 업데이트를 구분하고 작업 손실을 방지한다. | `alert`, `dialog` | [states](https://www.instagram.com/uxwoodytips/reel/DgTfmxOwVej/) |

### 간격과 크기

| UI 이름 | 영문 | 의미 | 구현 시 확인 | 관련 도감 | 공개 근거 |
|---|---|---|---|---|---|
| 패딩 | Padding | 요소 경계 안쪽의 내용 여백이다. | 컴포넌트 밀도 토큰을 사용하고 동일 역할에 일관된 값을 쓴다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |
| 마진 | Margin | 요소의 경계 바깥에 만드는 간격이다. | 부모 레이아웃의 gap과 중복 적용되지 않게 한다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |
| 거터 | Gutter | 그리드 열 또는 주요 레이아웃 사이의 간격이다. | 브레이크포인트에 따른 열 수와 함께 결정한다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |
| 행간 | Line height | 연속된 텍스트 줄의 수직 간격이다. | 한국어·영문 혼합 본문, 짧은 라벨, 코드에 맞는 역할별 값을 사용한다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |
| 자간 | Letter spacing | 문자 사이의 간격을 조정한다. | 본문에서 과도한 조정으로 가독성을 해치지 않는다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |
| 섹션 간격 | Section spacing | 독립적인 내용 그룹 사이의 수직 간격이다. | 관련성이 가까운 요소보다 그룹 사이 간격을 크게 해 계층을 전달한다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |
| 컨테이너 너비 | Container width | 내용 영역의 최대 또는 유동 너비다. | 본문 읽기 폭과 운영 테이블의 필요 폭을 분리한다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |
| 세이프 에어리어 | Safe area | 화면 시스템 UI나 기기 모서리로 가려지지 않는 영역이다. | 고정 하단 행동과 모바일 입력 요소가 안전 영역을 침범하지 않게 한다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |
| 터치 영역 | Touch target | 손가락 또는 포인터가 실제로 작동시키는 영역이다. | 그림 크기와 클릭 영역을 구분하고 대상 프로젝트의 접근성 기준을 충족한다. | — | [spacing](https://www.instagram.com/uxwoodytips/reel/DgQ6yV_zqvK/) |

### 입력·탐색

| UI 이름 | 영문 | 의미 | 구현 시 확인 | 관련 도감 | 공개 근거 |
|---|---|---|---|---|---|
| 스위치 / 토글 | Switch / Toggle | 켜짐과 꺼짐의 이진 상태를 직접 전환한다. | 즉시 적용되는 설정에 사용하고 처리 실패 시 이전값을 복원한다. | `switch` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [article](https://brunch.co.kr/@cliche-cliche/409) |
| 체크박스 | Checkbox | 독립적인 동의 또는 복수 항목의 선택 여부를 표시한다. | 선택과 미선택 및 필요할 때 부분 선택 상태를 제공한다. | `checkbox` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 라디오 그룹 | Radio group | 한 그룹에서 하나만 선택한다. | 선택지와 그룹 라벨을 제공하고 화살표 키 탐색을 지원한다. | `radio` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 탭 | Tabs | 관련 콘텐츠 패널 사이를 전환한다. | 탭과 패널의 관계, 선택 상태 및 키보드 이동을 정의한다. | `tabs` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/) |
| 세그먼티드 컨트롤 | Segmented control | 작은 옵션 집합에서 모드나 보기 방식을 바꾼다. | 단일 선택인지 다중 선택인지 명시하고 탭 패널과 혼동하지 않는다. | `radio`, `tabs` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 숫자 스테퍼 | Numeric stepper | 증가·감소 버튼으로 값을 정해진 간격만큼 변경한다. | 최소·최대·증감 단위와 직접 입력 가능 여부를 정의한다. | — | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 슬라이더 | Slider | 범위 안에서 위치를 이동해 수치를 선택한다. | 현재 값, 범위·단위와 키보드 조작을 제공한다. | `slider` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 텍스트 버튼 | Text button | 글자 자체가 행동임을 전달하는 낮은 강조의 버튼이다. | 페이지 이동은 링크, 작업 실행은 버튼의 의미를 사용한다. | `button` | [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 아이콘 버튼 | Icon button | 아이콘만으로 빠른 행동을 제공한다. | 접근 가능한 이름과 명확한 포커스·터치 영역을 반드시 제공한다. | `button` | [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 휠 피커 | Wheel picker | 회전 또는 스크롤되는 선택 휠에서 값을 고른다. | 긴 선택이나 정밀 수치에는 직접 입력 또는 키보드 대안을 검토한다. | — | [article](https://brunch.co.kr/@cliche-cliche/409) |
| 스크롤바 | Scrollbar | 스크롤 영역의 현재 위치와 이동 가능한 범위를 표시한다. | 숨김으로 인해 스크롤 가능성이 사라지지 않게 하고 네이티브 동작을 존중한다. | — | [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 드래그 핸들 | Drag handle | 드래그로 영역 크기·정렬·위치를 조정하는 잡는 부분이다. | 드래그 불가능한 사용자를 위한 키보드나 버튼 대안을 마련한다. | — | [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |

### 오버레이·피드백

| UI 이름 | 영문 | 의미 | 구현 시 확인 | 관련 도감 | 공개 근거 |
|---|---|---|---|---|---|
| 팝업 | Popup | 화면 위에 나타나는 작은 창을 가리키는 넓은 표현이다. | 이 이름으로만 구현 지시하지 말고 모달·팝오버·메뉴 등 구체적인 동작을 지정한다. | — | [popup](https://www.instagram.com/uxwoodytips/p/DgU1VOBHiwD/) |
| 모달 다이얼로그 | Modal dialog | 현재 작업을 일시 중단하고 확인이나 입력에 집중시키는 대화상자다. | 배경 상호작용을 차단하고 초점 이동·가두기·복원 및 닫기 동작을 제공한다. | `dialog` | [popup](https://www.instagram.com/uxwoodytips/p/DgU1VOBHiwD/), [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [article](https://brunch.co.kr/@cliche-cliche/409) |
| 바텀시트 | Bottom sheet | 화면 아래에서 나타나는 작업 또는 정보 패널이다. | 모달 여부, 높이, 닫기 및 모바일 안전 영역을 명시한다. | `drawer`, `dialog` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [article](https://brunch.co.kr/@cliche-cliche/409) |
| 전체 화면 | Full-screen view | 기존 화면을 크게 확장하거나 전용 화면으로 전환한다. | 뒤로 가기·취소·복귀 경로를 제공하고 배경 차단이 필요한지 결정한다. | — | [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 토스트 | Toast | 작업 흐름을 유지하며 잠시 결과를 알리는 메시지다. | 중요한 오류나 복구 동작을 사라지는 메시지에만 의존하지 않는다. | `toast` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [article](https://brunch.co.kr/@cliche-cliche/409) |
| 스낵바 | Snackbar | 짧은 메시지와 실행 가능한 보조 동작을 제공하는 피드백 패턴이다. | 되돌리기 등 필요한 동작과 표시 시간, 키보드 접근성을 함께 지정한다. | `toast` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [article](https://brunch.co.kr/@cliche-cliche/409) |
| 배너 | Banner | 화면 또는 특정 영역의 상단 등 일정한 자리에 보이는 안내다. | 지속적으로 알아야 하는 상태에 사용하고 모든 배너를 긴급 alert로 만들지 않는다. | `alert` | [article](https://brunch.co.kr/@cliche-cliche/409) |
| 툴팁 | Tooltip | 요소의 의미를 짧게 설명하는 비대화형 보조 정보다. | hover와 키보드 focus를 지원하고 내부에 버튼이나 폼을 넣지 않는다. | `tooltip` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/) |
| 팝오버 | Popover | 트리거 근처에서 추가 정보나 작은 상호작용을 제공한다. | 트리거 위치·뷰포트 충돌·닫기·초점 규칙을 정의한다. | `popover` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/) |

### 콘텐츠·표시

| UI 이름 | 영문 | 의미 | 구현 시 확인 | 관련 도감 | 공개 근거 |
|---|---|---|---|---|---|
| 카드 | Card | 관련 정보를 묶은 독립적인 콘텐츠 단위다. | 목록 행이나 단순 컨테이너를 무조건 카드로 바꾸지 않는다. | `card` | [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 셀 | Cell | 표·그리드 또는 목록 안에서 하나의 항목이나 값을 구성하는 최소 영역이다. | 표는 셀과 헤더 관계, 목록은 행 단위 의미를 유지한다. | `data-table`, `list` | [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 칩 | Chip | 작은 정보 단위나 필터·선택을 나타낸다. | 필터, 선택, 제거 등 동작이 있으면 버튼 의미와 상태를 부여한다. | `badge`, `button` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 태그 | Tag | 분류나 속성처럼 내용에 붙는 라벨이다. | 정적 라벨과 클릭 가능한 분류를 구분하고 색만으로 의미를 전달하지 않는다. | `badge` | [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 배지 | Badge | 상태, 중요도, 횟수 등을 짧게 표시한다. | 정적인 배지는 불필요하게 포커스 가능한 버튼으로 만들지 않는다. | `badge` | [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/) |
| 알림 배지 | Notification badge | 미확인 알림 등의 존재 또는 개수를 표시한다. | 개수의 의미를 접근 가능한 이름으로 전달하고 읽음 상태와 동기화한다. | `badge` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 라이브 배지 | Live badge | 실시간 또는 현재 활성 상태를 강조한다. | 실제 데이터 상태에 맞춰 표시하고 지속적인 점멸을 지양한다. | `badge` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 좋아요 버튼 | Like button | 선호를 토글하는 이진 액션이다. | 선택 여부와 처리 실패를 전달하고 실제 요청 결과와 동기화한다. | `button` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 북마크 | Bookmark | 나중에 참조할 객체를 저장하거나 해제한다. | 저장됨·해제됨 상태와 저장 위치를 분명히 한다. | `button` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 별점 | Star rating | 정해진 척도의 평가 값을 선택하거나 표시한다. | 읽기 전용 평균과 편집 가능한 입력을 구분하고 텍스트 점수를 제공한다. | — | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |

### 모션·진행

| UI 이름 | 영문 | 의미 | 구현 시 확인 | 관련 도감 | 공개 근거 |
|---|---|---|---|---|---|
| 스피너 | Spinner | 예상 완료 시점을 모를 때 대기 중임을 나타낸다. | 상태 설명을 읽을 수 있게 하고 감소된 모션 설정을 존중한다. | `spinner` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/), [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/) |
| 스켈레톤 | Skeleton | 로드될 콘텐츠의 구조를 임시 자리로 표시한다. | 실제 레이아웃을 예고하며 완성된 데이터로 오인하지 않게 한다. | `skeleton` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/), [distinctions](https://www.instagram.com/uxwoodytips/reel/DfUdgerMGzp/), [comparisons](https://www.instagram.com/uxwoodytips/reel/DgOV-gPFmGc/), [article](https://brunch.co.kr/@cliche-cliche/409) |
| 시머 | Shimmer | 플레이스홀더를 따라 빛이 이동하는 로드 효과다. | 필수 정보가 아니므로 reduced-motion에서는 정적 형태로 전환한다. | `skeleton` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 펄스 | Pulse | 강조 또는 대기 중인 요소의 시각적 강도가 주기적으로 변화한다. | 의미 전달을 위해 점멸만 사용하지 않고 움직임을 최소화한다. | — | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 당겨서 새로고침 | Pull-to-refresh | 스크롤 시작점에서 아래로 당겨 내용을 갱신한다. | 키보드와 데스크톱의 명시적 새로고침 대안과 실제 작업 상태를 제공한다. | — | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 타이핑 인디케이터 | Typing indicator | 상대나 시스템이 응답을 작성 중임을 표시한다. | 실제 응답 완료와 구분하고 보조 기술에 과도한 반복 알림을 피한다. | — | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 점 로딩 | Dot loading | 여러 점의 순환 또는 변화로 진행 중임을 암시한다. | 짧은 대기에 사용하고 읽을 수 있는 상태 텍스트를 별도로 제공한다. | `spinner` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 진행 바 | Progress bar | 측정 가능한 완료 정도를 막대 형태로 표시한다. | 실제 완료율만 사용하고 불확정 진행에는 거짓 백분율을 표시하지 않는다. | `progress` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 불확정 진행 | Indeterminate progress | 완료율을 알 수 없지만 작업이 계속되는 상태를 표시한다. | 측정 가능해졌을 때 실제 값으로 전환하고 취소 여부를 안내한다. | `progress`, `spinner` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 단계 인디케이터 | Step indicator / Workflow stepper | 여러 절차 중 완료·현재·예정 단계를 보여준다. | 숫자 스테퍼와 구분하고 완료와 이동 가능 여부를 명시한다. | `stepper` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 원형 진행률 | Circular progress | 원형 궤적과 수치로 진행 정도를 나타낸다. | 백분율·단위를 글자로도 제공한다. | `circular-progress` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 스크롤 진행률 | Scroll progress | 현재 콘텐츠의 읽기 또는 스크롤 위치를 표시한다. | 작업 완료율과 혼동하지 않도록 하고 읽기에는 부가 정보로 사용한다. | `progress` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 버튼 로딩 | Button loading | 버튼에서 시작한 비동기 행동의 처리 중 상태를 나타낸다. | 너비 안정성·중복 제출 방지·실패 복구·명확한 상태명을 지킨다. | `button`, `spinner` | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |
| 컨페티 | Confetti | 특별한 성공 순간을 축하하는 일회성 장식 효과다. | 업무 흐름을 방해하지 않으며 reduced-motion에서 생략한다. | — | [motion](https://www.instagram.com/uxwoodytips/reel/DgR7-wki6PV/) |

## 헷갈리는 선택

| 비교 | 선택 기준 |
|---|---|
| Switch / Checkbox / Radio group | 즉시 이진 설정 / 독립 다중 선택 또는 동의 / 한 그룹의 단일 선택 |
| Tabs / Segmented control | 콘텐츠 패널 전환 / 짧은 모드·보기 선택 |
| Modal dialog / Bottom sheet / Popover | 집중 작업을 위한 배경 차단 / 하단 패널 / 트리거 인접 보조 작업 |
| Toast / Snackbar / Banner | 일시 결과 / 일시 결과와 관련 행동 / 지속 안내 |
| Tooltip / Popover | 설명만 / 상호작용 가능한 보조 영역 |
| Chip / Tag / Badge | 필터·선택과 같은 작은 정보 단위 / 분류 / 상태·수량 |
| Numeric stepper / Slider / Workflow stepper | 정해진 단위 증감 / 범위에서 값 선택 / 과정의 단계 표시 |
| Skeleton / Spinner / Progress bar | 로드될 구조 유지 / 완료 시점 불명 / 측정 가능한 진행 정도 |
| Cell / Card | 반복되는 행·격자의 일부 / 독립적으로 묶인 콘텐츠 |
| Padding / Margin / Gutter | 경계 안쪽 / 경계 바깥 / 그리드 열 사이 |

## 작업지시 예시

> 검토 대기열을 Sidebar layout과 Data table을 유지한 채 개선한다. 행 상세는 Popover가 아닌 Drawer로 열고, 상태별 Badge는 문구와 아이콘을 유지한다. 초기 조회는 Skeleton, 부분 응답은 Partial loading, 검색 결과 없음은 Empty state로 구분한다. 동작 결과는 Toast, 복구 가능한 삭제에는 Snackbar + Undo를 검토한다. 모바일은 안전 영역과 터치 타깃을 확인한다. DSDS와 현재 프로젝트의 지정 토큰·컴포넌트 라이브러리를 준수한다.

## 검증

- 선택한 패턴의 이름과 기능이 일치하는가?
- 라이트/다크 및 데스크톱/모바일에서 의미와 우선순위가 유지되는가?
- 로딩·부분 응답·빈 결과·오류·권한 없음·오프라인·성공 상태가 서로 구분되는가?
- 키보드, focus-visible, 접근 가능한 이름, 모션 줄이기 및 복구 경로를 확인했는가?
- 이미 있는 도감의 시연 ID를 새 컴포넌트 ID로 오인하지 않았는가?

출처에서 보이지 않은 요소를 [제작자의 전체 목록](https://www.latpeed.com/products/6yNb_)에 있는 것으로 추정하지 않는다. 사용자의 승인된 자료가 추가될 때 확인 범위를 갱신하고 중복 ID와 기존 시연 매핑을 검사한다.
