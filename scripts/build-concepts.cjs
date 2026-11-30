const fs = require("node:fs");
const path = require("node:path");
const concepts = require("../data/design-concepts.js");
fs.writeFileSync(
  path.resolve(__dirname, "../css/concepts.css"),
  concepts.concepts.map((c) => concepts.css(c.id)).join("\n"),
);
console.log("Built css/concepts.css from " + concepts.concepts.length + " shared concept contracts");

const lines = [
  "# 디자인 콘셉트", "",
  "24종의 디자인 원리와 추천 조합입니다. 팔레트·폰트·메뉴·모션의 현재 선택은 콘셉트를 바꿔도 유지됩니다. 추천은 자동 적용하지 않습니다.", "",
  "정돈된 UI·콘텐츠·형태 강조·재질·기술·레트로로 분류합니다. 지속적인 기본 원리, 현대적 활용과 역사적 양식의 재해석을 구분합니다. 검토일은 조사 시점이며 유행 순위나 사용성 인증이 아닙니다.", "",
  "| 분류 | 콘셉트 | 구현한 차이 | 추천 팔레트 | 본문 / 코드 | 크기·간격 |", "|---|---|---|---|---|---|",
  ...concepts.groups.flatMap(g => concepts.concepts.filter(c=>c.group===g.id).map(c=>"| "+g.name+" | `"+c.id+"` · "+c.name+" | "+c.traits.join(" · ")+" | "+c.recommended.palettes.join(" / ")+" | "+c.recommended.body+" / "+c.recommended.code+" | "+c.recommended.style+" |")),
  "", "## 적용과 검증", "",
  "선택한 하나의 CSS와 design.md·작업지시·QA를 같은 원본에서 생성합니다. 기존 앱의 선택자와 Provider를 재사용하고, data-concept와 data-ps-motion을 포털까지 전달합니다. 색상 범위와 상태 의미를 보존하고 본문 표면은 불투명하게 유지합니다.", "",
  "브라우저 검사: node scripts/check-concept-discovery.cjs / check-concept-visuals.cjs / check-concept-library.cjs. 시각 비교 캡처와 측정값은 previews/concepts/에 있으며, 실제 동작 검사는 별도로 수행합니다.", "",
  ...concepts.groups.flatMap(g=>["## "+g.name,"",...concepts.concepts.filter(c=>c.group===g.id).flatMap(c=>[concepts.brief(c.id),""])]),
];
fs.writeFileSync(path.resolve(__dirname, "../docs/DESIGN-CONCEPTS.md"), lines.join("\n").trimEnd() + "\n");
