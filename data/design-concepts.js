/* Shared design vocabulary. Semantic colors and explicit font families belong to the profile. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.PaletteDesignConcepts = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const reviewed = '2026-11-14';
  const groups = [
    {id:'ordered',name:'정돈된 UI'}, {id:'content',name:'콘텐츠'},
    {id:'bold',name:'형태 강조'}, {id:'material',name:'재질'},
    {id:'technical',name:'기술'}, {id:'retro',name:'레트로'},
  ];
  const sources = {
    gallery:{title:'VIBE DESIGN · 스타일 레퍼런스',url:'https://d.playwithai.fun/'},
    bento:{title:'Bento Grid · 모듈 구성',url:'https://d.playwithai.fun/style/bento-grid'},
    bauhaus:{title:'Bauhaus · 형태와 균형',url:'https://d.playwithai.fun/style/bauhaus'},
    refero:{title:'Refero · 디자인 시스템 문서',url:'https://styles.refero.design/'},
    expressive:{title:'Google · Expressive design research',url:'https://design.google/library/expressive-material-design-google-research'},
    material:{title:'Apple · Materials',url:'https://developer.apple.com/design/human-interface-guidelines/materials'},
    trends:{title:'Canva · 2026 design trends',url:'https://www.canva.com/newsroom/news/design-trends-2026/'},
  };
  // Values: control radius, surface radius, border width, space, title size, weight, tracking, elevation.
  const definitions = [
    {id:'minimal',name:'미니멀 · Minimal',group:'ordered',era:'지속적인 기본 원리',
      traits:['평면 구획','여백 위계','절제된 제목'],use:'범용 제품,설정,프로젝트 관리',
      layout:'평면 구획과 일정한 정렬축을 사용하고 같은 내용에 카드를 중첩하지 않습니다.',type:'보통 크기의 제목과 중간 굵기를 사용하고 수치는 별도 위계로 구분합니다.',surface:'그림자 없는 얇은 경계와 작은 곡선을 사용합니다.',interaction:'주요 동작만 강조하고 보조 동작은 명확한 경계와 포커스로 구별합니다.',avoid:'정보 그룹 없이 카드만 반복하지 않습니다.',
      recommend:['zinc-zinc','slate-blue','inter','jetbrains-mono','operational'],values:[6,8,1,16,24,650,'-0.025em','none'],refs:['refero']},
    {id:'soft',name:'소프트 · Soft',group:'ordered',era:'현대적 제품 UI',
      traits:['둥근 그룹','넓은 간격','얕은 깊이'],use:'개인화,협업,설정',
      layout:'연관된 입력을 둥근 그룹으로 묶고 섹션 사이에는 넓은 여백을 둡니다.',type:'완만한 굵기의 제목과 긴 설명의 행간을 확보합니다.',surface:'큰 곡선과 얕은 그림자를 사용하되 입력 경계는 분명히 남깁니다.',interaction:'주요 버튼과 입력의 곡선을 일치시키고 눌림은 색상과 경계로 표시합니다.',avoid:'모든 라벨과 상태를 알약 모양으로 만들지 않습니다.',
      recommend:['pearl-lavender','warm-coral','suit','geist-mono','soft'],values:[14,24,1,22,26,650,'-0.03em','0 6px 18px #00000012'],refs:['gallery']},
    {id:'editorial',name:'에디토리얼 · Editorial',group:'content',era:'읽기 중심의 현대적 활용',
      traits:['큰 제목','가로 규칙선','읽기 폭'],use:'문서,위키,콘텐츠',
      layout:'제목 아래 규칙선으로 본문을 나누고 읽기 폭과 메타정보 위치를 일정하게 유지합니다.',type:'크고 가벼운 제목과 작은 라벨의 대비를 사용하며 선택한 본문 폰트를 유지합니다.',surface:'카드의 양옆 경계를 줄이고 상하 규칙선으로 문서 구획을 만듭니다.',interaction:'읽기 흐름을 막지 않는 보조 동작과 밑줄 링크를 사용합니다.',avoid:'세리프 폰트나 밝은 종이색을 자동으로 강제하지 않습니다.',
      recommend:['paper-ink','warm-burgundy','noto-serif-kr','ibm-plex-mono','editorial'],values:[2,2,1,24,32,500,'-0.04em','none'],refs:['trends','refero']},
    {id:'compact',name:'컴팩트 · Compact',group:'ordered',era:'밀도 높은 제품 UI',
      traits:['촘촘한 행','정렬된 수치','작은 제목'],use:'운영,데이터,관리 콘솔',
      layout:'섹션 간격과 표의 행 높이를 줄이고 수치와 상태 열을 일정한 축에 정렬합니다.',type:'작은 제목에 분명한 굵기를 주고 수치는 tabular-nums로 정렬합니다.',surface:'작은 모서리와 평면 경계로 공간을 절약합니다.',interaction:'정보 행이 조밀해도 입력과 버튼의 조작 높이는 40px 이상 유지합니다.',avoid:'컨트롤과 포커스 영역을 정보 밀도에 맞춰 축소하지 않습니다.',
      recommend:['navy-cyan','slate-steel','ibm-plex-sans-kr','ibm-plex-mono','compact'],values:[3,4,1,10,21,700,'-0.015em','none'],refs:['refero']},
    {id:'brutalist',name:'브루탈리스트 · Brutalist',group:'bold',era:'역사적 양식의 재해석',
      traits:['굵은 경계','직각 프레임','오프셋 깊이'],use:'프로젝트,포트폴리오,승인',
      layout:'직각 구획과 강한 구분선으로 주요 정보와 작업을 분리합니다.',type:'굵은 제목과 짧은 라벨을 사용하되 긴 본문은 일반 굵기로 유지합니다.',surface:'2px 경계와 한 방향 오프셋 그림자로 구획을 구별합니다.',interaction:'버튼의 단단한 하단 경계가 눌릴 때 낮아지며 모션 없음에서는 위치가 고정됩니다.',avoid:'강한 외곽선으로 표의 모든 셀을 둘러싸지 않습니다.',
      recommend:['neutral-monochrome','charcoal-ruby','wanted-sans','space-mono','contrast'],values:[0,0,2,16,30,850,'-0.04em','4px 4px 0 var(--color-line-strong)'],refs:['gallery','trends']},
    {id:'glass',name:'글래스 · Glass',group:'material',era:'현대적 기능 레이어',
      traits:['떠 있는 탐색','재질층','불투명 본문'],use:'내비게이션,팝오버,대화상자',
      layout:'내비게이션과 오버레이를 본문 위의 기능 레이어로 분리합니다.',type:'보통 굵기 제목과 읽기 쉬운 라벨로 재질보다 내용을 우선합니다.',surface:'기능 레이어에 광택 장식과 흐림을 제한하고 본문은 불투명 의미 표면을 유지합니다.',interaction:'투명도 줄이기나 흐림 미지원 환경에서는 광택층을 제거하고 경계와 불투명 면을 남깁니다.',avoid:'읽기 영역 전체를 투명하게 만들거나 배경에 따라 텍스트 대비가 달라지게 하지 않습니다.',
      recommend:['midnight-periwinkle','slate-turquoise','geist','geist-mono','soft'],values:[12,18,1,18,26,600,'-0.025em','0 10px 26px #00000022'],refs:['material']},
    {id:'expressive',name:'익스프레시브 · Expressive',group:'bold',era:'현대적 제품 UI',
      traits:['비대칭 곡선','강한 제목','주요 동작 구분'],use:'협업,프로젝트,입력',
      layout:'주요 행동과 연관 정보를 큰 그룹으로 묶어 작업 순서를 드러냅니다.',type:'큰 제목과 강한 굵기를 사용하고 보조 라벨은 작고 간결하게 둡니다.',surface:'비대칭 곡선과 강한 경계를 사용하여 기능별 구획을 구별합니다.',interaction:'주요 버튼의 형태를 강조하되 상태 변화는 짧고 모션 선택을 따릅니다.',avoid:'의미 없는 반복 움직임이나 모든 버튼의 동일한 강조를 피합니다.',
      recommend:['warm-coral','slate-lime','wanted-sans','jetbrains-mono','soft'],values:[18,'26px 8px 26px 8px',2,22,34,850,'-0.045em','none'],refs:['expressive']},
    {id:'terminal',name:'터미널 · Terminal',group:'technical',era:'기술 UI의 현대적 활용',
      traits:['직각 프레임','점선 구획','정렬된 상태'],use:'개발 도구,작업 로그,운영',
      layout:'직각 프레임과 규칙적인 행으로 작업과 상태를 정렬합니다.',type:'제목의 간격을 넓히고 수치는 고정 폭 숫자로 표시하며 본문 폰트는 선택값을 유지합니다.',surface:'점선 구획과 얇은 직각 경계를 사용하고 그림자를 없앱니다.',interaction:'상태 문구와 아이콘을 유지하고 장식 커서 점멸은 사용하지 않습니다.',avoid:'본문 전체를 코드 폰트로 바꾸거나 네온색으로 의미를 대체하지 않습니다.',
      recommend:['navy-cyan','forest-mint','ibm-plex-sans-kr','d2coding','compact'],values:[0,0,1,12,22,650,'0.015em','none'],refs:['refero','trends']},
    {id:'tactile',name:'택타일 · Tactile',group:'material',era:'현대적 재질 표현',
      traits:['낮은 입체감','하단 경계','눌림 피드백'],use:'입력,설정,작업 도구',
      layout:'짧은 작업 단위별로 제어부를 묶고 동작 사이에 충분한 간격을 둡니다.',type:'중간 크기의 단단한 제목과 읽기 쉬운 라벨을 사용합니다.',surface:'낮은 하단 그림자와 8px 곡선으로 손에 닿는 구획을 표현합니다.',interaction:'누르는 버튼만 깊이가 낮아지고 입력이나 읽기 표면은 움직이지 않습니다.',avoid:'윤곽 없는 저대비 뉴모피즘으로 입력 경계를 지우지 않습니다.',
      recommend:['sand-copper','warm-sage','suit','source-code-pro','operational'],values:[8,12,1,18,26,700,'-0.02em','0 3px 0 var(--color-line-strong), 0 8px 18px #00000012'],refs:['trends']},
    {id:'swiss',name:'스위스 · Swiss',group:'ordered',era:'지속적인 기본 원리',
      traits:['비대칭 제목','정렬축','강한 규칙선'],use:'정보 서비스,문서,브랜드',
      layout:'같은 시작축을 유지하고 제목과 작은 라벨의 비대칭 배치로 정보를 나눕니다.',type:'굵고 큰 제목, 짧은 행간, 넓은 메타정보 간격을 대비시킵니다.',surface:'직각 면과 두꺼운 상단 규칙선을 사용하고 그림자는 없앱니다.',interaction:'선과 굵기로 현재 항목을 구별하며 포인트색은 주요 행동에 집중합니다.',avoid:'비대칭을 위해 읽기 순서를 바꾸지 않습니다.',
      recommend:['neutral-monochrome','charcoal-ruby','inter','ibm-plex-mono','outline'],values:[0,0,1,20,34,800,'-0.04em','none'],refs:['gallery']},
    {id:'bento',name:'벤토 · Bento',group:'ordered',era:'현대적 모듈 구성',
      traits:['다른 크기 모듈','주요 정보 우선','규칙적인 간격'],use:'프로젝트,대시보드,서비스 소개',
      layout:'주요 수치를 넓은 모듈에 놓고 나머지 정보를 작은 모듈로 정렬합니다. DOM 순서는 유지합니다.',type:'모듈 제목은 짧게, 핵심 수치는 크게 표시해 스캔 순서를 만듭니다.',surface:'일정한 곡선과 간격으로 서로 다른 크기의 구획을 연결합니다.',interaction:'카드 안의 실제 동작에만 포커스를 주며 구획 전체를 가짜 버튼으로 만들지 않습니다.',narrow:'좁은 미리보기에서는 모듈을 한 열로 쌓고 주요 정보부터 읽히게 합니다.',avoid:'중첩 카드로 같은 내용을 여러 번 둘러싸지 않습니다.',
      recommend:['slate-blue','pearl-lavender','geist','geist-mono','soft'],values:[10,20,1,18,28,750,'-0.035em','none'],refs:['bento']},
    {id:'paper',name:'페이퍼 · Paper',group:'content',era:'문서 양식의 현대적 활용',
      traits:['불투명 종이면','이중 규칙선','주석 위계'],use:'노트,문서,지식 관리',
      layout:'문서 단위의 넓은 여백과 제목 아래의 주석 영역으로 읽기 순서를 만듭니다.',type:'편안한 제목과 넓은 본문 행간을 사용하고 메타정보는 작은 크기로 분리합니다.',surface:'불투명 면과 이중 상단선을 사용하며 텍스트 뒤에 종이 잡음을 넣지 않습니다.',interaction:'작성과 읽기 영역을 경계로 나누고 입력 포커스를 명료하게 표시합니다.',avoid:'종이 질감을 위해 읽기 대비를 낮추지 않습니다.',
      recommend:['paper-ink','stone-sand','noto-serif-kr','ibm-plex-mono','editorial'],values:[3,3,1,24,29,550,'-0.02em','1px 2px 0 var(--color-line)'],refs:['trends']},
    {id:'typographic',name:'타이포그래픽 · Typographic',group:'content',era:'현대적 타이포 위계',
      traits:['큰 글자 대비','굵은 제목','절제된 장식'],use:'콘텐츠,포트폴리오,프로젝트 소개',
      layout:'제목을 독립적인 큰 영역으로 두고 본문과 메타정보는 같은 축에 맞춥니다.',type:'매우 큰 제목과 작은 라벨의 크기 대비를 사용하되 긴 한글 제목은 자연스럽게 줄바꿈합니다.',surface:'평평한 면과 하단 규칙선으로 제목을 강조하고 장식 그림자는 쓰지 않습니다.',interaction:'텍스트 동작은 밑줄이나 경계로 구별하고 과도한 자간 애니메이션은 사용하지 않습니다.',avoid:'제목을 한 줄에 고정하거나 글자를 잘라 장식하지 않습니다.',
      recommend:['neutral-monochrome','warm-burgundy','wanted-sans','source-code-pro','editorial'],values:[0,0,1,22,40,850,'-0.05em','none'],refs:['trends','refero']},
    {id:'gallery',name:'갤러리 · Gallery',group:'content',era:'지속적인 콘텐츠 구성',
      traits:['넓은 여백','낮은 경계 밀도','캡션 위계'],use:'콘텐츠 목록,자료실,포트폴리오',
      layout:'콘텐츠 사이의 넓은 여백과 동일한 시작축으로 읽기 구획을 구분합니다.',type:'가벼운 제목과 작은 캡션을 사용하고 중요한 수치는 분명한 크기로 둡니다.',surface:'구획의 가로 경계를 최소화하고 읽기 면에는 그림자를 쓰지 않습니다.',interaction:'실제 링크와 버튼을 구별해 표시하며 이미지가 없어도 정보 구조를 유지합니다.',avoid:'샘플에 없는 사진이나 데이터를 장식용으로 추가하지 않습니다.',
      recommend:['neutral-monochrome','stone-sand','source-sans-3','geist-mono','editorial'],values:[2,2,1,30,30,450,'-0.025em','none'],refs:['refero']},
    {id:'bauhaus',name:'바우하우스 · Bauhaus',group:'bold',era:'역사적 양식의 재해석',
      traits:['원과 사각','비대칭 구획','형태 대비'],use:'프로젝트,문화 콘텐츠,포트폴리오',
      layout:'원형 제어부와 사각 정보 구획을 대비시켜 기능 그룹을 구분합니다.',type:'굵은 제목과 간결한 라벨을 같은 정렬축에 배치합니다.',surface:'한쪽 곡선을 가진 면과 두꺼운 규칙선으로 비대칭 균형을 만듭니다.',interaction:'주요 버튼은 둥글게, 정보 구획은 각지게 표현하며 의미 색상은 보존합니다.',avoid:'원색 장식 때문에 상태 색상을 재정의하지 않습니다.',
      recommend:['charcoal-ruby','slate-blue','gothic-a1','space-mono','contrast'],values:[24,'0 24px 0 0',2,20,32,800,'-0.035em','none'],refs:['bauhaus']},
    {id:'geometric',name:'지오메트릭 · Geometric',group:'bold',era:'기하 형태의 현대적 활용',
      traits:['각진 구획','모서리 표시','정렬 패턴'],use:'기술 제품,프로젝트,정보 서비스',
      layout:'반복되는 정렬축과 각진 구획으로 주요 영역을 분리합니다.',type:'제목은 강한 굵기와 약간 열린 간격으로 형태와 대비시킵니다.',surface:'비상호작용 장식층의 모서리 선과 절제된 비대칭 곡선을 사용합니다.',interaction:'컨트롤은 온전한 사각 조작 영역을 유지하고 포커스를 잘라내지 않습니다.',avoid:'clip-path로 입력이나 버튼의 포커스 링을 자르지 않습니다.',
      recommend:['slate-teal','midnight-periwinkle','suit','jetbrains-mono','outline'],values:[2,'2px 18px 2px 18px',1,20,29,750,'0.005em','none'],refs:['gallery']},
    {id:'clay',name:'클레이 · Clay',group:'material',era:'현대적 재질 표현',
      traits:['부드러운 볼륨','넓은 곡선','분명한 입력'],use:'개인화,설정,협업',
      layout:'넓은 곡선의 그룹 사이에 충분한 여백을 두어 부피감을 구별합니다.',type:'중간 크기의 굵은 제목과 편안한 라벨로 표면에 묻히지 않게 합니다.',surface:'넓은 곡선과 안쪽 광택·바깥 그림자를 결합하되 입력의 선을 남깁니다.',interaction:'버튼의 낮은 눌림만 허용하며 텍스트·표면 전체는 움직이지 않습니다.',avoid:'입체감을 만들기 위해 대비가 낮은 입력이나 과도한 그림자를 사용하지 않습니다.',
      recommend:['pearl-lavender','warm-coral','suit','geist-mono','soft'],values:[18,28,1,24,28,750,'-0.03em','inset 0 2px 0 #FFFFFF55, 0 6px 0 var(--color-line), 0 12px 24px #00000018'],refs:['gallery','trends']},
    {id:'layered',name:'레이어드 · Layered',group:'material',era:'기능 중심의 깊이 표현',
      traits:['단계별 깊이','겹치는 구획','역할 분리'],use:'작업 공간,설정,대화상자',
      layout:'배경과 본문, 오버레이를 단계로 나누고 읽기 순서는 유지합니다.',type:'본문 제목보다 오버레이 제목을 명료하게 구분하되 동일한 폰트 선택을 따릅니다.',surface:'어긋난 얇은 바깥 경계와 낮은 깊이로 겹친 면을 표현합니다.',interaction:'떠 있는 창의 닫기와 포커스 복원을 유지하고 장식층은 클릭을 받지 않습니다.',avoid:'장식 레이어 때문에 입력이나 클릭 영역을 가리지 않습니다.',
      recommend:['slate-indigo','sand-amber','pretendard','jetbrains-mono','operational'],values:[7,10,1,20,27,650,'-0.025em','3px 3px 0 var(--color-canvas), 4px 4px 0 var(--color-line-strong), 7px 7px 0 var(--color-surface)'],refs:['material']},
    {id:'industrial',name:'인더스트리얼 · Industrial',group:'technical',era:'도구형 UI의 재해석',
      traits:['단단한 프레임','넓은 라벨','정렬된 제어부'],use:'운영 도구,장비 관리,데이터',
      layout:'라벨과 제어부를 일정한 축에 맞추고 기능 그룹을 굵은 선으로 구분합니다.',type:'작고 굵은 제목과 열린 라벨 간격, 정렬된 숫자를 사용합니다.',surface:'2px 외곽과 두꺼운 상단 경계를 가진 작은 곡선의 프레임을 사용합니다.',interaction:'동작 버튼의 굵은 경계를 유지하고 상태는 문구와 기호를 함께 표시합니다.',avoid:'작업 맥락과 관계없는 경고 줄무늬를 반복하지 않습니다.',
      recommend:['slate-steel','sand-amber','ibm-plex-sans-kr','ibm-plex-mono','compact'],values:[3,3,2,14,24,800,'0.025em','none'],refs:['refero']},
    {id:'blueprint',name:'블루프린트 · Blueprint',group:'technical',era:'정밀 도면의 재해석',
      traits:['정밀한 규칙선','모서리 단서','주석형 라벨'],use:'개발 도구,기술 문서,관측',
      layout:'규칙적인 정렬축과 주석형 라벨로 정보의 위치를 명확하게 표시합니다.',type:'중간 굵기 제목과 정렬된 숫자, 넓은 메타정보 간격을 사용합니다.',surface:'직각 면과 모서리에 제한된 선 장식을 사용하며 텍스트 뒤에 격자를 깔지 않습니다.',interaction:'장식선과 입력 경계를 구별하고 포커스 링은 장식보다 우선합니다.',avoid:'파란 배경을 강제하거나 작은 도면 글자를 본문에 적용하지 않습니다.',
      recommend:['navy-blue','slate-steel','ibm-plex-sans-kr','ibm-plex-mono','outline'],values:[0,0,1,18,25,600,'0.02em','none'],refs:['refero']},
    {id:'pixel',name:'픽셀 · Pixel',group:'retro',era:'초기 디지털 양식의 재해석',
      traits:['계단 외곽','정수 간격','선명한 상태'],use:'프로젝트,개인 도구,레트로 UI',
      layout:'정수 단위의 간격과 직각 프레임으로 반복되는 구획을 만듭니다.',type:'굵은 제목과 열린 간격을 사용하며 선택한 본문 폰트를 픽셀 폰트로 바꾸지 않습니다.',surface:'겹친 직각 그림자로 계단형 외곽을 만들고 본문 표면은 평평하게 유지합니다.',interaction:'버튼의 눌림과 현재 상태를 경계·문구로 구분하며 점멸 효과는 쓰지 않습니다.',avoid:'폰트를 작게 렌더링하거나 이미지로 만든 텍스트를 사용하지 않습니다.',
      recommend:['forest-mint','zinc-violet','gothic-a1','space-mono','contrast'],values:[0,0,2,16,26,800,'0.015em','2px 0 0 var(--color-line-strong), 0 2px 0 var(--color-line-strong), 4px 4px 0 var(--color-line)'],refs:['trends','gallery']},
    {id:'retro',name:'레트로 데스크톱 · Retro',group:'retro',era:'고전 데스크톱의 재해석',
      traits:['제목 띠','패널 구획','입체 버튼'],use:'작업 도구,파일 관리,개인 프로젝트',
      layout:'창의 제목 띠와 본문 패널을 구분하고 작업 영역을 정돈합니다.',type:'보통 크기의 굵은 제목과 읽기 쉬운 본문으로 고전 UI의 작은 글자를 보완합니다.',surface:'직각 프레임과 이중 하단 경계, 불투명 제목 면을 사용합니다.',interaction:'버튼의 하단 경계로 눌림을 표시하고 실제 OS 창의 닫기 기능을 흉내내지 않습니다.',avoid:'동작하지 않는 창 제어 버튼이나 가짜 시스템 경고를 만들지 않습니다.',
      recommend:['slate-slate','stone-sand','nanum-gothic','d2coding','operational'],values:[1,1,2,16,24,700,'0','2px 2px 0 var(--color-line-strong)'],refs:['trends','gallery']},
    {id:'deco',name:'아르데코 · Deco',group:'retro',era:'역사적 양식의 재해석',
      traits:['대칭 제목','이중선','기하 구획'],use:'카탈로그,콘텐츠,프로젝트 소개',
      layout:'대칭적인 제목과 일정한 본문 정렬로 정보 중심의 균형을 만듭니다.',type:'제목 간격을 조금 넓히고 본문과 라벨의 굵기를 절제합니다.',surface:'이중 상단선과 하단선, 작은 곡선으로 기하 구획을 만듭니다.',interaction:'폼과 데이터는 읽기 쉬운 시작 정렬을 유지하고 포커스는 이중선과 구별합니다.',avoid:'금색을 강제하거나 본문·표의 모든 내용을 가운데 정렬하지 않습니다.',
      recommend:['charcoal-gold','warm-burgundy','noto-serif-kr','source-code-pro','editorial'],values:[4,4,1,24,30,600,'0.035em','none'],refs:['gallery']},
    {id:'y2k',name:'Y2K · Gloss',group:'retro',era:'2000년대 재질의 재해석',
      traits:['둥근 제어부','제한된 광택','강한 섹션 제목'],use:'개인 도구,콘텐츠,프로젝트',
      layout:'둥근 제어부와 구획을 강한 제목으로 나누고 넓은 간격을 유지합니다.',type:'굵은 제목과 간결한 라벨을 사용하되 기울이거나 왜곡하지 않습니다.',surface:'표면 가장자리의 광택 장식층과 이중 깊이를 사용하고 본문은 불투명하게 유지합니다.',interaction:'광택층은 비상호작용이며 투명도 줄이기와 강제 색상에서 제거합니다.',avoid:'크롬 질감이나 네온으로 읽기 대비와 상태 의미를 덮지 않습니다.',
      recommend:['zinc-violet','gray-sky','suit','space-mono','soft'],values:[24,22,1,20,31,800,'-0.035em','inset 0 2px 0 #FFFFFF66, 0 4px 0 var(--color-line), 0 8px 20px #00000018'],refs:['gallery','trends']},
  ];
  const concepts = definitions.map(d => {
    const [radius,card,border,space,title,weight,tracking,elevation]=d.values;
    const [p1,p2,body,code,style]=d.recommend;
    const px=v=>typeof v==='number'?v+'px':v;
    return {id:d.id,name:d.name,group:d.group,era:d.era,description:d.layout,traits:d.traits,useCases:d.use.split(','),
      principles:{layout:d.layout,typography:d.type,surface:d.surface,interaction:d.interaction,responsive:d.narrow||'좁은 화면에서는 구획을 읽기 순서대로 쌓고 긴 한글·영문 제목과 라벨을 줄바꿈합니다.'},
      avoid:[d.avoid],recommended:{palettes:[p1,p2],body,code,style},references:d.refs.map(key=>sources[key]),reviewed,
      tokens:{radius:px(radius),card:px(card),border:px(border),space:px(space),title:px(title),weight,tracking,elevation,duration:'160ms'},
    };
  });
  function get(id) {
    const c=concepts.find(c=>c.id===id);
    if(!c) throw Error('Invalid design concept: '+id);
    return c;
  }
  function search(query='',group='all') {
    const words=String(query).normalize('NFKC').trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    return concepts.filter(c => (group==='all'||c.group===group) && words.every(word => [c.id,c.name,c.description,...c.traits,...c.useCases].join(' ').normalize('NFKC').toLocaleLowerCase().includes(word)));
  }
  function css(id) {
    const c=get(id), s='[data-concept="'+id+'"]';
    const parts={
      surface:':is(.sample-box,.concept-surface,[data-concept-part="surface"],.demo-surface,.anchored-surface,.toast-item,.ps-surface,.ps-toast)',
      control:':is(.sample-button,.sample-input,.sample-tab,[data-concept-part="control"],.ps-control)',
      button:':is(.sample-button,.ps-control:is(button,[role="button"]))',
      title:':is(.mock-title h3,.concept-title,[data-concept-part="title"],.ps-concept-title,.ps-library h2,.ps-library h3)',
      heading:':is(.sample-box h4,.sample-empty strong,.ps-toast-title)',
    };
    const selector=part=>s+' '+parts[part]+', '+s+parts[part];
    const rule=(part,body)=>selector(part)+' { '+body+' }\n';
    const local=(sel,body)=>s+' '+sel+' { '+body+' }\n';
    let out='/* Concept: '+id+'. Generated by data/design-concepts.js. */\n'+s+' {\n'+Object.entries(c.tokens).map(([k,v])=>'  --concept-'+k+': '+v+';').join('\n')+'\n}\n';
    out+=rule('surface','border-width:var(--concept-border); border-radius:var(--concept-card); padding:calc(var(--concept-space) * .35 + var(--ui-padding,20px) * .65); box-shadow:var(--concept-elevation); min-width:0; overflow-wrap:anywhere;');
    out+=rule('control','border-width:var(--concept-border); border-radius:var(--concept-radius); min-height:max(40px,var(--ui-height,40px)); transition:background-color var(--ps-motion-duration,var(--concept-duration)), border-color var(--ps-motion-duration,var(--concept-duration)), transform var(--ps-motion-duration,var(--concept-duration));');
    out+=rule('title','font-size:clamp(20px,3.2vw,var(--concept-title)); font-weight:var(--concept-weight); letter-spacing:var(--concept-tracking); line-height:1.18; overflow-wrap:anywhere;');
    out+=rule('heading','font-weight:var(--concept-weight); letter-spacing:var(--concept-tracking);');
    out+=local(':is(.sample-badge,.mini-action)','border-radius:var(--concept-radius);');
    out+=local('.mock-title','padding-block:4px 12px;');
    out+=local('.mock-metrics strong','font-variant-numeric:tabular-nums;');
    const recipes={
      minimal:()=>local('.mock-title','border-bottom:1px solid var(--color-line);')+local('.mock-metrics .sample-box','border-inline-width:0; border-top-width:0; border-radius:0;')+rule('heading','font-size:13px;'),
      soft:()=>local('.mock-metrics','gap:20px;')+local('.mock-title','padding-block:10px 18px;')+rule('heading','line-height:1.65;'),
      editorial:()=>rule('surface','border-inline-width:0;')+local('.mock-title','border-bottom:2px solid var(--color-line-strong); margin-bottom:22px;')+local('.mock-projects','line-height:1.8;'),
      compact:()=>local(':is(.mock-projects td,.mock-projects th)','padding-block:7px; font-variant-numeric:tabular-nums;')+local('.mock-main','padding:14px 12px;')+local('.mock-title','padding-block:0 8px;'),
      brutalist:()=>rule('surface','border-color:var(--color-line-strong);')+local('.mock-title','border-block-end:4px solid var(--color-line-strong);')+rule('heading','text-decoration:underline; text-underline-offset:5px;'),
      glass:()=>local('.mock-metrics .sample-box','box-shadow:none;')+local('.mock-top','margin:10px; border:1px solid var(--color-line-strong); border-radius:12px;')+local('.mock-nav','border-radius:10px; margin:0 0 10px 5px; padding-block:8px; min-width:0;'),
      expressive:()=>local(':is(.sample-primary,.mini-action,.ps-primary)','border-radius:18px 6px 18px 6px; font-weight:800;')+local('.mock-title','padding-block:8px 20px;')+local('.mock-metrics strong','font-size:34px;'),
      terminal:()=>rule('surface','border-style:dashed;')+local(':is(.mock-projects td,.mock-projects th)','padding-block:8px; font-variant-numeric:tabular-nums;')+rule('heading','border-bottom:1px dashed var(--color-line-strong); padding-bottom:8px;')+local('.concept-kicker','letter-spacing:.08em;'),
      tactile:()=>local('.mock-title','padding-block:8px 16px;')+rule('heading','line-height:1.5;')+local('.mock-metrics','gap:18px;'),
      swiss:()=>rule('surface','border-top:3px solid var(--color-line-strong);')+rule('heading','letter-spacing:.04em;')+local('.mock-title','padding-inline-end:12%; border-bottom:1px solid var(--color-line-strong);')+local('.concept-kicker','letter-spacing:.1em;'),
      bento:()=>local('.mock-metrics','grid-template-columns:minmax(0,1.35fr) minmax(0,1fr); gap:12px; align-items:stretch;')+local('.mock-metrics .sample-box','height:100%;')+local('.mock-metrics article:first-child strong','font-size:36px;')+local('.concept-lines','display:grid; grid-template-columns:1.4fr 1fr; gap:5px;')+local('.concept-lines i','height:24px; width:100%; border:1px solid var(--color-line); border-radius:5px;'),
      paper:()=>rule('surface','border-top:3px double var(--color-line-strong);')+rule('heading','border-bottom:1px solid var(--color-line); padding-bottom:10px;')+local('.mock-title','border-bottom:3px double var(--color-line-strong); padding-bottom:18px;'),
      typographic:()=>rule('surface','border-inline-width:0; border-top-width:0;')+local('.mock-title','border-bottom:3px solid var(--color-line-strong); padding-bottom:20px;')+local('.mock-metrics strong','font-size:38px; font-weight:850;')+rule('heading','font-size:16px;'),
      gallery:()=>rule('surface','border-inline-width:0; border-top-width:0;')+local('.mock-metrics','gap:24px;')+local('.mock-title','padding-block:12px 24px;')+rule('heading','font-size:12px; letter-spacing:.035em;'),
      bauhaus:()=>rule('surface','border-color:var(--color-line-strong); border-bottom-width:3px;')+local('.mock-metrics article:first-child .sample-box','border-radius:24px 0 0 0;')+rule('heading','border-bottom:2px solid var(--color-line-strong); padding-bottom:8px;'),
      geometric:()=>rule('surface','border-inline-start:3px solid var(--color-line-strong);')+local('.mock-title','border-inline-end:5px solid var(--color-line-strong); padding-inline-end:14px;')+rule('heading','letter-spacing:.025em;'),
      clay:()=>local('.mock-metrics','gap:22px; padding-bottom:8px;')+rule('heading','line-height:1.65;')+local('.mock-title','padding-block:10px 20px;'),
      layered:()=>local('.mock-metrics','gap:20px; padding-inline-end:8px;')+local('.mock-title','border-bottom:1px solid var(--color-line-strong); padding-bottom:16px;')+rule('heading','font-size:14px;'),
      industrial:()=>rule('surface','border-color:var(--color-line-strong); border-top-width:5px;')+rule('heading','letter-spacing:.06em;')+local(':is(.mock-projects td,.mock-projects th)','font-variant-numeric:tabular-nums; padding-block:10px;')+local('.mock-title','border-bottom:2px solid var(--color-line-strong);'),
      blueprint:()=>rule('surface','outline:1px solid var(--color-line); outline-offset:3px;')+rule('heading','border-bottom:1px dashed var(--color-line-strong); padding-bottom:10px;')+local('.mock-title','border-bottom:1px solid var(--color-line-strong); padding-block:8px 16px;')+local('.concept-kicker','letter-spacing:.1em;'),
      pixel:()=>rule('surface','border-color:var(--color-line-strong);')+local('.mock-title','border-bottom:2px dashed var(--color-line-strong); padding-bottom:16px;')+rule('heading','letter-spacing:.045em;'),
      retro:()=>rule('heading','background:var(--color-surface); border-block:1px solid var(--color-line-strong); padding:8px;')+local('.mock-title','background:var(--color-surface); border:2px solid var(--color-line-strong); padding:10px; margin-bottom:16px;')+rule('control','border-bottom-width:3px;'),
      deco:()=>rule('surface','border-block:3px double var(--color-line-strong);')+rule('title','text-align:center;')+local('.mock-title','border-block:3px double var(--color-line-strong); padding-block:16px; margin-bottom:18px;')+local('.concept-kicker','text-align:center; letter-spacing:.12em;'),
      y2k:()=>local('.mock-title','border-bottom:3px double var(--color-line-strong); padding-block:8px 18px;')+rule('heading','font-weight:800;')+local('.mock-metrics','gap:18px;'),
    };
    out+=recipes[id]();
    if(['brutalist','tactile','clay','pixel','retro'].includes(id)) {
      out+=rule('button','box-shadow:0 3px 0 var(--color-line-strong);');
      out+=local(parts.button+':active:not(:disabled)','transform:translateY(2px); box-shadow:none;');
    }
    if(id==='glass'||id==='y2k') {
      const material=id==='glass'?':is(.mock-top,.mock-nav,.demo-surface,.anchored-surface,.ps-surface)':parts.surface;
      const layers=s+' '+material+', '+s+material;
      const pseudos=s+' '+material+'::before, '+s+material+'::before';
      // A separate decorative layer keeps semantic backgrounds opaque and controls readable.
      out+=layers+' { isolation:isolate; background:var(--color-raised); }\n';
      // Zero specificity supplies a containing block only when the host has no position rule.
      // Library fixed/absolute/sticky positioning and inline placement continue to win.
      out+=':where('+layers+') { position:relative; }\n';
      out+=pseudos+' { content:""; pointer-events:none; position:absolute; inset:0; z-index:-1; border-radius:inherit; background-image:linear-gradient(115deg,#FFFFFF44,#FFFFFF00 38%,#FFFFFF18 62%,#FFFFFF00); }\n';
      if(id==='glass') out+='@supports (backdrop-filter:blur(16px)) { '+pseudos+' { backdrop-filter:blur(16px); } }\n@supports not (backdrop-filter:blur(16px)) { '+pseudos+' { display:none; } }\n';
      out+='@media (prefers-reduced-transparency:reduce), (forced-colors:active) { '+pseudos+' { display:none; } }\n';
    }
    out+=s+'[data-ps-motion="none"], '+s+' [data-ps-motion="none"] { --concept-duration:0ms; --ps-motion-duration:0ms; }\n';
    out+=s+'[data-ps-motion="none"] '+parts.control+':active, '+s+' [data-ps-motion="none"] '+parts.control+':active { transform:none!important; }\n';
    out+='@media (prefers-reduced-motion:reduce) { '+s+' { --concept-duration:0ms; --ps-motion-duration:0ms; } '+s+' *, '+s+' *::before, '+s+' *::after { animation:none!important; transition:none!important; } '+s+' '+parts.control+':active { transform:none!important; } }\n';
    out+='@media (forced-colors:active) { '+selector('surface')+', '+selector('control')+' { box-shadow:none; background-image:none; backdrop-filter:none; border:1px solid CanvasText; } }\n';
    if(id==='bento') out+='@container (max-width:380px) { '+s+' .mock-metrics { grid-template-columns:1fr; } }\n';
    out+='@media (max-width:600px) { '+s+' .mock-title { padding-inline:4px; } '+s+' '+parts.title+' { max-width:100%; } }\n';
    return out;
  }
  function brief(id) {
    const c=get(id), r=c.recommended;
    return [
      '### Design concept: '+c.name+' ('+id+')','',
      c.era+' · '+groups.find(g=>g.id===c.group).name+' · 검토 '+c.reviewed,
      '용도: '+c.useCases.join(' · '),'특징: '+c.traits.join(' · '),'',
      ...Object.entries(c.principles).map(([k,v])=>'- '+({layout:'구성',typography:'타이포 위계',surface:'표면·형태',interaction:'동작·상태',responsive:'반응형'}[k])+': '+v),
      '- 피할 것: '+c.avoid.join(' '), '',
      '형태 값: '+Object.entries(c.tokens).map(([k,v])=>k+'='+v).join('; '),
      '추천 조합 (현재 확정 선택을 대체하지 않음): palettes '+r.palettes.join(' / ')+'; body '+r.body+'; code '+r.code+'; style '+r.style+'.',
      'Use --concept-* from selected-style.css; map role selectors to existing components. Put data-concept="'+id+'" and the selected data-ps-motion on preview and portal roots. Selected fonts stay authoritative; styles control density and sizes. Keep opaque semantic surfaces, code background/border, status labels, visible focus and reduced-motion/forced-colors fallbacks. Layout guidance does not authorize rebuilding the existing application.', '',
      '참고: '+c.references.map(r=>'['+r.title+']('+r.url+')').join(' · '),
    ].join('\n');
  }
  function checklist(id) {
    const c=get(id);
    return ['- [ ] '+c.name+': '+c.traits.join(' / ')+'의 차이를 실제 화면에서 확인했습니다.',
      '- [ ] '+c.principles.responsive,
      '- [ ] '+c.principles.interaction,
      '- [ ] Selected concept retains explicit palette/fonts, semantic states and focus in preview and portals.',
      '- [ ] Motion none, reduced-motion, forced-colors'+(['glass','y2k'].includes(id)?', reduced-transparency and opaque material fallback':'')+' verified.'];
  }
  return {concepts,groups,get,search,css,brief,checklist};
});
