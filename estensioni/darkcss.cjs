// Genera le regole html.dark per le classi colore Tailwind usate nel bundle.
const fs = require("fs");
const colors = require("/home/claude/pwa/node_modules/tailwindcss/colors");
const src = fs.readFileSync(process.argv[2], "utf8");
const toks = new Set();
for (const t0 of src.split("\n").filter(Boolean)) toks.add(t0);
const hex2rgb = (h) => { h = h.replace("#", ""); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const rgba = (hex, a) => { const [r, g, b] = hex2rgb(hex); return a == null ? `rgb(${r} ${g} ${b})` : `rgb(${r} ${g} ${b} / ${a})`; };
const inv = { 50: 950, 100: 900, 200: 800, 300: 700, 400: 500, 500: 400, 600: 400, 700: 300, 800: 200, 900: 100, 950: 50 };
function map(kind, hue, shade) {
  if (hue === "white") return kind === "bg" ? colors.slate[900] : kind === "text" ? colors.slate[100] : colors.slate[700];
  if (hue === "black") return kind === "text" ? colors.slate[100] : colors.slate[950];
  const pal = colors[hue]; if (!pal) return null; shade = +shade;
  if (hue === "slate" || hue === "gray") {
    if (kind === "bg") { const m = { 50: 950, 100: 800, 200: 700, 300: 600 }; if (m[shade]) return colors.slate[m[shade]]; return pal[shade]; }
    if (kind === "border" || kind === "divide") { const m = { 100: 800, 200: 800, 300: 700, 400: 600 }; return colors.slate[m[shade] || inv[shade] || shade]; }
    return colors.slate[inv[shade] || shade];
  }
  if (kind === "bg") { if (shade <= 100) return rgba(pal[900], 0.35); if (shade <= 200) return rgba(pal[800], 0.5); return pal[shade]; }
  if (kind === "border" || kind === "divide") { if (shade <= 300) return pal[800]; return pal[shade <= 500 ? 500 : 400]; }
  if (kind === "text" || kind === "decoration" || kind === "accent") { if (shade >= 600) return pal[shade >= 800 ? 200 : 300]; return pal[shade]; }
  return null;
}
const esc = (s) => s.replace(/([\[\]&>:\/.!])/g, "\\$1");
const rules = [];
for (const t of toks) {
  let parts; if (t.startsWith("[&>div:first-child]:")) parts = ["[&>div:first-child]", t.slice(20)]; else parts = t.split(":"); const util = parts.pop(); const variants = parts;
  let m = util.match(/^(bg|text|border(?:-[lrtb])?|divide|ring|decoration|accent)-(white|black|[a-z]+-\d{2,3})(?:\/(\d{1,3}))?$/);
  if (!m) continue;
  const [, kindRaw, col, op] = m; const kind = kindRaw.startsWith("border") ? "border" : kindRaw;
  const [hue, shade] = col.includes("-") ? col.split("-") : [col, null];
  let c = map(kind, hue, shade); if (!c) continue;
  if (op && c.startsWith("#")) c = rgba(c, (+op) / 100);
  const prop = { bg: "background-color", text: "color", border: kindRaw === "border" ? "border-color" : `border-${{ l: "left", r: "right", t: "top", b: "bottom" }[kindRaw.slice(-1)]}-color`, divide: "border-color", ring: "--tw-ring-color", decoration: "text-decoration-color", accent: "accent-color" }[kind];
  let sel = "." + esc(t);
  const pseudo = { active: ":active", hover: ":hover", focus: ":focus", "focus-within": ":focus-within", disabled: ":disabled", first: ":first-child", last: ":last-child" };
  let ok = true;
  for (const v of variants) {
    if (pseudo[v]) sel += pseudo[v];
    else if (v === "[&>div:first-child]") sel += ">div:first-child";
    else if (v === "[&_a]") sel += " a";
    else if (v === "marker") sel += " ::marker";
    else if (v === "placeholder") sel += "::placeholder";
    else { ok = false; }
  }
  if (!ok) continue;
  if (kind === "divide") sel += ">:not([hidden])~:not([hidden])";
  rules.push(`html.dark ${sel}{${prop}:${c}}`);
}
rules.push(`html.dark{color-scheme:dark;background:${colors.slate[950]}}`,
  `html.dark body{background:${colors.slate[950]};color:${colors.slate[100]}}`,
  `html.dark input,html.dark textarea{color-scheme:dark}`,
  `html.dark img[src$=".webp"],html.dark img[src$=".svg"]{filter:brightness(.92)}`,
  `html.dark mark{background:${colors.amber[700]};color:#fff}`,
  `html.dark #algv{background:${colors.slate[950]}}html.dark #algv-bar{background:${colors.slate[900]};color:${colors.slate[100]};border-color:${colors.slate[700]}}html.dark #algv-bar button,html.dark #algv-bar a{background:${colors.slate[800]};color:${colors.blue[300]};border-color:${colors.slate[700]}}html.dark #algv-title{color:${colors.slate[400]}}`,
  `html.dark .shadow-\\[inset_0_0_0_3px_white\\]{box-shadow:inset 0 0 0 3px ${colors.slate[900]}}`);
fs.writeFileSync(process.argv[3], rules.join("\n"));
console.log(toks.size, "tokens,", rules.length, "rules");
