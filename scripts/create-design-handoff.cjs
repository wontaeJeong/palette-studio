#!/usr/bin/env node
/* No network or npm dependencies. Produces a deterministic agent handoff. */
"use strict";
const fs = require("node:fs");
const path = require("node:path");
const { reconcile, outputPath, digest } = require("./handoff-output.cjs");
const { withOutputLock } = require("./handoff-io.cjs");
const handoff = require("../data/handoff-core.js");
const root = path.resolve(__dirname, "..");
const read = (file) => fs.readFileSync(file, "utf8");
const catalog = JSON.parse(read(path.join(root, "data/palettes.json")));
const fonts = JSON.parse(read(path.join(root, "data/fonts.json")));
const iconDir = path.join(root, "data/icon-parts");
const iconCatalog = fs.readdirSync(iconDir).filter((f) => f.endsWith(".js")).sort()
  .flatMap((file) => {
    const match = read(path.join(iconDir, file)).match(/\.push\((\[[\s\S]*\])\);/);
    if (!match) throw Error("Invalid icon catalog " + file);
    return JSON.parse(match[1]);
  });
const help = [
  "Palette Studio agent handoff generator (no package install needed)",
  "",
  "node scripts/create-design-handoff.cjs [options]",
  "",
  "  --config <file>          JSON config exported by handoff.html",
  "  --out <directory>       output directory (default: out/design-handoff)",
  "  --project <name>        descriptive project name",
  "  --palette <id>          one of 32 palette ids",
  "  --style <id>            operational|soft|outline|editorial|compact|contrast",
  "  --target <name>         new-app|existing-app",
  "  --scope <name>          both|light-only|dark-only",
  "  --layout <name>         existing|dashboard|content|workflow|marketing",
  "  --framework <name>      react|vanilla|astro",
  "  --ui-library <name>     vanilla|base-ui|radix|react-aria|mui|mantine",
  "  --body-font <id>        from data/fonts.json",
  "  --code-font <id>        from data/fonts.json",
  "  --font-source <name>    cdn-first|local-only|system",
  "  --icons <csv>           icon ids (e.g. house,search,shield-check)",
  "  --check                 verify existing output byte-for-byte; no writes",
  "  --list                  list palette/style IDs and icon categories",
  "  --help                  show help",
  "",
  "Example:",
  "node scripts/create-design-handoff.cjs --palette slate-blue --scope dark-only --target existing-app --layout existing --out design/",
  ""
].join("\n");
function parse(argv) {
  const result = {};
  const flags = new Set(["check", "list", "help"]);
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith("--")) throw Error("Unexpected argument " + arg + "\n" + help);
    const key = arg.slice(2);
    if (flags.has(key)) { result[key] = true; continue; }
    if (!["config", "out", "project", "palette", "style", "target", "scope", "layout",
      "framework", "ui-library", "body-font", "code-font", "font-source", "icons"].includes(key))
      throw Error("Unknown option " + arg);
    if (!argv[i + 1] || argv[i + 1].startsWith("--")) throw Error("Missing value for " + arg);
    result[key] = argv[++i];
  }
  return result;
}
function optionalFiles(config) {
  const result = new Map(Object.entries(handoff.libraryFiles(config, catalog))
    .map(([name, body]) => [name, Buffer.from(body)]));
  function asset(name, source, expectedHash) {
    const bytes = fs.readFileSync(path.join(root, source));
    if (expectedHash && digest(bytes) !== expectedHash)
      throw Error("Asset integrity check failed: " + source);
    result.set(name, bytes);
  }
  for (const icon of config.icons)
    asset("icons/" + icon + ".svg", "assets/icons/" + icon + ".svg");
  if (config.icons.length) asset("icons/LICENSE-LUCIDE.txt", "assets/icons/LICENSE-LUCIDE.txt");
  if (config.fonts.source !== "system") {
    for (const font of handoff.chosenFonts(config, fonts).filter(Boolean)) {
      for (const face of font.faces)
        asset("fonts/" + font.id + "/" + path.basename(face.local), face.local, face.sha256);
      asset("fonts/" + font.id + "/OFL.txt", "assets/fonts/" + font.id + "/OFL.txt");
    }
  }
  return result;
}

function legacyOwnership(output) {
  const previous = outputPath(output, "design-profile.json");
  if (!fs.existsSync(previous)) return new Map();
  const profile = JSON.parse(read(previous));
  const old = handoff.normalize({ ...profile, icons: profile.icons?.names }, catalog, fonts, iconCatalog);
  const owned = optionalFiles(old);
  // Older generators could overwrite the profile while leaving the previous
  // recipe and unrelated-looking SVGs behind. Their provenance is now lost.
  for (const [name, signature] of [
    ["library-theme.ts", "/* Selected HEX branches only."],
    ["shadcn-tokens.css", "/* shadcn/ui is a copied-component recipe for "],
  ]) {
    if (owned.has(name)) continue;
    const target = outputPath(output, name);
    if (fs.existsSync(target) && read(target).startsWith(signature))
      throw Error("Mixed legacy handoff contains " + name + "; regenerate into an empty directory to preserve untracked assets.");
  }
  return owned;
}

