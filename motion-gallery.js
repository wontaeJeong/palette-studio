/* The standalone catalog and React studio render the same paired examples. */
(() => {
  const icon = window.PaletteComponentDemos.icon;
  const presets = [
    { id: "rise", title: "아래에서 위로", scene: "파일 업로드", action: "완료 알림 보기",
      body: () => `<div class="mp-row">${icon("file-text")}기획안.pdf</div>
        <div class="mp-progress"></div>
        <div class="mp-target mp-toast">${icon("circle-check")}업로드 완료</div>` },
    { id: "fade", title: "페이드 인", scene: "문서 편집", action: "저장 상태 보기",
      body: () => `<div class="mp-paper"><strong>회의 기록</strong><i></i><i></i></div>
        <div class="mp-target mp-saved">${icon("check")}저장됨</div>` },
    { id: "drop", title: "위에서 아래로", scene: "알림 메뉴", action: "알림 열기",
      body: () => `<div class="mp-anchor">작업 공간 ${icon("bell")}</div>
        <div class="mp-target mp-pop"><strong>새 알림</strong><span>검토 요청 1건</span></div>` },
    { id: "from-left", title: "왼쪽에서 오른쪽으로", scene: "프로젝트 탐색", action: "서랍 열기",
      body: () => `<div class="mp-anchor">${icon("menu")}프로젝트</div>
        <div class="mp-target mp-drawer"><strong>내 작업</strong><span>${icon("folder")}파일</span><span>${icon("archive")}보관함</span></div>` },
    { id: "scale", title: "확대하며 등장", scene: "문서 보관", action: "확인창 열기",
      body: () => `<div class="mp-target mp-dialog"><strong>보관할까요?</strong><span>회의 기록</span>
        <div class="mp-decisions"><span>취소</span><b>보관</b></div></div>` },
    { id: "reveal", title: "중앙에서 펼치기", scene: "첨부 파일", action: "미리보기 열기",
      body: () => `<div class="mp-row">${icon("chart-line")}활동 보고서</div>
        <div class="mp-target mp-chart"><strong>주간 작업</strong>
          <div><span>등록</span><i></i><b>8</b></div><div><span>완료</span><i></i><b>5</b></div></div>` },
  ];

  function markup(config) {
    const { palette, style, designSelection: { concept, motion } } = config;
    const still = motion === "none";
    const cards = presets.map(({ id, title, scene, action, body }) => {
      const panes = ["light", "dark"].map((mode) =>
        `<div class="preview-pane" data-palette="${palette}" data-style="${style}" data-theme="${mode}" data-concept="${concept}" data-ps-motion="${motion}">
           <span class="pane-label">${mode === "light" ? "라이트" : "다크"}</span>
           <div class="mp-stage mp-stage-${id}">${body()}</div>
         </div>`).join("");
      return `<article class="mp-card"><div class="mp-heading"><h3>${title}</h3><span>${scene}</span></div>
        <div class="mp-pair">${panes}</div>
        <div class="mp-footer"><code>ps-motion-${id}</code>
        <button type="button" data-motion-play="${id}" aria-label="${title} · ${action}" ${still ? "disabled" : ""}>
          ${icon("rotate-ccw")}${action}</button></div></article>`;
    }).join("");
    return `<div class="mp-toolbar">${still
      ? '<p>전환 속도가 ‘없음’이어서 각 장면의 마지막 상태를 표시합니다.</p>'
      : '<label class="mp-speed"><input type="checkbox"> 느리게 보기 (¼배속)</label><p class="mp-reduced">동작 줄이기 설정에 따라 마지막 상태를 표시합니다.</p>'}</div>
      <div class="mp-gallery">${cards}</div>`;
  }

  function replay(target) {
    const button = target.closest("button[data-motion-play]");
    if (!button || button.disabled) return;
    const card = button.closest(".mp-card");
    const targets = card.querySelectorAll(".mp-target");
    const name = "ps-motion-" + button.dataset.motionPlay;
    targets.forEach((element) => element.classList.remove(name));
    void card.offsetWidth; // Restart both themes on the same frame, including repeated clicks.
    targets.forEach((element) => element.classList.add(name));
  }
  window.PaletteMotionGallery = { markup, replay };
})();
