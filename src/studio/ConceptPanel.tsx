import React, { useRef, useState } from "react";
import { useStudio } from "./context";
import { designs, fontCatalog, kit } from "./data";

export function ConceptPanel() {
  const { config, update, theme } = useStudio();
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("all");
  const search = useRef<HTMLInputElement>(null);
  const selected = designs.concepts.get(config.designSelection.concept);
  const matches = designs.concepts.search(query, group);
  const recommended = selected.recommended;
  const fontName = (id: string) => fontCatalog.fonts.find((f) => f.id === id)?.name || id;
  return (
    <section className="inspector-section concept-section" aria-labelledby="concept-heading">
      <div className="section-head">
        <div><h2 id="concept-heading">디자인 콘셉트</h2></div>
        <small>{designs.concepts.concepts.length}가지 콘셉트</small>
      </div>
      <p className="help">같은 내용으로 형태와 깊이를 비교하세요. 색상과 글꼴은 선택한 그대로 유지됩니다.</p>
      <div className="concept-discovery">
        <label>콘셉트 검색<input id="concept-search" type="search" placeholder="이름, 특징, 용도" autoComplete="off" ref={search} value={query} onChange={(e) => setQuery(e.target.value)} /></label>
        <label>분류<select id="concept-group" value={group} onChange={(e) => setGroup(e.target.value)}>
          <option value="all">전체</option>
          {designs.concepts.groups.map((g) => <option key={g.id} value={g.id}>{g.name}</option>)}
        </select></label>
      </div>
      <div className="concept-result-summary">
        <span id="concept-count" role="status">{matches.length} / {designs.concepts.concepts.length}종</span>
        <button id="concept-reset" type="button" onClick={() => { setQuery(""); setGroup("all"); search.current?.focus({ preventScroll: true }); }}>검색 초기화</button>
      </div>
      <p id="concept-current" className="concept-current">현재 선택: {selected.name}{matches.some((c) => c.id === selected.id) ? "" : " · 검색 결과 밖"}</p>
      <div id="concept-grid" className="concept-grid">
        {matches.map((c) => (
          <button type="button" key={c.id} className="concept-card" data-choose-concept={c.id} aria-pressed={c.id === selected.id} onClick={() => update({ designSelection: { concept: c.id } })}>
            <span className="concept-mini" data-concept={c.id} data-palette={config.palette} data-theme={theme}>
              <span className="concept-surface">
                <span className="concept-kicker">프로젝트 03</span>
                <strong className="concept-title">샘플 프로젝트</strong>
                <span className="concept-lines"><i /><i /></span>
                <span className="mini-action">프로젝트 열기</span>
              </span>
            </span>
            <span className="concept-caption"><strong>{c.name}</strong><small>{c.traits.slice(0, 2).join(" · ")}</small></span>
          </button>
        ))}
      </div>
      <p id="concept-empty" className="help" hidden={matches.length !== 0}>검색 결과가 없습니다. 검색어나 분류를 바꿔보세요.</p>
      <details className="concept-guidance">
        <summary>선택한 콘셉트의 용도·추천·주의사항</summary>
        <div id="concept-description" className="help">
          <p>{selected.era} · {selected.useCases.join(" / ")}</p>
          <p>{selected.description}</p>
          <ul>{[selected.principles.typography, selected.principles.surface, selected.principles.interaction].map((text) => <li key={text}>{text}</li>)}</ul>
          <p><strong>주의사항</strong></p>
          <ul>{selected.avoid.map((text) => <li key={text}>{text}</li>)}</ul>
          <p><strong>추천 조합</strong> · 현재 선택은 유지됩니다.<br />
            팔레트: {recommended.palettes.map((id) => kit.palettes.find((p) => p.id === id)!.name).join(" / ")}<br />
            본문: {fontName(recommended.body)} · 코드: {fontName(recommended.code)}<br />
            크기·간격: {kit.styles.find((s) => s.id === recommended.style)!.name}
          </p>
          <p>{selected.references.map((ref) => <React.Fragment key={ref.url}><a href={ref.url} target="_blank" rel="noopener noreferrer">{ref.title} ↗</a><br /></React.Fragment>)}검토일 {selected.reviewed}</p>
        </div>
      </details>
    </section>
  );
}
