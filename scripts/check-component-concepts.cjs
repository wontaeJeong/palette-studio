const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const { pathToFileURL } = require("node:url");
const path = require("node:path");
const os = require("node:os");
(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({
      viewport: { width: 1440, height: 1000 },
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    await page.route(/^https?:/, (r) => r.abort());
    await page.goto(
      pathToFileURL(path.resolve(__dirname, "../index.html")).href,
    );
    const only = process.argv[2];
    async function open(id) {
      await page
        .locator("#components-options")
        .evaluate((el) => (el.open = true));
      await page.locator(`[data-component="${id}"]`).click();
    }
    if (!only || only === "navigation-focus") {
      const item = page.locator(".mock-nav .ps-nav-item").first();
      await page.keyboard.press("Tab");
      await item.focus();
      assert(await item.evaluate((el) =>
        el.matches(":focus-visible") && getComputedStyle(el).outlineStyle === "solid" &&
        parseFloat(getComputedStyle(el).outlineWidth) >= 2,
      ), "keyboard focus has a visible navigation outline");
    }
    if (!only || only === "treatments") {
      for (const id of ["badge", "breadcrumb"]) {
        await open(id);
        const signatures = new Map();
        for (const variant of ["soft", "outline", "solid"]) {
          await page.locator(`[data-variant="${variant}"]`).click();
          const items = page.locator("#detail-demo " + (id === "badge" ? ".sample-badge" : '[aria-current="page"]'));
          for (const [index, signature] of (await items.evaluateAll(nodes => nodes.map(el => {
            const css = getComputedStyle(el);
            return [css.backgroundColor, css.color, css.border].join("/");
          }))).entries()) {
            if (!signatures.has(index)) signatures.set(index, new Set());
            signatures.get(index).add(signature);
          }
        }
        assert.equal(signatures.size, id === "badge" ? 8 : 2);
        for (const variants of signatures.values()) assert.equal(variants.size, 3, id + " treatments differ in both modes");
        const brief = await page.evaluate(() => PaletteWorkspace.outputs()["AGENT-TASK.md"]);
        assert((id === "badge" ? /solid badges.*status foreground/i : /outline.*current segment/i).test(brief),
          id + " handoff explains the component-specific treatment");
        await page.keyboard.press("Escape");
      }
    }
    if (!only || only === "overlay-motion") {
      for (const [id, effect] of Object.entries({
        dialog: "scale", drawer: "slide", menu: "drop", popover: "drop",
        toast: "rise", tooltip: "fade", accordion: "expand",
      })) {
        await open(id);
        if (id === "tooltip") {
          await page.evaluate(() => PaletteCatalog.update({designSelection: {motion: "extended"}}));
          assert.equal(await page.locator('#detail-demo .tip[data-static-tip]').first().evaluate(
            el => getComputedStyle(el).animationName), "none", "the static tooltip sample stays still");
        }
        const pane = page.locator('#detail-demo [data-theme="dark"]');
        const trigger = pane.locator(id === "accordion" ? "summary" : `[data-demo="${id}"]`).first();
        const target = id === "accordion" ? pane.locator("details p") :
          page.locator(id === "toast" ? ".toast-item" : id === "tooltip" ? "#detail-tooltip-dark" : "#demo-" + id);
        for (const [motion, reduced, duration] of [
          ["quick", false, "0.12s"], ["standard", false, "0.18s"], ["extended", false, "0.26s"],
          ["extended", true, "0s"], ["none", false, "0s"],
        ]) {
          await page.evaluate(motion => PaletteCatalog.update({designSelection: { motion }}), motion);
          await page.emulateMedia({reducedMotion: reduced ? "reduce" : "no-preference"});
          await trigger.click();
          assert(await target.isVisible(), id + " opens");
          assert.deepEqual(await target.evaluate(el => {
            const css = getComputedStyle(el);
            return [css.animationName, css.animationDuration];
          }), [duration === "0s" ? "none" : "ps-enter-" + effect, duration], id + " " + motion + (reduced ? " reduced" : ""));
          if (id === "toast") await target.locator("[data-toast-dismiss]").click();
          else if (id === "accordion") {
            await trigger.click();
            assert.equal(await target.evaluate(el => el.getAnimations().length), 0,
              "closing the accordion resets its entrance animation before the next opening");
          }
          else await page.keyboard.press("Escape");
        }
        await page.keyboard.press("Escape");
      }
    }
    if (!only || only === "motion") {
      await open("button");
      for (const motion of ["none", "standard", "none"]) {
        await page.evaluate((motion) => PaletteCatalog.update({
          designSelection: { concept: "tactile", motion },
        }), motion);
        for (const scope of ["#navigation-preview", "#motion-preview"]) {
          const durations = await page.locator(scope + " .preview-pane").evaluateAll(
            (nodes) => nodes.map((el) => getComputedStyle(el).getPropertyValue("--concept-duration")),
          );
          assert.equal(durations.length, scope === "#motion-preview" ? 12 : 2);
          assert(durations.every((value) => motion === "none" ? parseFloat(value) === 0 : parseFloat(value) > 0), scope + " honors selected " + motion + " motion");
        }
        for (const scope of ["#component-grid", "#detail-demo"]) {
          const durations = await page.locator(scope + " .sample-button").evaluateAll(
            (nodes) => nodes.map((el) => getComputedStyle(el).transitionDuration),
          );
          assert(durations.length > 0, scope + " contains real button samples");
          assert(durations.every((duration) => duration.split(",").every(
            (value) => motion === "none" ? parseFloat(value) === 0 : parseFloat(value) > 0,
          )), scope + " honors selected " + motion + " motion");
        }
      }
      await page.keyboard.press("Escape");
    }
    if (!only || only === "tooltip") {
      await open("tooltip");
      const trigger = page.locator(
        '#detail-demo [data-theme="light"] [data-demo="tooltip"]',
      );
      const pane = page.locator("#detail-demo");
      const before = await pane.boundingBox();
      await trigger.hover();
      assert.equal(
        (await pane.boundingBox()).height,
        before.height,
        "tooltip must not shift layout",
      );
      assert(await page.locator("#detail-tooltip-light").isVisible());
      await page.keyboard.press("Escape");
      assert(!(await page.locator("#detail-tooltip-light").isVisible()));
      assert(
        await page.locator("#component-dialog").isVisible(),
        "Escape dismisses tooltip before its containing dialog",
      );
      await page.mouse.move(0, 0);
      await trigger.hover();
      assert(
        await page.locator("#detail-tooltip-light").isVisible(),
        "tooltip reopens after Escape",
      );
      await page.locator("#detail-tooltip-light").hover();
      assert(
        await page.locator("#detail-tooltip-light").isVisible(),
        "tooltip hover remains open",
      );
      await page.keyboard.press("Escape");
      await page.keyboard.press("Escape");
    }
    if (!only || only === "toast") {
      await page.clock.install();
      await open("toast");
      await page
        .locator('#detail-demo [data-theme="light"] [data-demo="toast"]')
        .first()
        .click();
      const toast = page.locator("#demo-toast");
      await page.clock.runFor(3000);
      await toast.hover();
      await toast.locator("button").first().focus();
      await page.mouse.move(0, 0);
      await page.clock.runFor(6000);
      assert(
        await toast.isVisible(),
        "focus keeps toast paused after hover leaves",
      );
      await page.locator("#detail-title").evaluate((el) => {
        el.tabIndex = -1;
        el.focus();
      });
      await page.clock.runFor(2100);
      assert(
        !(await toast.isVisible()),
        "remaining time is preserved, not reset",
      );
      await page.keyboard.press("Escape");
    }
    if (!only || only === "concepts") {
      assert.equal(
        await page.locator("[data-choose-concept]").count(),
        24,
        "all concepts have independent controls",
      );
      assert(
        await page
          .locator(".concept-mini")
          .evaluateAll((nodes) =>
            nodes.every((el) => el.scrollWidth <= el.clientWidth + 1),
          ),
        "concept thumbnails do not clip their content",
      );
      const signatures = new Set();
      for (const id of [
        "minimal",
        "soft",
        "editorial",
        "compact",
        "brutalist",
        "glass",
        "expressive",
        "terminal",
        "tactile", "swiss", "bento", "paper", "typographic", "gallery", "bauhaus", "geometric", "clay", "layered", "industrial", "blueprint", "pixel", "retro", "deco", "y2k",
      ]) {
        await page.locator(`[data-choose-concept="${id}"]`).click();
        assert.equal(
          (await page.evaluate(() => PaletteCatalog.getConfig()))
            .designSelection.concept,
          id,
        );
        assert.equal(
          await page
            .locator(".project-pane")
            .first()
            .getAttribute("data-concept"),
          id,
        );
        signatures.add(
          await page
            .locator(".project-pane")
            .first()
            .evaluate((el) => {
              const card = getComputedStyle(el.querySelector(".sample-box")),
                title = getComputedStyle(el.querySelector("h3"));
              return [
                card.borderRadius,
                card.borderWidth,
                card.boxShadow,
                card.padding,
                title.fontSize,
                title.fontWeight,
                title.letterSpacing,
              ].join("|");
            }),
        );
      }
      assert.equal(
        signatures.size,
        24,
        "all concepts produce different component geometry/type/elevation",
      );
      await page.reload();
      assert.equal(
        (await page.evaluate(() => PaletteCatalog.getConfig())).designSelection
          .concept,
        "y2k",
      );
    }
    if (!only || only === "popover") {
      await open("popover");
      const trigger = page.locator(
        '#detail-demo [data-theme="light"] [data-demo="popover"]',
      );
      await trigger.click();
      assert(await page.locator("#demo-popover").isVisible());
      await page.locator("#demo-popover input").first().uncheck();
      await page.keyboard.press("Escape");
      assert(!(await page.locator("#demo-popover").count()));
      assert(await trigger.evaluate((el) => el === document.activeElement));
      await trigger.click();
      await page.locator("#demo-popover input").first().uncheck();
      await page.locator("[data-popup-apply]").click();
      assert((await trigger.innerText()).includes("적용됨"));
      await trigger.click();
      assert(
        !(await page.locator("#demo-popover input").first().isChecked()),
        "applied popover settings survive reopening",
      );
      await page.keyboard.press("Escape");
      await page.keyboard.press("Escape");
      await open("menu");
      await page
        .locator('#detail-demo [data-theme="dark"] [data-demo="menu"]')
        .click();
      await page.keyboard.press("End");
      assert.equal(
        await page.evaluate(() => document.activeElement.dataset.popupAction),
        "archive",
      );
      await page.keyboard.press("Home");
      assert.equal(
        await page.evaluate(() => document.activeElement.dataset.popupAction),
        "rename",
      );
      await page.keyboard.press("Escape");
      await page.keyboard.press("Escape");
    }
    if (!only || only === "glass") {
      await page.evaluate(() =>
        PaletteCatalog.update({
          designSelection: {
            ...PaletteCatalog.getConfig().designSelection,
            concept: "glass",
          },
        }),
      );
      assert(
        await page
          .locator(".project-pane .mock-top")
          .first()
          .evaluate(
            (el) => getComputedStyle(el, "::before").backgroundImage !== "none",
          ),
        "glass uses a separate material layer on functional chrome",
      );
      assert.equal(
        await page
          .locator(".project-pane .sample-box")
          .first()
          .evaluate((el) => getComputedStyle(el).backgroundImage),
        "none",
        "reading surfaces stay opaque and undecorated",
      );
    }
    if (!only || only === "toast-focus") {
      await page.clock.install();
      await open("toast");
      const trigger = page
        .locator(
          '#detail-demo [data-theme="light"] [data-toast-status="success"]',
        )
        .first();
      await trigger.click();
      await trigger.click();
      assert.equal(await page.locator(".toast-item").count(), 2);
      await page.locator(".toast-item [data-toast-dismiss]").first().focus();
      await page.keyboard.press("Enter");
      assert.equal(await page.locator(".toast-item").count(), 1);
      assert(
        await trigger.evaluate((el) => el === document.activeElement),
        "keyboard dismissal restores the originating trigger while another toast remains",
      );
      assert(
        await page
          .locator("#component-dialog")
          .evaluate((el) => el.contains(document.activeElement)),
        "focus stays inside the open dialog",
      );
      await page.locator(".toast-item [data-toast-dismiss]").focus();
      await page.keyboard.press("Enter");
      assert.equal(await page.locator(".toast-item").count(), 0);
      assert(
        await trigger.evaluate((el) => el === document.activeElement),
        "final toast dismissal also restores trigger focus",
      );
      await page.keyboard.press("Escape");
    }
    if (!only || only === "stack") {
      await page.clock.install();
      await open("toast");
      const light = page.locator('#detail-demo [data-theme="light"]'),
        dark = page.locator('#detail-demo [data-theme="dark"]');
      await light.locator('[data-toast-status="success"]').first().click();
      await dark.locator('[data-toast-status="error"]').click();
      assert.equal(
        await page.locator(".toast-item").first().getAttribute("data-theme"),
        "light",
        "notices keep their original preview scope",
      );
      assert(await dark.locator(".persistent-error").isVisible());
      await light.locator('[data-toast-status="info"]').click();
      await light.locator('[data-toast-status="warning"]').click();
      assert.equal(await page.locator(".toast-item").count(), 3);
      await dark.locator('.persistent-error [data-demo="toast"]').click();
      assert(
        !(await dark.locator(".persistent-error").isVisible()),
        "successful retry clears the persistent failure",
      );
      const last = page.locator(".toast-item").last();
      await last.locator("[data-toast-undo]").click();
      assert((await last.innerText()).includes("되돌렸습니다"));
      assert(
        (await dark.locator("[data-save-state]").innerText()).includes("복원"),
      );
      await page.keyboard.press("Escape");
    }
    if (!only || only === "responsive") {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      for (const id of [
        "minimal",
        "soft",
        "editorial",
        "compact",
        "brutalist",
        "glass",
        "expressive",
        "terminal",
        "tactile", "swiss", "bento", "paper", "typographic", "gallery", "bauhaus", "geometric", "clay", "layered", "industrial", "blueprint", "pixel", "retro", "deco", "y2k",
      ]) {
        await page.evaluate(
          (id) =>
            PaletteCatalog.update({
              designSelection: {
                ...PaletteCatalog.getConfig().designSelection,
                concept: id,
              },
            }),
          id,
        );
        assert(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth + 1,
          ),
          "no mobile page overflow: " + id,
        );
        assert.equal(
          await page
            .locator(".project-pane")
            .first()
            .evaluate((el) =>
              getComputedStyle(el)
                .getPropertyValue("--concept-duration")
                .trim(),
            ),
          "0ms",
        );
      }
      for (const kind of ["popover", "menu", "tooltip", "dialog", "drawer"]) {
        await open(kind);
        const trigger = page.locator(
          `#detail-demo [data-theme="dark"] [data-demo="${kind}"]`,
        );
        await trigger.click();
        const overlay = page.locator(
          kind === "tooltip" ? "#detail-tooltip-dark" : "#demo-" + kind,
        );
        if (["dialog", "drawer"].includes(kind))
          assert(
            await overlay
              .locator(".sample-box")
              .evaluate(
                (el) =>
                  getComputedStyle(el).backgroundColor !== "rgba(0, 0, 0, 0)" &&
                  getComputedStyle(el).borderTopWidth !== "0px",
              ),
            "modal content has an intentional opaque surface and border",
          );
        const r = await overlay.boundingBox();
        assert(
          r &&
            r.x >= -1 &&
            r.y >= -1 &&
            r.x + r.width <= 391 &&
            r.y + r.height <= 845,
          "overlay stays within mobile viewport: " + kind,
        );
        assert.equal(await overlay.getAttribute("data-concept"), "y2k");
        await page.keyboard.press("Escape");
        assert(await page.locator("#component-dialog").isVisible());
        await page.keyboard.press("Escape");
      }
      await page.emulateMedia({ forcedColors: "active" });
      await open("popover");
      await page.locator('#detail-demo [data-demo="popover"]').first().click();
      assert.equal(
        await page
          .locator("#demo-popover")
          .evaluate((el) => getComputedStyle(el).boxShadow),
        "none",
      );
      await page.keyboard.press("Escape");
      await page.keyboard.press("Escape");
    }
    if (!only || only === "mobile-stack") {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.emulateMedia({ forcedColors: "none" });
      await page.clock.install();
      await open("toast");
      for (const status of ["success", "info", "warning"])
        await page
          .locator(
            `#detail-demo [data-theme="dark"] [data-toast-status="${status}"]`,
          )
          .first()
          .click();
      const rects = await page.locator(".toast-item").evaluateAll((nodes) =>
        nodes.map((el) => {
          const r = el.getBoundingClientRect();
          return { top: r.top, bottom: r.bottom, left: r.left, right: r.right };
        }),
      );
      assert.equal(rects.length, 3);
      rects.forEach((r, i) => {
        assert(r.left >= 0 && r.right <= 390 && r.top >= 0 && r.bottom <= 844);
        if (i)
          assert(
            r.top >= rects[i - 1].bottom + 6,
            "mobile toast content never overlaps adjacent notices",
          );
      });
      await page.screenshot({
        path: path.join(os.tmpdir(), "task1-three-toasts-mobile.png"),
      });
      await page.keyboard.press("Escape");
    }
    if (!only || only === "empty") {
      await open("empty");
      assert(
        await page
          .locator("#detail-demo .empty-symbol svg")
          .evaluateAll((nodes) =>
            nodes.every((el) => el.childElementCount > 0),
          ),
        "empty-state illustration uses vendored Lucide geometry",
      );
      await page.keyboard.press("Escape");
    }
    assert.deepEqual(errors, []);
    console.log("PASS: component concepts " + (only || "all"));
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