// Validate ownership records against the catalog before resolving any paths.
// Membership alone never grants permission to remove a project file.
function optionalNames(config) {
  const names = new Set(["icons/LICENSE-LUCIDE.txt"]);
  for (const icon of iconCatalog) names.add("icons/" + icon.name + ".svg");
  for (const font of fonts.fonts) {
    names.add("fonts/" + font.id + "/OFL.txt");
    for (const face of font.faces) names.add("fonts/" + font.id + "/" + path.basename(face.local));
  }
  for (const library of require("../data/ui-libraries.js").libraries) {
    for (const name of Object.keys(handoff.libraryFiles({ ...config, uiLibrary: library.id }, catalog)))
      names.add(name);
  }
  return names;
}

function main() {
  const flags = parse(process.argv.slice(2));
  if (flags.help) { process.stdout.write(help); return; }
  if (flags.list) {
    console.log(JSON.stringify({
      palettes: catalog.palettes.map((p) => p.id),
      styles: catalog.styles.map((s) => s.id),
      layouts: Object.keys(handoff.layouts), frameworks: handoff.frameworks,
      uiLibraries: require("../data/ui-libraries.js").libraries.map(l=>l.id),
      icons: iconCatalog.map((i) => i.name),
    }, null, 2));
    return;
  }
  let input = flags.config ? JSON.parse(read(path.resolve(flags.config))) : {};
  for (const [flag, field] of Object.entries({
    project: "project", palette: "palette", style: "style", target: "target",
    scope: "scope", layout: "layout", framework: "framework", "ui-library": "uiLibrary",
  })) if (flags[flag]) input[field] = flags[flag];
  input.fonts = { ...(input.fonts || {}) };
  if (flags["body-font"]) input.fonts.body = flags["body-font"];
  if (flags["code-font"]) input.fonts.code = flags["code-font"];
  if (flags["font-source"]) input.fonts.source = flags["font-source"];
  if (flags.icons !== undefined) input.icons = flags.icons.split(",").map((s) => s.trim()).filter(Boolean);
  const config = handoff.normalize(input, catalog, fonts, iconCatalog);
  const output = path.resolve(flags.out || "out/design-handoff");
  const checking = Boolean(flags.check);
  const files = new Map();
  function save(name, value) {
    files.set(name, Buffer.isBuffer(value) ? value : Buffer.from(value));
  }
  const profile = handoff.profile(config, catalog);
  save("handoff-config.json", JSON.stringify(config, null, 2) + "\n");
  save("handoff-config.schema.json", read(path.join(root, "data/handoff-config.schema.json")));

  save("design-profile.schema.json", read(path.join(root, "data/handoff-profile.schema.json")));
  save("design.md", handoff.designMD(config, catalog));
  save("selected-theme.css", handoff.themeCSS(config, catalog));
  save("selected-style.css", handoff.styleCSS(config, catalog));
  save("selected-motion.css", handoff.motionCSS(config));
  save("selected-fonts.css", handoff.fontCSS(config, fonts));
  save("AGENT-TASK.md", handoff.agentTask(config,catalog));
  save("QA-CHECKLIST.md", handoff.checklist(config));
  const optional = optionalFiles(config);
  for (const [name, bytes] of optional) files.set(name, bytes);
  save("README.md", [
    "# Palette Studio project handoff",
    "",
    "These files describe an explicit, reusable design decision. They are not a new component framework.",
    "",
    "1. Commit design-profile.json and design.md to your target project.",
    "2. Use AGENT-TASK.md to give OpenCode/Claude Code the specific implementation constraints.",
    "3. Merge the allowed color scope from selected-theme.css into the project's canonical theme.",
    "4. Apply typography and optional selected-style.css only after mapping existing components.",
    "5. Use only the icons in icons/ as SVG sources, or the separately built React icon tarball.",
    "6. Record actual browser and accessibility evidence in QA-CHECKLIST.md.",
    "",
    "Selected font WOFF2 binaries and their OFL licenses are under fonts/. No CDN is required",
    "when font-source=local-only; cdn-first tries a pinned CDN source before bundled fallback.",
    "Do not alter component architecture solely to match a generic dashboard sample.",
    ""
  ].join("\n"));
  save("design-profile.json", JSON.stringify(profile, null, 2) + "\n");
  const apply = () => reconcile(output, files, optional, checking, optionalNames(config), () => legacyOwnership(output));
  if (checking) apply();
  else {
    fs.mkdirSync(output, { recursive: true });
    withOutputLock(output, apply);
  }
  console.log((checking ? "Verified" : "Wrote") + " " + files.size +
    " handoff files; palette=" + config.palette + " scope=" + config.scope +
    " icons=" + config.icons.length + " path=" + output);
}
try { main(); } catch (error) { console.error(error.message); process.exitCode = 1; }
