/* Framework-neutral navigation and CSS motion contracts. */
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.PaletteUIPresets = factory();
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  const navigationPresets = [
    {
      id: "top",
      name: "상단 메뉴",
      description: "상단 높이 56px · 본문 최대 너비 1200px",
      rule: "Place primary navigation in a 56px top bar, with content max-width 1200px below it. Below 768px use a wrapping horizontal menu with visible item names; keep the current page visible.",
    },
    {
      id: "left",
      name: "좌측 메뉴",
      description: "좌측 너비 232px · 본문 패딩 24px",
      rule: "Place primary navigation in a 232px left sidebar and content in the remaining width with 24px padding. Below 768px move the sidebar items into a wrapping horizontal menu above the content; retain visible item names, focus and current page indication.",
    },
    {
      id: "hybrid",
      name: "상단 + 좌측 메뉴",
      description: "상단 56px · 좌측 232px · 본문 패딩 24px",
      rule: "Use a 56px top bar for workspace/account actions and a 232px left sidebar for section navigation. Keep content padding 24px. Below 768px retain the top bar and place section navigation in a wrapping horizontal menu with visible names above the content. Avoid duplicating navigation destinations.",
    },
  ];
  const motionPresets = [
    { id: "none", name: "전환 없음 · 0ms", duration: 0, distance: 0 },
    { id: "quick", name: "빠른 전환 · 120ms", duration: 120, distance: 4 },
    { id: "standard", name: "기본 전환 · 180ms", duration: 180, distance: 8 },
    { id: "extended", name: "긴 전환 · 260ms", duration: 260, distance: 12 },
  ];
  function navigationBrief(id) {
    const n = navigationPresets.find((n) => n.id === id);
    if (!n) throw Error("Invalid design selection navigation");
    return (
      "Navigation layout: " +
      n.name +
      " (" +
      n.id +
      "). " +
      n.rule +
      " Reuse the target app's existing navigation architecture when the requested scope does not authorize moving it; document any conflict."
    );
  }
  function motionBrief(id) {
    const m = motionPresets.find((m) => m.id === id);
    if (!m) throw Error("Invalid design selection motion");
    return (
      "CSS motion: " +
      m.name +
      " (" +
      m.id +
      "), easing cubic-bezier(0.2, 0, 0, 1), movement " +
      m.distance +
      "px. Use rise for a bottom toast, fade for saved status, drop for a notification menu, from-left for a left drawer, scale for a dialog and reveal for an inline preview. Use slide for a right drawer, fade for a tooltip and expand for accordion content. Respect prefers-reduced-motion: reduce with no transition or animation. Preserve focus, state and content visibility; no infinite decorative animation. Use selected-motion.css or map these values to the existing motion system."
    );
  }
  // slide and expand remain public classes for projects with earlier handoffs.
  const distance = "var(--ps-motion-distance)";
  const reverseDistance = "calc(0px - var(--ps-motion-distance))";
  const effects = {
    rise: ["transform: translateY(" + distance + ")", "transform: translateY(0)"],
    fade: ["opacity: 0", "opacity: 1"],
    drop: ["transform: translateY(" + reverseDistance + ")", "transform: translateY(0)"],
    "from-left": ["transform: translateX(" + reverseDistance + ")", "transform: translateX(0)"],
    scale: ["opacity: 0; transform: scale(0.97)", "opacity: 1; transform: scale(1)"],
    reveal: ["clip-path: inset(0 50%)", "clip-path: inset(0)"],
    slide: ["opacity: 0; transform: translateX(" + distance + ")", "opacity: 1; transform: translateX(0)"],
    expand: ["opacity: 0; clip-path: inset(0 0 100% 0)", "opacity: 1; clip-path: inset(0)"],
  };
  function motionCSS(id) {
    const preset = motionPresets.find((item) => item.id === id);
    if (!preset) throw Error("Invalid design selection motion");
    const scope = `[data-ps-motion="${id}"]`;
    const classes = Object.keys(effects).map((effect) => ".ps-motion-" + effect);
    return [
      `/* Add ${scope} to the container. Apply a ps-motion-* class to the entering element, including a portal root carrying its own motion scope. */`,
      `${scope} { --ps-motion-duration: ${preset.duration}ms; --ps-motion-distance: ${preset.distance}px; --ps-motion-ease: cubic-bezier(0.2, 0, 0, 1); }`,
      ...Object.entries(effects).map(([effect, [from, to]]) => {
        const animation = preset.duration ? `ps-enter-${effect} var(--ps-motion-duration) var(--ps-motion-ease) both` : "none";
        return `${scope}.ps-motion-${effect}, ${scope} .ps-motion-${effect} { animation: ${animation}; }\n@keyframes ps-enter-${effect} { from { ${from}; } to { ${to}; } }`;
      }),
      `@media (prefers-reduced-motion: reduce) { ${scope}:is(${classes.join(", ")}), ${scope} :is(${classes.join(", ")}) { animation: none; transition: none; } }`,
      "",
    ].join("\n");
  }
  return {
    navigationPresets,
    motionPresets,
    navigationBrief,
    motionBrief,
    motionCSS,
  };
});
