// MALAYSIAN SNR MASTERCLASS — premium redesign generator (pptxgenjs)
const pptxgen = require("pptxgenjs");
const path = require("path");
// Optional: theme-colour helper from the pptx skill. Without it the deck still builds; only the theme palette is not written.
let applyTheme = async () => {};
try { ({ applyTheme } = require(process.env.APPLY_THEME || "./apply_theme.js")); } catch (e) { console.warn("apply_theme.js not found: skipping theme colours"); }

const OUT = process.argv[2] || path.join(__dirname, "..", "deck", "MALAYSIAN_SNR_MASTERCLASS_PREMIUM.pptx");
const A = (f) => path.join(__dirname, "assets", f);

// ---------- Brand ----------
const BK = "0B0B0D", PK = "FF1B8D", BP = "FF6699", OW = "F5F5F5", GR = "A1A1AA", CH = "18181B";
const G1 = "71717A", G2 = "3F3F46", G3 = "27272A", G4 = "52525B", LG = "D4D4D8";
const FONT = "Inter";
const W = 13.333, H = 7.5, M = 0.75;

const THEME = {
  name: "Malaysian SNR",
  headFontFace: FONT, bodyFontFace: FONT,
  colors: { dk1: BK, lt1: OW, dk2: CH, lt2: "FFFFFF", accent1: PK, accent2: BP, accent3: GR,
    accent4: G2, accent5: G1, accent6: LG, hlink: BP, folHlink: GR },
};

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.title = "Malaysian SNR Masterclass";
pres.author = "Malaysian SNR";
pres.theme = { headFontFace: FONT, bodyFontFace: FONT };

// Layouts (frames). Content is composed per slide on top.
pres.defineSlideMaster({ title: "MYSNR_DARK", background: { path: A("bg_dark.jpg") } });
pres.defineSlideMaster({ title: "MYSNR_HERO", background: { path: A("bg_hero.jpg") } });
pres.defineSlideMaster({ title: "MYSNR_GLOW_BOTTOM", background: { path: A("bg_glow_bottom.jpg") } });
pres.defineSlideMaster({ title: "MYSNR_GLOW_LEFT", background: { path: A("bg_glow_left.jpg") } });
pres.defineSlideMaster({ title: "MYSNR_SPOT", background: { path: A("bg_spot_top.jpg") } });
pres.defineSlideMaster({ title: "MYSNR_LIGHT", background: { path: A("bg_light.jpg") } });
pres.defineSlideMaster({ title: "MYSNR_CHARCOAL", background: { path: A("bg_charcoal.jpg") } });

const NOTE_HEAD = "[NEW PRESENTER CUES — written from the visible slide content only. Original speaker notes were not available (PDF source).]\n\n";

// ---------- Helpers ----------
function T(s, text, x, y, w, h, o = {}) {
  const opt = Object.assign({ x, y, w, h, fontFace: FONT, fontSize: 20, color: OW, margin: 0,
    valign: "top", isTextBox: true, fit: "none", paraSpaceAfter: 0 }, o);
  s.addText(text, opt);
}
function line(s, x1, y1, x2, y2, o = {}) {
  const flipV = y2 < y1, flipH = x2 < x1;
  s.addShape(pres.shapes.LINE, Object.assign({ x: Math.min(x1, x2), y: Math.min(y1, y2),
    w: Math.max(Math.abs(x2 - x1), 0.0001), h: Math.max(Math.abs(y2 - y1), 0.0001), flipV, flipH,
    line: Object.assign({ color: G2, width: 0.75 }, o.line || {}) }, o.name ? { objectName: o.name } : {}));
}
function rect(s, x, y, w, h, fill, o = {}) {
  s.addShape(o.round ? pres.shapes.ROUNDED_RECTANGLE : pres.shapes.RECTANGLE, Object.assign({ x, y, w, h,
    fill: fill ? { color: fill, transparency: o.tr || 0 } : { type: "none" },
    line: o.line ? Object.assign({ width: 0.75 }, o.line) : { type: "none" },
    rectRadius: o.round || undefined }, o.name ? { objectName: o.name } : {}));
}
function oval(s, x, y, d, fill, o = {}) {
  s.addShape(pres.shapes.OVAL, Object.assign({ x: x - d / 2, y: y - d / 2, w: d, h: d,
    fill: fill ? { color: fill, transparency: o.tr || 0 } : { type: "none" },
    line: o.line ? Object.assign({ width: 1 }, o.line) : { type: "none" } }, o.name ? { objectName: o.name } : {}));
}
function poly(s, pts, x, y, w, h, o = {}) {
  // pts in 0..1 normalised (x right, y down)
  s.addShape(pres.shapes.CUSTOM_GEOMETRY, { x, y, w, h, fill: { type: "none" },
    line: Object.assign({ color: OW, width: 2.25 }, o.line || {}),
    points: pts.map((p, i) => ({ x: p[0] * w, y: p[1] * h, ...(i === 0 ? { moveTo: true } : {}) })),
    objectName: o.name });
}
function tri(s, cx, cy, size, rot, color) {
  s.addShape(pres.shapes.ISOSCELES_TRIANGLE, { x: cx - size / 2, y: cy - size / 2, w: size, h: size * 0.85,
    rotate: rot, fill: { color }, line: { type: "none" } });
}
function chrome(s, n, section, mode = "dark") {
  const dim = mode === "light" ? G1 : G1, strong = mode === "light" ? BK : OW;
  oval(s, M + 0.05, 0.5, 0.09, PK);
  T(s, [{ text: "MYSNR", options: { bold: true, color: strong } }, { text: "   /   " + section.toUpperCase(), options: { color: dim } }],
    M + 0.2, 0.41, 7, 0.2, { fontSize: 10, charSpacing: 2.5 });
  T(s, [{ text: String(n).padStart(2, "0"), options: { color: strong, bold: true } }, { text: "  /  32", options: { color: dim } }],
    W - M - 2, 0.41, 2, 0.2, { fontSize: 10, align: "right", charSpacing: 2.5 });
}
function statement(s, runs, o = {}) {
  const y = o.y || 6.62;
  T(s, runs, o.x || M, y, o.w || W - 2 * M, 0.45, Object.assign({ fontSize: 20, bold: true, color: OW, valign: "middle" }, o));
}
function label(s, text, x, y, o = {}) {
  T(s, text, x, y, o.w || 5, 0.25, Object.assign({ fontSize: 11, bold: true, color: PK, charSpacing: 3 }, o));
}
function placeholderArea(s, x, y, w, h, title, sub, o = {}) {
  rect(s, x, y, w, h, o.fill || CH, { line: { color: o.lineColor || G2, width: 1, dashType: "dash" }, name: "INSERT AREA — " + title });
  // faint chart grid
  if (o.grid !== false) {
    for (let i = 1; i < 6; i++) line(s, x + 0.2, y + (h * i) / 6, x + w - 0.2, y + (h * i) / 6, { line: { color: o.gridColor || G3, width: 0.5 } });
  }
  T(s, title, x, y + h / 2 - 0.35, w, 0.4, { fontSize: o.tsize || 20, bold: true, color: o.tcolor || BP, align: "center", charSpacing: 3 });
  if (sub) T(s, sub, x + 0.3, y + h / 2 + 0.12, w - 0.6, 0.5, { fontSize: 14, color: GR, align: "center" });
}
// Candles: arr of [o,h,l,c]
function candles(s, data, x, y, w, h, o = {}) {
  const lo = o.min ?? Math.min(...data.map((d) => d[2])), hi = o.max ?? Math.max(...data.map((d) => d[1]));
  const py = (v) => y + h - ((v - lo) / (hi - lo)) * h;
  const step = w / data.length, bw = step * (o.bodyRatio || 0.58);
  const up = o.up || OW, dn = o.dn || G4;
  data.forEach((d, i) => {
    const cx = x + step * i + step / 2;
    const [op, hh, ll, cl] = d, isUp = cl >= op;
    const dim = o.dimFrom !== undefined && i >= o.dimFrom;
    const col = (o.colors && o.colors[i]) || (isUp ? up : dn);
    line(s, cx, py(hh), cx, py(ll), { line: { color: col, width: 1 } });
    const top = py(Math.max(op, cl)), bot = py(Math.min(op, cl));
    rect(s, cx - bw / 2, top, bw, Math.max(bot - top, 0.025), col, { tr: dim ? 60 : 0 });
  });
  return { py, px: (i) => x + step * i + step / 2, step };
}
function genCandles(closes, seed = 1) {
  let r = seed;
  const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const out = [];
  for (let i = 1; i < closes.length; i++) {
    const o = closes[i - 1], c = closes[i];
    const span = Math.abs(c - o) + 0.6;
    out.push([o, Math.max(o, c) + rnd() * span * 0.5 + 0.15, Math.min(o, c) - rnd() * span * 0.5 - 0.15, c]);
  }
  return out;
}
function chatPill(s, text, x, y, w, mode = "dark") {
  rect(s, x, y, w, 0.62, mode === "dark" ? PK : BK, { round: 0.5, name: "Chat instruction" });
  // chat bubble glyph
  s.addShape(pres.shapes.ROUNDED_RECTANGULAR_CALLOUT, { x: x + 0.28, y: y + 0.17, w: 0.34, h: 0.25,
    fill: { color: mode === "dark" ? BK : PK }, line: { type: "none" } });
  T(s, text, x + 0.78, y, w - 0.95, 0.62, { fontSize: 18, bold: true, color: mode === "dark" ? BK : OW, valign: "middle" });
}

// ---------- Slides ----------
let n = 0;
let curSection = "";
function sec(t) { curSection = t; pres.addSection({ title: t }); }

// ===== SECTION 1 =====
sec("Connection & Curiosity");

// 01 — Hero
{
  const s = pres.addSlide({ masterName: "MYSNR_HERO", sectionTitle: curSection }); n = 1;
  rect(s, M, 0.55, 2.1, 0.62, null, { line: { color: G2, dashType: "dash" }, name: "OFFICIAL LOGO — insert supplied file" });
  T(s, "OFFICIAL LOGO", M, 0.55, 2.1, 0.62, { fontSize: 10, color: G1, align: "center", valign: "middle", charSpacing: 3 });
  oval(s, W - M - 2.85, 0.86, 0.11, PK);
  T(s, "LIVE MASTERCLASS", W - M - 3.4, 0.74, 3.4, 0.25, { fontSize: 12, bold: true, color: OW, charSpacing: 4, align: "right" });
  T(s, "MALAYSIAN", M - 0.06, 1.8, 12, 1.3, { fontSize: 84, bold: true, color: OW, charSpacing: -2, valign: "bottom" });
  T(s, [{ text: "SNR ", options: { color: PK } }, { text: "MASTERCLASS", options: { color: OW } }],
    M - 0.06, 3.05, 12.3, 1.3, { fontSize: 84, bold: true, charSpacing: -2, valign: "top" });
  T(s, "From Following Signals to Understanding the Market.", M, 4.72, 11.8, 0.5, { fontSize: 28, bold: true, color: OW });
  T(s, "Learn to read the market with greater clarity, structure and discipline.", M, 5.32, 9.5, 0.45, { fontSize: 20, color: GR });
  line(s, M, 6.55, W - M, 6.55, { line: { color: G3, width: 0.75 } });
  T(s, "CONNECTION & CURIOSITY", M, 6.75, 5, 0.25, { fontSize: 10, color: G1, charSpacing: 3 });
  T(s, "01  /  32", W - M - 2, 6.75, 2, 0.25, { fontSize: 10, color: G1, charSpacing: 3, align: "right" });
  s.addNotes(NOTE_HEAD + "Welcome everyone to the Malaysian SNR Masterclass. Today's journey: from following signals to understanding the market — learning to read it with greater clarity, structure and discipline.\n\n[PRODUCTION] Replace the dashed box top-left with the supplied official logo file (do not redraw).");
}

// 02 — Poll
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 2;
  chrome(s, 2, "Connection & Curiosity");
  label(s, "LIVE POLL", M, 1.25);
  T(s, "Where Are You in Your Trading Journey?", M, 1.6, 4.6, 3.2, { fontSize: 48, bold: true, charSpacing: -1 });
  chatPill(s, "Type A, B, C or D in the chat.", M, 5.55, 4.6);
  const opts = [["A", "I’m new to trading and don’t know where to start."], ["B", "I’ve tried multiple strategies but still struggle."],
    ["C", "I depend on signals because I lack confidence in my analysis."], ["D", "I understand technical analysis but struggle with execution."]];
  const x0 = 6.1, y0 = 1.25, rh = 1.3;
  opts.forEach(([l, t], i) => {
    const y = y0 + i * rh;
    if (i > 0) line(s, x0, y, W - M, y, { line: { color: G3 } });
    T(s, l, x0, y + 0.12, 1.1, 1.05, { fontSize: 66, bold: true, color: i % 2 ? OW : PK, valign: "middle" });
    T(s, t, x0 + 1.25, y + 0.12, W - M - x0 - 1.25, 1.05, { fontSize: 22, color: OW, valign: "middle" });
  });
  s.addNotes(NOTE_HEAD + "Quick poll: where are you in your trading journey? Read A–D aloud. Ask everyone to type A, B, C or D in the chat, then acknowledge a few answers by name.");
}

// 03 — Same market, different perspectives
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 3;
  rect(s, W / 2, 0, W / 2, H, CH, { name: "Trader B panel" });
  chrome(s, 3, "Connection & Curiosity");
  T(s, "Same Market. Different Perspectives.", M, 1.0, W - 2 * M, 0.75, { fontSize: 40, bold: true, align: "center", charSpacing: -1 });
  const closes = [40, 42, 41, 44, 46, 45, 43, 44, 47, 49, 48, 46, 45, 47, 50, 52, 51, 49, 48, 50, 53, 55, 54, 56];
  const data = genCandles(closes, 11);
  const cy = 2.35, ch = 2.75, cw = 5.1;
  // Trader A
  const a = candles(s, data, M + 0.1, cy, cw, ch, { min: 37, max: 58 });
  const marks = [[2, 41], [5, 45.5], [7, 44], [10, 48.5], [12, 45], [15, 52], [17, 49], [19, 50], [21, 55]];
  marks.forEach(([i, v], k) => {
    const up = k % 2 === 0;
    s.addShape(pres.shapes.ISOSCELES_TRIANGLE, { x: a.px(i) - 0.09, y: a.py(v) + (up ? 0.25 : -0.45), w: 0.18, h: 0.16,
      rotate: up ? 0 : 180, fill: { color: BP }, line: { type: "none" } });
  });
  // Trader B (same chart)
  const bx = W / 2 + 0.55;
  const b = candles(s, data, bx, cy, cw, ch, { min: 37, max: 58 });
  line(s, bx, b.py(45), bx + cw, b.py(45), { line: { color: PK, width: 1.5, dashType: "dash" } });
  T(s, "KEY LEVEL", bx + cw - 1.3, b.py(45) + 0.06, 1.3, 0.22, { fontSize: 11, bold: true, color: PK, align: "right", charSpacing: 2 });
  oval(s, b.px(13), b.py(47) - 0.0, 0.32, null, { line: { color: OW, width: 1.5 } });
  T(s, "Illustrative chart · same market shown twice", M, cy + ch + 0.08, cw, 0.25, { fontSize: 11, color: G1 });
  // Text
  label(s, "TRADER A", M + 0.1, 5.5, { color: BP });
  T(s, "Sees opportunities everywhere; reacts to price; relies on assumptions.", M + 0.1, 5.82, 5.1, 0.7, { fontSize: 20, color: LG });
  label(s, "TRADER B", bx, 5.5);
  T(s, "Identifies relevant levels; waits for confirmation; follows a process.", bx, 5.82, 5.1, 0.7, { fontSize: 20, color: OW });
  statement(s, [{ text: "The difference is " }, { text: "how you interpret the chart.", options: { color: PK } }], { align: "center", y: 6.7 });
  s.addNotes(NOTE_HEAD + "Same market, two traders. Trader A sees opportunities everywhere, reacts to price and relies on assumptions. Trader B identifies relevant levels, waits for confirmation and follows a process. The difference is how you interpret the chart.\n\n[PRODUCTION] Chart is an illustrative drawing. Replace with one verified market chart (same chart on both sides) if available.");
}

// 04 — Learning roadmap
{
  const s = pres.addSlide({ masterName: "MYSNR_SPOT", sectionTitle: curSection }); n = 4;
  chrome(s, 4, "Connection & Curiosity");
  label(s, "TODAY’S OUTCOMES", M, 1.25);
  T(s, "What You’ll Be Able to Do Today", M, 1.6, 4.4, 2.6, { fontSize: 46, bold: true, charSpacing: -1 });
  const items = ["Recognise three fundamental mistakes.", "Understand the Malaysian SNR framework.", "Identify and explain a relevant key level.",
    "Distinguish a level from an entry.", "Know what to practise next."];
  const x0 = 5.6, y0 = 1.35, gap = 0.9;
  line(s, x0 + 0.3, y0 + 0.35, x0 + 0.3, y0 + 0.35 + gap * 4, { line: { color: G2, width: 1 } });
  items.forEach((t, i) => {
    const y = y0 + i * gap;
    oval(s, x0 + 0.3, y + 0.35, 0.6, i === 4 ? PK : BK, { line: { color: i === 4 ? PK : G4, width: 1 } });
    T(s, String(i + 1).padStart(2, "0"), x0, y + 0.05, 0.6, 0.6, { fontSize: 16, bold: true, color: i === 4 ? BK : OW, align: "center", valign: "middle" });
    T(s, t, x0 + 0.95, y + 0.05, W - M - x0 - 0.95, 0.6, { fontSize: 22, color: OW, valign: "middle" });
  });
  T(s, [{ text: "I don’t just want you to follow my analysis. " , options: { color: GR } }, { text: "I want you to understand it.", options: { color: OW } }],
    M, 5.95, 4.8, 1.0, { fontSize: 22, bold: true });
  s.addNotes(NOTE_HEAD + "By the end of today you'll be able to: recognise three fundamental mistakes, understand the Malaysian SNR framework, identify and explain a relevant key level, distinguish a level from an entry, and know what to practise next. I don't just want you to follow my analysis — I want you to understand it.");
}

// ===== SECTION 2 =====
sec("My Story");

// 05 — Journey (light editorial)
{
  const s = pres.addSlide({ masterName: "MYSNR_LIGHT", sectionTitle: curSection }); n = 5;
  // presenter photo area (full-bleed left)
  rect(s, 0, 0, 4.6, H, CH, { name: "PRESENTER PHOTO — insert authentic photo" });
  T(s, "PRESENTER\nPHOTO", 0, 3.0, 4.6, 0.9, { fontSize: 18, bold: true, color: G1, align: "center", charSpacing: 4 });
  T(s, "Insert authentic photo · crop to fill", 0, 3.95, 4.6, 0.3, { fontSize: 12, color: G1, align: "center" });
  oval(s, 5.35 + 0.05, 0.5, 0.09, PK);
  T(s, [{ text: "MYSNR", options: { bold: true, color: BK } }, { text: "   /   MY STORY", options: { color: G1 } }], 5.55, 0.41, 5, 0.2, { fontSize: 10, charSpacing: 2.5 });
  T(s, [{ text: "05", options: { bold: true, color: BK } }, { text: "  /  32", options: { color: G1 } }], W - M - 2, 0.41, 2, 0.2, { fontSize: 10, align: "right", charSpacing: 2.5 });
  T(s, "My Journey Didn’t Start With Success", 5.35, 1.15, 7.3, 1.5, { fontSize: 44, bold: true, color: BK, charSpacing: -1 });
  const x = 5.35, colW = 3.55;
  // 4 milestones as editorial grid w/o boxes
  const cells = [
    { big: "Before trading", small: "Cabin crew and freelance work.", bigSize: 30 },
    { big: "RM450", small: "Monthly room rental.", bigSize: 56 },
    { big: "$50", small: "Starting trading capital.", bigSize: 56, pink: true },
    { big: "Then…", small: "Mistakes, losses and uncertainty.", bigSize: 30 },
  ];
  cells.forEach((c, i) => {
    const cx = x + (i % 2) * (colW + 0.25), cy = 2.8 + Math.floor(i / 2) * 1.85;
    line(s, cx, cy, cx + colW, cy, { line: { color: LG, width: 1 } });
    T(s, String(i + 1).padStart(2, "0"), cx, cy + 0.12, 0.6, 0.25, { fontSize: 11, bold: true, color: G1, charSpacing: 2 });
    T(s, c.big, cx, cy + 0.32, colW, 0.85, { fontSize: c.bigSize, bold: true, color: c.pink ? PK : BK, valign: "middle", charSpacing: -1, lineSpacingMultiple: 0.85 });
    T(s, c.small, cx, cy + 1.18, colW, 0.62, { fontSize: 18, color: G4 });
  });
  T(s, "I started with uncertainty, just like many of you.", 5.35, 6.6, 7.3, 0.45, { fontSize: 22, bold: true, color: BK });
  s.addNotes(NOTE_HEAD + "My journey didn't start with success. Before trading I worked as cabin crew and did freelance work. I was paying RM450 a month for a room. I started trading with $50 — and there were mistakes, losses and uncertainty. I started with uncertainty, just like many of you.\n\n[CONTENT NOTE] The labels 'Before trading' and 'Then…' are typographic splits of the original lines 'Before trading: cabin crew and freelance work.' and 'Mistakes, losses and uncertainty.' — no new facts added.\n[PRODUCTION] Insert authentic presenter photo in the left panel.");
}

// 06 — RM20,000+
{
  const s = pres.addSlide({ masterName: "MYSNR_GLOW_BOTTOM", sectionTitle: curSection }); n = 6;
  chrome(s, 6, "My Story");
  T(s, "The Mistake That Changed How I Trade", M, 1.05, W - 2 * M, 0.6, { fontSize: 32, bold: true, color: OW, align: "center" });
  T(s, "NFP TRADING LOSS", M, 2.0, W - 2 * M, 0.35, { fontSize: 14, bold: true, color: GR, align: "center", charSpacing: 6 });
  T(s, "RM20,000+", M - 0.3, 2.45, W - 2 * M + 0.6, 2.0, { fontSize: 130, bold: true, color: PK, align: "center", valign: "middle", charSpacing: -4 });
  const lx = 2.6, lw = 3.9;
  T(s, "01", lx, 4.85, 0.6, 0.3, { fontSize: 12, bold: true, color: PK, charSpacing: 2 });
  T(s, "Reconsider how decisions were made.", lx, 5.15, lw, 0.75, { fontSize: 22, color: OW });
  T(s, "02", lx + lw + 0.45, 4.85, 0.6, 0.3, { fontSize: 12, bold: true, color: PK, charSpacing: 2 });
  T(s, "Review emotions, structure and risk.", lx + lw + 0.45, 5.15, lw, 0.75, { fontSize: 22, color: OW });
  statement(s, [{ text: "A painful experience becomes valuable when you understand what needs to change." }], { align: "center", y: 6.55, fontSize: 20, color: LG });
  s.addNotes(NOTE_HEAD + "This is the mistake that changed how I trade: an NFP trading loss of more than RM20,000. It forced me to reconsider how decisions were made, and to review emotions, structure and risk. A painful experience becomes valuable when you understand what needs to change.\n\n[PRODUCTION] Do not add screenshots or further figures unless verified.");
}

// 07 — Mission
{
  const s = pres.addSlide({ masterName: "MYSNR_GLOW_LEFT", sectionTitle: curSection }); n = 7;
  chrome(s, 7, "My Story");
  label(s, "THE MISSION", M, 1.25);
  T(s, "Why I Teach Malaysian SNR Today", M, 1.6, 11, 0.7, { fontSize: 34, bold: true });
  T(s, [{ text: "I don’t just want you to follow me.\n", options: { color: GR } }, { text: "I want you to understand how I think.", options: { color: OW } }],
    M, 2.55, 11.5, 1.9, { fontSize: 46, bold: true, charSpacing: -1, lineSpacingMultiple: 1.0 });
  const items = ["Understand what you are looking at.", "Recognise why a level matters.", "Develop your own analytical skills.", "Build discipline through practice.", "Learn from your mistakes."];
  const cw = (W - 2 * M - 4 * 0.3) / 5;
  items.forEach((t, i) => {
    const x = M + i * (cw + 0.3);
    line(s, x, 4.95, x + cw, 4.95, { line: { color: i === 2 ? PK : G2, width: i === 2 ? 2 : 1 } });
    T(s, String(i + 1).padStart(2, "0"), x, 5.12, 1, 0.3, { fontSize: 12, bold: true, color: PK, charSpacing: 2 });
    T(s, t, x, 5.45, cw, 1.1, { fontSize: 19, color: OW });
  });
  s.addNotes(NOTE_HEAD + "Why do I teach Malaysian SNR today? So you can understand what you are looking at, recognise why a level matters, develop your own analytical skills, build discipline through practice and learn from your mistakes. I don't just want you to follow me — I want you to understand how I think.");
}

// ===== SECTION 3 =====
sec("Belief Transformation");

// 08 — Information overload
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 8;
  chrome(s, 8, "Belief Transformation");
  T(s, "Why Are You Still Struggling?", M, 1.0, 11, 0.7, { fontSize: 40, bold: true, charSpacing: -1 });
  const words = [["Tutorials.", 1.0, 2.2, 40, G4], ["Indicators.", 3.4, 2.75, 30, G1], ["SMC.", 0.85, 3.2, 54, GR], ["ICT.", 3.35, 3.55, 58, LG],
    ["Signal groups.", 1.0, 4.45, 34, G1], ["SNR.", 4.6, 4.35, 40, G4], ["Tutorials.", 4.3, 2.0, 18, G2], ["Indicators.", 0.9, 5.25, 18, G2], ["SMC.", 5.3, 5.2, 20, G2]];;
  words.forEach(([w, x, y, sz, c]) => T(s, w, x, y, 4, sz / 60 + 0.2, { fontSize: sz, bold: true, color: c }));
  T(s, "?", 5.95, 1.95, 1.2, 3.3, { fontSize: 200, bold: true, color: PK, valign: "middle", align: "center" });
  const tx = 7.75;
  T(s, "Yet confusion, uncertainty and impulsive decisions remain.", tx, 2.15, 4.85, 1.75, { fontSize: 28, bold: true, color: OW });
  line(s, tx, 4.15, tx + 4.8, 4.15, { line: { color: G3 } });
  T(s, "Knowing a concept is different from applying it independently.", tx, 4.35, 4.85, 1.2, { fontSize: 22, color: GR });
  statement(s, [{ text: "More information doesn’t automatically create " }, { text: "better decisions.", options: { color: PK } }]);
  s.addNotes(NOTE_HEAD + "Why are you still struggling? Tutorials. Indicators. SMC. ICT. Signal groups. SNR. Yet confusion, uncertainty and impulsive decisions remain. Knowing a concept is different from applying it independently. More information doesn't automatically create better decisions.\n\n[DESIGN NOTE] The scattered words repeat the original list (Tutorials, Indicators, SMC, ICT, Signal groups, SNR) as an information-overload visual; no new references added.");
}

// 09 — Strategy-hopping cycle
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 9;
  chrome(s, 9, "Belief Transformation");
  label(s, "MISTAKE #1", M, 1.25);
  T(s, "You Keep Starting Over", M, 1.6, 4.9, 1.8, { fontSize: 48, bold: true, charSpacing: -1 });
  // belief shift
  T(s, "OLD BELIEF", M, 4.15, 4, 0.25, { fontSize: 11, bold: true, color: G1, charSpacing: 3 });
  T(s, "Find the perfect strategy.", M, 4.45, 4.9, 0.5, { fontSize: 24, bold: true, color: G1, strike: "sngStrike" });
  T(s, "NEW BELIEF", M, 5.2, 4, 0.25, { fontSize: 11, bold: true, color: PK, charSpacing: 3 });
  T(s, "Practise and evaluate a consistent framework.", M, 5.5, 4.9, 0.9, { fontSize: 24, bold: true, color: OW });
  // cycle
  const cx = 8.95, cy = 4.05, r = 2.05;
  oval(s, cx, cy, r * 2, null, { line: { color: G2, width: 1.25, dashType: "dash" } });
  const nodes = ["Learn a strategy", "Experience a setback", "Lose confidence", "Find another strategy", "Start over"];
  nodes.forEach((t, i) => {
    const th = (i * 72) * Math.PI / 180;
    const nx = cx + r * Math.sin(th), ny = cy - r * Math.cos(th);
    oval(s, nx, ny, 0.24, i === 4 ? PK : OW);
    const mid = ((i * 72 + 36) * Math.PI) / 180;
    tri(s, cx + r * Math.sin(mid), cy - r * Math.cos(mid), 0.2, i * 72 + 36 + 90, G1);
    // label placement
    let lx, ly, al;
    const lw = 2.2; let lw2 = null;
    if (i === 0) { lx = nx - lw / 2; ly = ny - 0.85; al = "center"; }
    else if (i === 1) { lx = nx + 0.25; ly = ny - 0.3; al = "left"; lw2 = 1.75; }
    else if (i === 2) { lx = nx + 0.15; ly = ny + 0.15; al = "left"; }
    else if (i === 3) { lx = nx - lw - 0.15; ly = ny + 0.15; al = "right"; }
    else { lx = nx - lw - 0.25; ly = ny - 0.3; al = "right"; }
    T(s, t, lx, ly, lw2 || lw, 0.65, { fontSize: 19, bold: true, color: i === 4 ? PK : OW, align: al });
  });
  T(s, "↻", cx - 0.8, cy - 0.75, 1.6, 1.5, { fontSize: 80, color: G2, align: "center", valign: "middle" });
  s.addNotes(NOTE_HEAD + "Mistake number one: you keep starting over. Learn a strategy, experience a setback, lose confidence, find another strategy, start over — and the cycle repeats. Old belief: find the perfect strategy. New belief: practise and evaluate a consistent framework.");
}

// 10 — Where vs Why
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 10;
  chrome(s, 10, "Belief Transformation");
  label(s, "MISTAKE #2", M, 1.0);
  T(s, "You Know Where, But Not Why", M, 1.3, 11, 0.8, { fontSize: 42, bold: true, charSpacing: -1 });
  const closes = [60, 58, 59, 56, 54, 55, 52, 50, 51, 49, 50, 48, 49, 51, 50, 52, 54, 53, 55];
  const data = genCandles(closes, 5);
  const c = candles(s, data, M, 2.55, 5.6, 3.3, { min: 45, max: 62 });
  line(s, M, c.py(48.3), M + 5.6, c.py(48.3), { line: { color: PK, width: 1.5, dashType: "dash" } });
  const ex = c.px(13);
  oval(s, ex, c.py(48.3), 0.22, PK);
  T(s, "WHERE", ex - 0.6, c.py(48.3) + 0.25, 1.2, 0.3, { fontSize: 13, bold: true, color: PK, align: "center", charSpacing: 3 });
  T(s, "Illustrative only", M, 5.95, 3, 0.25, { fontSize: 11, color: G1 });
  // WHY questions
  const qx = 6.85;
  T(s, "WHY?", qx, 2.45, 3, 0.4, { fontSize: 14, bold: true, color: GR, charSpacing: 4 });
  const qs = ["Why does this particular level matter?", "What confirmation are you waiting for?", "What would invalidate your analysis?", "How much risk are you taking?"];
  qs.forEach((q, i) => {
    const y = 2.9 + i * 0.8;
    T(s, String(i + 1), qx, y, 0.45, 0.6, { fontSize: 28, bold: true, color: PK, valign: "middle" });
    T(s, q, qx + 0.55, y, W - M - qx - 0.55, 0.6, { fontSize: 20, color: OW, valign: "middle" });
    if (i < 3) line(s, qx + 0.55, y + 0.7, W - M, y + 0.7, { line: { color: G3 } });
  });
  statement(s, [{ text: "Following a signal is not the same as " }, { text: "understanding a trading decision.", options: { color: PK } }]);
  s.addNotes(NOTE_HEAD + "Mistake number two: you know where, but not why. Many traders can point to the level — but can you answer: Why does this particular level matter? What confirmation are you waiting for? What would invalidate your analysis? How much risk are you taking? Following a signal is not the same as understanding a trading decision.\n\n[PRODUCTION] Chart is illustrative; the 'WHERE' marker is a visual metaphor only.");
}

// 11 — Repetition vs deliberate practice
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 11;
  chrome(s, 11, "Belief Transformation");
  label(s, "MISTAKE #3", M, 1.0);
  T(s, "Trading Without Improving", M, 1.3, 11, 0.8, { fontSize: 42, bold: true, charSpacing: -1 });
  // Row 1: flat loop
  T(s, "REPETITION WITHOUT REVIEW", M, 2.45, 5, 0.25, { fontSize: 12, bold: true, color: G1, charSpacing: 3 });
  const r1 = ["Trade", "Win or lose", "Move on", "Repeat"];
  const x0 = M, y1 = 3.25, sp = 2.35;
  line(s, x0 + 0.2, y1, x0 + 0.2 + sp * 3, y1, { line: { color: G2, width: 1.25 } });
  r1.forEach((t, i) => {
    oval(s, x0 + 0.2 + i * sp, y1, 0.3, G3, { line: { color: G1, width: 1 } });
    T(s, t, x0 + 0.2 + i * sp - 1.0, y1 + 0.27, 2.0, 0.4, { fontSize: 19, color: GR, align: "center" });
  });
  // loop-back arc via polyline
  poly(s, [[1, 0.0], [1, 1], [0, 1], [0, 0.0]], x0 + 0.2, y1 + 0.75, sp * 3, 0.32, { line: { color: G2, width: 1, dashType: "dash" } });
  tri(s, x0 + 0.2, y1 + 0.66, 0.16, 0, G1);
  // Row 2: staircase
  T(s, "DELIBERATE PRACTICE", M, 4.55, 5, 0.25, { fontSize: 12, bold: true, color: PK, charSpacing: 3 });
  const r2 = ["Analyse", "Apply", "Record", "Review and improve"];
  const sx = M + 0.2, sy = 6.1, stepW = 2.35, stepH = 0.36;
  const pts = [];
  r2.forEach((t, i) => {
    const bx = sx + i * stepW, by = sy - i * stepH;
    line(s, bx, by, bx + stepW - 0.15, by, { line: { color: i === 3 ? PK : OW, width: 2.5 } });
    if (i < 3) line(s, bx + stepW - 0.15, by, bx + stepW, by - stepH, { line: { color: OW, width: 2.5 } });
    T(s, t, bx, by - 0.45, i === 3 ? 3.4 : stepW - 0.2, 0.4, { fontSize: 19, bold: true, color: i === 3 ? PK : OW });
  });
  tri(s, sx + 4 * stepW + 0.65, sy - 3 * stepH, 0.2, 90, PK);
  line(s, sx + 4 * stepW - 0.15, sy - 3 * stepH, sx + 4 * stepW + 0.6, sy - 3 * stepH, { line: { color: PK, width: 2.5 } });
  statement(s, [{ text: "Experience alone does not guarantee improvement." }], { y: 6.6, x: 9.0, w: 3.6, align: "right", fontSize: 18 });
  s.addNotes(NOTE_HEAD + "Mistake number three: trading without improving. Repetition without review looks like: trade, win or lose, move on, repeat. Deliberate practice is: analyse, apply, record, review and improve. Experience alone does not guarantee improvement.");
}

// 12 — Which mistake poll
{
  const s = pres.addSlide({ masterName: "MYSNR_CHARCOAL", sectionTitle: curSection }); n = 12;
  chrome(s, 12, "Belief Transformation");
  label(s, "YOUR TURN", M, 1.0);
  T(s, "Which Mistake Are You Making?", M, 1.3, 11, 0.8, { fontSize: 44, bold: true, charSpacing: -1 });
  const o = [["A", "Lack of clarity", "constantly changing strategies."], ["B", "Lack of structure", "decisions without clear rules."],
    ["C", "Lack of feedback", "repeating unreviewed mistakes."], ["D", "All three.", ""]];
  const cw = (W - 2 * M) / 4;
  o.forEach(([l, h, d], i) => {
    const x = M + i * cw;
    if (i > 0) line(s, x, 2.55, x, 5.7, { line: { color: G2 } });
    T(s, l, x + 0.25, 2.3, cw - 0.3, 1.7, { fontSize: 110, bold: true, color: i === 3 ? PK : G2, valign: "top" });
    T(s, h, x + 0.3, 3.95, cw - 0.5, 0.85, { fontSize: 22, bold: true, color: i === 3 ? PK : OW });
    if (d) T(s, "— " + d, x + 0.3, 4.85, cw - 0.55, 0.95, { fontSize: 19, color: GR });
  });
  chatPill(s, "Type your answer in the chat.", M, 6.3, 4.6);
  s.addNotes(NOTE_HEAD + "Which mistake are you making? A — lack of clarity, constantly changing strategies. B — lack of structure, decisions without clear rules. C — lack of feedback, repeating unreviewed mistakes. D — all three. Type your answer in the chat.");
}

// 13 — Manifesto (light)
{
  const s = pres.addSlide({ masterName: "MYSNR_LIGHT", sectionTitle: curSection }); n = 13;
  chrome(s, 13, "Belief Transformation", "light");
  T(s, "Perhaps You Don’t Need Another Strategy", M, 1.0, 11.5, 0.7, { fontSize: 36, bold: true, color: BK, charSpacing: -1 });
  const words = [["CLARITY", "Understand what matters."], ["STRUCTURE", "Follow a repeatable process."], ["DISCIPLINE", "Respect rules and risk limits."], ["FEEDBACK", "Review, correct and improve."]];
  words.forEach(([w, d], i) => {
    const y = 2.0 + i * 1.02;
    line(s, M, y, W - M, y, { line: { color: LG } });
    T(s, String(i + 1).padStart(2, "0"), M, y + 0.12, 0.6, 0.3, { fontSize: 12, bold: true, color: PK, charSpacing: 2 });
    T(s, w, M + 0.75, y + 0.02, 7, 1.0, { fontSize: 60, bold: true, color: BK, valign: "middle", charSpacing: -2 });
    T(s, d, 8.2, y + 0.02, W - M - 8.2, 1.0, { fontSize: 22, color: G4, valign: "middle", align: "right" });
  });
  line(s, M, 6.08, W - M, 6.08, { line: { color: LG } });
  T(s, [{ text: "Stop chasing the next strategy. ", options: { color: G1 } }, { text: "Start developing a skill.", options: { color: PK } }], M, 6.4, W - 2 * M, 0.55, { fontSize: 26, bold: true, valign: "middle" });
  s.addNotes(NOTE_HEAD + "Perhaps you don't need another strategy. What you need is clarity — understand what matters; structure — follow a repeatable process; discipline — respect rules and risk limits; and feedback — review, correct and improve. Stop chasing the next strategy. Start developing a skill.");
}

// ===== SECTION 4 =====
sec("The Mechanism");


// 14 — Framework signature
{
  const s = pres.addSlide({ masterName: "MYSNR_SPOT", sectionTitle: curSection }); n = 14;
  chrome(s, 14, "The Mechanism");
  label(s, "THE SIGNATURE FRAMEWORK", M, 1.0, { w: W - 2 * M, align: "center" });
  T(s, "Introducing the MYSNR Framework", M, 1.3, W - 2 * M, 0.75, { fontSize: 42, bold: true, align: "center", charSpacing: -1 });
  // three converging rings: wide context -> narrower area -> precise trigger
  const cy = 3.75, xs = [3.0, 6.67, 10.33], ds = [2.5, 1.95, 1.4];
  line(s, xs[0], cy, xs[2], cy, { line: { color: G2, width: 1 } });
  const words = ["DIRECTION", "KEY LEVELS", "CONFIRMATION"], qs = ["What is the market context?", "Where should I pay attention?", "Have the required conditions appeared?"];
  xs.forEach((x, i) => {
    oval(s, x, cy, ds[i], i === 2 ? PK : BK, { line: { color: i === 0 ? G4 : i === 1 ? OW : PK, width: i === 0 ? 1 : 2 } });
    if (i === 0) oval(s, x, cy, ds[i] - 0.35, null, { line: { color: G2, width: 0.75, dashType: "dash" } });
    if (i === 1) oval(s, x, cy, 0.35, null, { line: { color: PK, width: 1.5 } });
    T(s, String(i + 1).padStart(2, "0"), x - 1, cy - (i === 1 ? 0.62 : 0.2), 2, 0.4, { fontSize: 22, bold: true, color: i === 2 ? BK : (i === 0 ? GR : OW), align: "center", valign: "middle" });
    if (i < 2) tri(s, (xs[i] + ds[i] / 2 + xs[i + 1] - ds[i + 1] / 2) / 2, cy, 0.22, 90, PK);
    T(s, words[i], x - 1.7, 5.25, 3.4, 0.5, { fontSize: 26, bold: true, color: i === 2 ? PK : OW, align: "center", charSpacing: 2 });
    T(s, qs[i], x - 1.6, 5.75, 3.2, 0.7, { fontSize: 18, color: GR, align: "center" });
  });
  statement(s, [{ text: "We trade what we see, " }, { text: "not what we hope will happen.", options: { color: PK } }], { align: "center", y: 6.65 });
  s.addNotes(NOTE_HEAD + "Introducing the MYSNR framework, in three steps. Direction: what is the market context? Key levels: where should I pay attention? Confirmation: have the required conditions appeared? We trade what we see, not what we hope will happen.\n\n[DESIGN NOTE] The rings narrow from left to right to show focus moving from wide context to a specific condition. Reusable emblem: group and copy.");
}

// 15 — Traditional vs MYSNR
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 15;
  chrome(s, 15, "The Mechanism");
  T(s, "Traditional SNR vs. Malaysian SNR", M, 1.0, 11.5, 0.75, { fontSize: 40, bold: true, charSpacing: -1 });
  const pw = 5.65, ph = 2.95, py0 = 1.95;
  // left: illustrative many lines
  rect(s, M, py0, pw, ph, CH, { name: "Traditional SNR illustration" });
  const closes = [50, 53, 51, 55, 52, 50, 54, 57, 55, 52, 54, 56, 53, 51, 54, 57, 56, 53, 55, 58, 56];
  const c = candles(s, genCandles(closes, 3), M + 0.25, py0 + 0.25, pw - 0.5, ph - 0.5, { min: 47, max: 61, up: G1, dn: G2 });
  [50.5, 52, 54, 55.3, 57].forEach((v) => line(s, M + 0.1, c.py(v), M + pw - 0.1, c.py(v), { line: { color: GR, width: 0.75 } }));
  T(s, "Illustrative only", M + 0.2, py0 + ph - 0.33, 3, 0.25, { fontSize: 11, color: G1 });
  // right: insertion area
  placeholderArea(s, M + pw + 0.55, py0, pw, ph, "INSERT VERIFIED MYSNR EXAMPLE", "Annotated chart · confirmed rules only", { tsize: 16 });
  label(s, "TRADITIONAL SNR", M, 5.1, { color: GR });
  T(s, "Areas where price has reacted.", M, 5.42, pw, 0.6, { fontSize: 22, color: OW });
  label(s, "FIRA’S MYSNR APPROACH", M + pw + 0.55, 5.1);
  T(s, "Defined candle structures, key-level criteria, freshness, context and confirmation.", M + pw + 0.55, 5.42, pw, 1.05, { fontSize: 20, color: OW });
  statement(s, [{ text: "It’s about understanding " }, { text: "why the lines matter.", options: { color: PK } }], { y: 6.65 });
  s.addNotes(NOTE_HEAD + "Traditional SNR focuses on areas where price has reacted. Fira's MYSNR approach looks at defined candle structures, key-level criteria, freshness, context and confirmation. It's about understanding why the lines matter.\n\n[PRODUCTION] Right panel awaits a verified, annotated MYSNR chart example. Left panel is an illustrative drawing of generic reaction lines.");
}

// 16 — Framework reinforced (light, horizontal track)
{
  const s = pres.addSlide({ masterName: "MYSNR_LIGHT", sectionTitle: curSection }); n = 16;
  chrome(s, 16, "The Mechanism", "light");
  T(s, [{ text: "Direction. ", options: { color: BK } }, { text: "Key Levels. ", options: { color: BK } }, { text: "Confirmation.", options: { color: PK } }],
    M, 1.05, W - 2 * M, 1.0, { fontSize: 56, bold: true, charSpacing: -2 });
  const ty = 3.35, cw = (W - 2 * M) / 3;
  line(s, M, ty, W - M, ty, { line: { color: LG, width: 2 } });
  const words = ["DIRECTION", "KEY LEVELS", "CONFIRMATION"], qs = ["What is the market telling me?", "Where is the relevant area of interest?", "What conditions must appear before I act?"];
  words.forEach((w, i) => {
    const x = M + i * cw;
    line(s, x, ty, x + cw * (i === 2 ? 1 : 0.0001), ty, { line: { color: PK, width: 3 } });
    oval(s, x + 0.2, ty, 0.4, i === 2 ? PK : i === 1 ? BK : OW, { line: { color: i === 0 ? G1 : i === 1 ? BK : PK, width: 1.5 } });
    T(s, String(i + 1).padStart(2, "0"), x, 3.85, 3, 1.1, { fontSize: 72, bold: true, color: i === 2 ? PK : LG, charSpacing: -2 });
    T(s, w, x, 4.95, cw - 0.3, 0.5, { fontSize: 26, bold: true, color: BK, charSpacing: 2 });
    T(s, qs[i], x, 5.45, cw - 0.5, 0.8, { fontSize: 20, color: G4 });
  });
  T(s, "A clear process comes before execution.", M, 6.55, W - 2 * M, 0.5, { fontSize: 22, bold: true, color: BK });
  s.addNotes(NOTE_HEAD + "Direction. Key levels. Confirmation. Direction: what is the market telling me? Key levels: where is the relevant area of interest? Confirmation: what conditions must appear before I act? A clear process comes before execution.");
}

// ===== SECTION 5 =====
sec("Technical Masterclass");

// 17 — Market direction
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 17;
  chrome(s, 17, "Technical Masterclass");
  T(s, "Understanding Market Direction", M, 1.0, 11.5, 0.75, { fontSize: 40, bold: true, charSpacing: -1 });
  const cw = (W - 2 * M - 2 * 0.4) / 3, cy = 2.1, ch = 3.0;
  const shapes = {
    Bullish: [[0, .92], [.16, .66], [.27, .78], [.45, .44], [.56, .58], [.75, .22], [.86, .36], [1, .05]],
    Bearish: [[0, .08], [.16, .34], [.27, .22], [.45, .56], [.56, .42], [.75, .78], [.86, .64], [1, .95]],
    Sideways: [[0, .5], [.12, .22], [.27, .78], [.42, .24], [.57, .76], [.72, .23], [.86, .77], [1, .45]],
  };
  const subs = { Bullish: "Upward structure", Bearish: "Downward structure", Sideways: "Ranging structure" };
  Object.keys(shapes).forEach((k, i) => {
    const x = M + i * (cw + 0.4);
    rect(s, x, cy, cw, ch, CH, { name: k + " diagram" });
    const px = x + 0.35, py = cy + 0.35, pw = cw - 0.7, ph = ch - 0.7;
    if (k === "Sideways") {
      line(s, x + 0.2, py + 0.21 * ph, x + cw - 0.2, py + 0.21 * ph, { line: { color: G4, width: 0.75, dashType: "dash" } });
      line(s, x + 0.2, py + 0.79 * ph, x + cw - 0.2, py + 0.79 * ph, { line: { color: G4, width: 0.75, dashType: "dash" } });
    }
    poly(s, shapes[k], px, py, pw, ph, { line: { color: OW, width: 2.75 } });
    shapes[k].slice(1, -1).forEach((p) => oval(s, px + p[0] * pw, py + p[1] * ph, 0.13, PK));
    const end = shapes[k][shapes[k].length - 1];
    if (k !== "Sideways") tri(s, px + end[0] * pw, py + end[1] * ph, 0.22, k === "Bullish" ? 35 : 145, OW);
    T(s, k.toUpperCase(), x, cy + ch + 0.25, cw, 0.45, { fontSize: 26, bold: true, color: i === 0 ? OW : i === 1 ? OW : OW, charSpacing: 2 });
    T(s, subs[k], x, cy + ch + 0.72, cw, 0.4, { fontSize: 20, color: GR });
  });
  statement(s, [{ text: "Understand the context " }, { text: "before looking for an entry.", options: { color: PK } }]);
  s.addNotes(NOTE_HEAD + "Understanding market direction. Bullish: an upward structure. Bearish: a downward structure. Sideways: a ranging structure. Understand the context before looking for an entry.\n\n[PRODUCTION] Diagrams are conceptual price paths (pink dots mark swing points). No MYSNR-specific direction rules are implied — add only verified rules.");
}

// 18 — H1 key levels (chart-first)
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 18;
  chrome(s, 18, "Technical Masterclass");
  T(s, "Identifying Relevant H1 Key Levels", M, 1.0, 11.5, 0.75, { fontSize: 40, bold: true, charSpacing: -1 });
  const chx = 5.0, chw = W - M - chx;
  placeholderArea(s, chx, 1.95, chw, 4.4, "INSERT H1 CHART", "Historical example · confirmed rules", { tsize: 24 });
  T(s, "H1", chx + 0.25, 2.1, 1, 0.3, { fontSize: 12, bold: true, color: G1, charSpacing: 3 });
  const st = ["Identify the qualifying candlestick structure.", "Mark the relevant H1 key level.", "Evaluate freshness and qualification criteria.", "Remove levels that no longer meet the rules."];
  st.forEach((t, i) => {
    const y = 2.0 + i * 1.08;
    T(s, String(i + 1).padStart(2, "0"), M, y, 0.7, 0.4, { fontSize: 18, bold: true, color: PK });
    T(s, t, M + 0.65, y, 3.5, 0.95, { fontSize: 20, color: OW });
  });
  statement(s, [{ text: "Every level you mark " }, { text: "should have a reason.", options: { color: PK } }]);
  s.addNotes(NOTE_HEAD + "Identifying relevant H1 key levels: identify the qualifying candlestick structure, mark the relevant H1 key level, evaluate freshness and qualification criteria, and remove levels that no longer meet the rules. Every level you mark should have a reason.\n\n[PRODUCTION] Insert a verified historical H1 chart (approx. 64% of slide width reserved). Do not illustrate candle qualification or freshness criteria until confirmed.");
}

// 19 — Valid vs invalid
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 19;
  chrome(s, 19, "Technical Masterclass");
  T(s, "Valid vs. Invalid Levels", M, 1.0, 11.5, 0.75, { fontSize: 40, bold: true, charSpacing: -1 });
  const pw = 5.65, py0 = 1.95, ph = 2.75;
  placeholderArea(s, M, py0, pw, ph, "INSERT QUALIFYING EXAMPLE", "Verified example only", { tsize: 16, lineColor: PK });
  placeholderArea(s, M + pw + 0.55, py0, pw, ph, "INSERT NON-QUALIFYING EXAMPLE", "Verified example only", { tsize: 16, tcolor: GR });
  // marks
  oval(s, M + 0.2, 5.12, 0.36, PK);
  T(s, "✓", M + 0.02, 4.94, 0.36, 0.36, { fontSize: 16, bold: true, color: BK, align: "center", valign: "middle" });
  T(s, "QUALIFIES", M + 0.55, 4.95, 4, 0.35, { fontSize: 20, bold: true, color: PK, charSpacing: 2, valign: "middle" });
  T(s, "Correct candle criteria, boundaries, freshness and context.", M, 5.42, pw, 0.7, { fontSize: 20, color: OW });
  const rx = M + pw + 0.55;
  oval(s, rx + 0.2, 5.12, 0.36, G2);
  T(s, "✕", rx + 0.02, 4.94, 0.36, 0.36, { fontSize: 14, bold: true, color: OW, align: "center", valign: "middle" });
  T(s, "DOES NOT QUALIFY", rx + 0.55, 4.95, 4, 0.35, { fontSize: 20, bold: true, color: GR, charSpacing: 2, valign: "middle" });
  T(s, "Missing structure, incorrect boundaries or failure to meet stated rules.", rx, 5.42, pw, 0.7, { fontSize: 20, color: OW });
  statement(s, [{ text: "A valid setup ", options: { color: OW } }, { text: "can still lose.", options: { color: PK } }], { fontSize: 26 });
  s.addNotes(NOTE_HEAD + "Valid versus invalid levels. A level qualifies when it has the correct candle criteria, boundaries, freshness and context. It does not qualify when there is missing structure, incorrect boundaries or failure to meet stated rules. And remember — a valid setup can still lose.\n\n[PRODUCTION] Both panels await verified qualifying / non-qualifying chart examples.");
}

// 20 — Breakout. Pullback. Entry. (65/35)
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 20;
  chrome(s, 20, "Technical Masterclass");
  T(s, "Breakout. Pullback. Entry.", M, 1.0, 11.5, 0.75, { fontSize: 40, bold: true, charSpacing: -1 });
  const cx = M, cyy = 1.95, cw = 7.5, chh = 4.45;
  rect(s, cx, cyy, cw, chh, CH, { name: "Chart illustration — Breakout Pullback Entry" });
  // Data: range under level 60, breakout, pullback to level, entry
  const data = [
    [52, 54.5, 51.2, 54], [54, 57.5, 53.4, 57], [57, 59.4, 55.6, 56], [56, 56.8, 53.2, 54], [54, 55.6, 52.6, 55.2],
    [55.2, 58.6, 54.6, 58.2], [58.2, 59.6, 56.8, 57.2], [57.2, 57.8, 54.8, 55.4], [55.4, 57.4, 55, 57], [57, 59.5, 56.4, 58.6],
    [58.6, 66.2, 58.2, 65.6], // breakout (idx 10)
    [65.6, 68.4, 64.8, 67.6], [67.6, 68.8, 65.4, 66], [66, 66.6, 62.4, 63], [63, 63.6, 60.3, 61], // pullback low near 60 (idx 14)
    [61, 66.4, 60.6, 65.8], // entry candle (idx 15)
  ];
  const colors = data.map((d, i) => (i === 10 ? PK : i === 15 ? PK : null));
  const px0 = cx + 0.35, pw0 = cw - 2.05, py0 = cyy + 0.55, ph0 = chh - 1.15;
  const c = candles(s, data, px0, py0, pw0, ph0, { min: 49, max: 71, colors });
  const lvl = c.py(60);
  line(s, cx + 0.15, lvl, cx + cw - 0.15, lvl, { line: { color: BP, width: 1.5, dashType: "dash" } });
  T(s, "KEY LEVEL", cx + cw - 1.4, lvl + 0.07, 1.25, 0.22, { fontSize: 11, bold: true, color: BP, align: "right", charSpacing: 2 });
  // annotations
  const ann = (i, yv, text, num, above, left) => {
    const x = c.px(i), y = c.py(yv);
    const ly = above ? y - 0.75 : y + 0.75;
    line(s, x, above ? y - 0.08 : y + 0.08, x, above ? ly + 0.32 : ly - 0.02, { line: { color: OW, width: 0.75 } });
    oval(s, x, above ? ly + 0.15 : ly + 0.15, 0.34, PK);
    T(s, num, x - 0.17, (above ? ly + 0.15 : ly + 0.15) - 0.17, 0.34, 0.34, { fontSize: 13, bold: true, color: BK, align: "center", valign: "middle" });
    T(s, text, left ? x - 1.85 : x + 0.24, ly + 0.15 - 0.15, 1.6, 0.3, { fontSize: 18, bold: true, color: OW, valign: "middle", align: left ? "right" : "left" });
  };
  ann(10, 66.2, "BREAKOUT", "1", true, true);
  ann(14, 60.3, "PULLBACK", "2", false);
  ann(15, 66.4, "ENTRY", "3", true);
  T(s, "Illustrative price sequence · not a live signal.", cx + 0.25, cyy + chh - 0.4, 6, 0.28, { fontSize: 13, color: GR });
  // stages 35%
  const sx = cx + cw + 0.45, sw = W - M - sx;
  const st = [["BREAKOUT", "Check the defined breakout condition."], ["PULLBACK", "Evaluate whether the movement meets your rules."], ["ENTRY", "Consider execution only when conditions and risk plan are satisfied."]];
  st.forEach(([h, d], i) => {
    const y = 1.95 + i * 1.45;
    if (i > 0) line(s, sx, y - 0.15, sx + sw, y - 0.15, { line: { color: G3 } });
    T(s, String(i + 1), sx, y, 0.4, 0.4, { fontSize: 22, bold: true, color: PK });
    T(s, h, sx + 0.45, y, sw - 0.45, 0.4, { fontSize: 22, bold: true, color: OW, charSpacing: 2 });
    T(s, d, sx + 0.45, y + 0.45, sw - 0.45, 0.85, { fontSize: 18, color: LG });
  });
  statement(s, [{ text: "The sequence matters. " }, { text: "Don’t skip the process.", options: { color: PK } }]);
  s.addNotes(NOTE_HEAD + "Breakout. Pullback. Entry. First, check the defined breakout condition. Second, evaluate whether the pullback movement meets your rules. Third, consider execution only when conditions and risk plan are satisfied. The sequence matters — don't skip the process. This is an illustrative price sequence, not a live signal.\n\n[CONTENT] Entry wording confirmed by the user: 'Consider execution only when conditions and risk plan are satisfied.'");
}

// 21 — NO BO. NO ENTRY.
{
  const s = pres.addSlide({ masterName: "MYSNR_GLOW_LEFT", sectionTitle: curSection }); n = 21;
  chrome(s, 21, "Technical Masterclass");
  T(s, "NO BO.", M - 0.1, 0.8, 12.2, 2.1, { fontSize: 140, bold: true, color: OW, charSpacing: -4, valign: "bottom" });
  T(s, "NO ENTRY.", M - 0.1, 2.75, 12.2, 2.1, { fontSize: 140, bold: true, color: PK, charSpacing: -4, valign: "top" });
  const pts = ["Don’t enter simply because price reaches a level.", "Don’t chase the market out of FOMO.", "Define invalidation and risk before considering execution."];
  const pw = (W - 2 * M - 2 * 0.4) / 3;
  pts.forEach((t, i) => {
    const x = M + i * (pw + 0.4);
    line(s, x, 5.1, x + pw, 5.1, { line: { color: G2 } });
    T(s, t, x, 5.25, pw, 0.9, { fontSize: 19, color: OW });
  });
  statement(s, [{ text: "Waiting is also a trading decision." }], { y: 6.55, fontSize: 24 });
  s.addNotes(NOTE_HEAD + "No BO. No entry. Don't enter simply because price reaches a level. Don't chase the market out of FOMO. Define invalidation and risk before considering execution. Waiting is also a trading decision.\n\n[NOTE] 'BO' = breakout (as used on slide 20). The giant 'NO BO. / NO ENTRY.' is the slide headline.");
}

// 22 — Let's open the charts
{
  const s = pres.addSlide({ masterName: "MYSNR_SPOT", sectionTitle: curSection }); n = 22;
  chrome(s, 22, "Technical Masterclass");
  T(s, "Let’s Open the Charts", M, 1.15, W - 2 * M, 1.2, { fontSize: 72, bold: true, align: "center", charSpacing: -2 });
  const cw = (W - 2 * M - 2 * 0.5) / 3, y0 = 2.85;
  const sc = [["01", "Rule-compliant setup that succeeds.", "up"], ["02", "Rule-compliant setup that loses.", "down"], ["03", "Incomplete setup: no trade.", "flat"]];
  sc.forEach(([num, t, kind], i) => {
    const x = M + i * (cw + 0.5);
    rect(s, x, y0, cw, 1.55, CH, { name: "Scenario " + num + " mini chart" });
    const lvlY = y0 + 0.95;
    line(s, x + 0.25, lvlY, x + cw - 0.25, lvlY, { line: { color: G4, width: 1, dashType: "dash" } });
    const p = kind === "up" ? [[0, .75], [.3, .55], [.45, .65], [.6, .62], [1, .1]] : kind === "down" ? [[0, .75], [.3, .55], [.45, .65], [.6, .62], [1, .95]] : [[0, .75], [.3, .55], [.45, .66], [.6, .58], [.75, .6]];
    poly(s, p, x + 0.3, y0 + 0.2, cw - 0.6, 1.15, { line: { color: kind === "up" ? PK : kind === "down" ? GR : OW, width: 2.25, dashType: kind === "flat" ? "dash" : "solid" } });
    T(s, num, x, y0 + 1.8, 1, 0.5, { fontSize: 30, bold: true, color: PK });
    T(s, t, x, y0 + 2.35, cw - 0.1, 0.8, { fontSize: 22, bold: true, color: OW });
  });
  // framework chain
  const chain = ["Direction", "Key levels", "Confirmation", "Invalidation", "Risk"];
  const totalW = W - 2 * M, segW = totalW / 5, yC = 6.5;
  chain.forEach((t, i) => {
    const x = M + i * segW;
    T(s, t, x, yC, segW - 0.35, 0.45, { fontSize: 19, bold: true, color: i === 4 ? PK : OW, align: "center", valign: "middle" });
    if (i < 4) T(s, "→", x + segW - 0.45, yC, 0.4, 0.45, { fontSize: 19, color: PK, align: "center", valign: "middle" });
  });
  line(s, M, 6.3, W - M, 6.3, { line: { color: G3 } });
  s.addNotes(NOTE_HEAD + "Let's open the charts. We'll look at three scenarios: a rule-compliant setup that succeeds, a rule-compliant setup that loses, and an incomplete setup where there is no trade. For each we'll walk through direction, key levels, confirmation, invalidation and risk.\n\n[PRODUCTION] Switch to TradingView after this slide. Mini charts are schematic icons only.");
}

// ===== SECTION 6 =====
sec("Trading Psychology");

// 23 — Emotions
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 23;
  chrome(s, 23, "Trading Psychology");
  T(s, "Your Emotions Cannot Be Your Entry Signal", M, 1.0, 11.8, 0.75, { fontSize: 38, bold: true, charSpacing: -1 });
  const rows = [["FOMO", "Chasing", "Wait for conditions."], ["FEAR", "Impulsive decisions", "Refer to the plan."], ["GREED", "Excessive risk", "Respect limits."], ["REVENGE", "Recovering losses", "Stop and review."], ["OVERCONFIDENCE", "Ignoring rules", "Maintain discipline."]];
  T(s, "EMOTION", M, 1.95, 3, 0.25, { fontSize: 11, bold: true, color: G1, charSpacing: 3 });
  T(s, "BEHAVIOUR", 6.15, 1.95, 3, 0.25, { fontSize: 11, bold: true, color: G1, charSpacing: 3 });
  T(s, "RESPONSE", 9.4, 1.95, 3, 0.25, { fontSize: 11, bold: true, color: PK, charSpacing: 3 });
  rows.forEach(([e, b, r], i) => {
    const y = 2.3 + i * 0.8;
    line(s, M, y, W - M, y, { line: { color: G3 } });
    T(s, e, M, y + 0.05, 5.3, 0.7, { fontSize: 36, bold: true, color: OW, valign: "middle", charSpacing: -1 });
    T(s, b, 6.15, y + 0.05, 2.7, 0.7, { fontSize: 20, color: GR, valign: "middle" });
    T(s, "→", 8.8, y + 0.05, 0.5, 0.7, { fontSize: 22, color: PK, valign: "middle" });
    T(s, r, 9.4, y + 0.05, W - M - 9.4, 0.7, { fontSize: 20, bold: true, color: OW, valign: "middle" });
  });
  line(s, M, 6.3, W - M, 6.3, { line: { color: G3 } });
  statement(s, [{ text: "Emotions do not determine " }, { text: "whether a setup is valid.", options: { color: PK } }]);
  s.addNotes(NOTE_HEAD + "Your emotions cannot be your entry signal. FOMO leads to chasing — wait for conditions. Fear leads to impulsive decisions — refer to the plan. Greed leads to excessive risk — respect limits. Revenge means trying to recover losses — stop and review. Overconfidence means ignoring rules — maintain discipline. Emotions do not determine whether a setup is valid.");
}

// 24 — Probabilities
{
  const s = pres.addSlide({ masterName: "MYSNR_GLOW_BOTTOM", sectionTitle: curSection }); n = 24;
  chrome(s, 24, "Trading Psychology");
  T(s, "Think in Probabilities, Not Certainties", M, 1.0, W - 2 * M, 0.6, { fontSize: 30, bold: true, color: GR, align: "center" });
  T(s, "A GOOD DECISION CAN LOSE.", M - 0.2, 1.85, W - 2 * M + 0.4, 1.0, { fontSize: 50, bold: true, color: OW, align: "center", valign: "middle", charSpacing: -2 });
  T(s, "A BAD DECISION CAN WIN.", M - 0.2, 2.85, W - 2 * M + 0.4, 1.0, { fontSize: 50, bold: true, color: PK, align: "center", valign: "middle", charSpacing: -2 });
  const cw = 5.3, lx = W / 2 - cw - 0.35, rx = W / 2 + 0.35;
  line(s, W / 2, 4.45, W / 2, 6.4, { line: { color: G2 } });
  T(s, "PROCESS-DRIVEN", lx, 4.45, cw, 0.35, { fontSize: 16, bold: true, color: PK, charSpacing: 3, align: "right" });
  T(s, "Did I follow my rules?\nManage risk?\nWhat can I improve?", lx, 4.9, cw, 1.5, { fontSize: 22, color: OW, align: "right", lineSpacingMultiple: 1.1 });
  T(s, "OUTCOME-DRIVEN", rx, 4.45, cw, 0.35, { fontSize: 16, bold: true, color: G1, charSpacing: 3 });
  T(s, "Did I make money?\nHow do I recover losses?\nWhat’s the next signal?", rx, 4.9, cw, 1.5, { fontSize: 22, color: G1, lineSpacingMultiple: 1.1 });
  s.addNotes(NOTE_HEAD + "Think in probabilities, not certainties. A process-driven trader asks: did I follow my rules? Did I manage risk? What can I improve? An outcome-driven trader asks: did I make money? How do I recover losses? What's the next signal? A good decision can lose. A bad decision can win.");
}

// ===== SECTION 7 =====
sec("Audience Transformation");

// 25 — Your turn
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 25;
  chrome(s, 25, "Audience Transformation");
  T(s, "Now It’s Your Turn", M, 1.0, 7, 0.75, { fontSize: 40, bold: true, charSpacing: -1 });
  const chw = 7.9;
  placeholderArea(s, M, 1.95, chw, 4.45, "INSERT PRACTICE CHART", "Historical example · confirmed rules · do not show answer", { tsize: 24 });
  const rx = M + chw + 0.45, rw = W - M - rx;
  T(s, "2:00", rx, 1.45, rw, 1.25, { fontSize: 96, bold: true, color: PK, charSpacing: -3 });
  T(s, "TWO MINUTES", rx, 2.85, rw, 0.3, { fontSize: 13, bold: true, color: GR, charSpacing: 4 });
  const qs = ["What is the market context?", "Where is the relevant key level? Why does it qualify?", "What confirmation are you waiting for?", "What would invalidate your analysis?"];
  let y = 3.45;
  qs.forEach((q, i) => {
    const hgt = i === 1 ? 0.8 : 0.5;
    T(s, String(i + 1), rx, y, 0.3, 0.4, { fontSize: 17, bold: true, color: PK });
    T(s, q, rx + 0.35, y, rw - 0.35, hgt, { fontSize: 17, color: OW });
    y += hgt + 0.18;
  });
  statement(s, [{ text: "Two minutes. ", options: { color: PK } }, { text: "Share your reasoning in the chat." }]);
  s.addNotes(NOTE_HEAD + "Now it's your turn. You have two minutes. Look at the chart and answer: What is the market context? Where is the relevant key level, and why does it qualify? What confirmation are you waiting for? What would invalidate your analysis? Share your reasoning in the chat.\n\n[PRODUCTION] Insert verified historical practice chart. Do not reveal the answer on this slide. Start a 2-minute timer.");
}

// 26 — Compare analysis
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 26;
  chrome(s, 26, "Audience Transformation");
  T(s, "Compare Your Analysis With Mine", M, 1.0, 11, 0.75, { fontSize: 40, bold: true, charSpacing: -1 });
  const chw = 7.6;
  placeholderArea(s, M, 1.95, chw, 4.45, "INSERT ANNOTATED ANSWER CHART", "Move numbered markers onto the chart", { tsize: 20 });
  // draggable markers
  [[1.3, 2.4], [3.2, 2.4], [5.1, 2.4], [7.0, 2.4]].forEach(([x, yy], i) => {
    oval(s, x + 0.2, yy + 0.2, 0.4, PK, { name: "Marker " + (i + 1) });
    T(s, String(i + 1), x, yy, 0.4, 0.4, { fontSize: 15, bold: true, color: BK, align: "center", valign: "middle" });
  });
  const rx = M + chw + 0.5, rw = W - M - rx;
  const items = [["DIRECTION", "What did you see?"], ["KEY LEVEL", "Why does it qualify?"], ["CONFIRMATION", "Is it present or missing?"], ["INVALIDATION", "What would cancel the idea?"]];
  items.forEach(([h, q], i) => {
    const y = 2.0 + i * 1.1;
    if (i > 0) line(s, rx, y - 0.12, rx + rw, y - 0.12, { line: { color: G3 } });
    oval(s, rx + 0.2, y + 0.22, 0.4, null, { line: { color: PK, width: 1.5 } });
    T(s, String(i + 1), rx, y + 0.02, 0.4, 0.4, { fontSize: 15, bold: true, color: PK, align: "center", valign: "middle" });
    T(s, h, rx + 0.6, y, rw - 0.6, 0.42, { fontSize: 20, bold: true, color: OW, charSpacing: 2, valign: "middle" });
    T(s, q, rx + 0.6, y + 0.44, rw - 0.6, 0.4, { fontSize: 18, color: GR });
  });
  statement(s, [{ text: "The objective is " }, { text: "better reasoning", options: { color: PK } }, { text: ", not perfect predictions." }]);
  s.addNotes(NOTE_HEAD + "Let's compare your analysis with mine. Direction — what did you see? Key level — why does it qualify? Confirmation — is it present or missing? Invalidation — what would cancel the idea? The objective is better reasoning, not perfect predictions.\n\n[PRODUCTION] Insert annotated answer chart and move markers 1–4 onto the matching chart locations.");
}

// 27 — Before / After (light)
{
  const s = pres.addSlide({ masterName: "MYSNR_LIGHT", sectionTitle: curSection }); n = 27;
  rect(s, W / 2, 0, W / 2, H, BK, { name: "After panel" });
  oval(s, M + 0.05, 0.5, 0.09, PK);
  T(s, [{ text: "MYSNR", options: { bold: true, color: BK } }, { text: "   /   AUDIENCE TRANSFORMATION", options: { color: G1 } }], M + 0.2, 0.41, 5.5, 0.2, { fontSize: 10, charSpacing: 2.5 });
  T(s, [{ text: "27", options: { bold: true, color: OW } }, { text: "  /  32", options: { color: G1 } }], W - M - 2, 0.41, 2, 0.2, { fontSize: 10, align: "right", charSpacing: 2.5 });
  T(s, "Look at What You’ve Learned Today", M, 1.0, 5.4, 1.4, { fontSize: 36, bold: true, color: BK, charSpacing: -1 });
  T(s, "BEFORE", M, 2.75, 5, 0.9, { fontSize: 64, bold: true, color: LG, charSpacing: -2 });
  ["Following signals", "Unclear levels", "Uncertain confirmation", "Difficult review"].forEach((t, i) => T(s, t, M, 3.8 + i * 0.55, 5.2, 0.45, { fontSize: 22, color: G1 }));
  const rx = W / 2 + 0.7;
  T(s, "AFTER", rx, 2.75, 5, 0.9, { fontSize: 64, bold: true, color: PK, charSpacing: -2 });
  ["Explain the framework", "Identify a candidate level", "Recognise required conditions", "Know what to practise"].forEach((t, i) => T(s, t, rx, 3.8 + i * 0.55, 5.6, 0.45, { fontSize: 22, bold: true, color: OW }));
  oval(s, W / 2, 4.6, 0.8, PK);
  T(s, "→", W / 2 - 0.4, 4.2, 0.8, 0.8, { fontSize: 30, bold: true, color: BK, align: "center", valign: "middle" });
  T(s, "You have a clearer starting point.", rx, 6.45, 5.8, 0.5, { fontSize: 24, bold: true, color: OW });
  s.addNotes(NOTE_HEAD + "Look at what you've learned today. Before: following signals, unclear levels, uncertain confirmation, difficult review. After: you can explain the framework, identify a candidate level, recognise required conditions and know what to practise. You have a clearer starting point.\n\n[CONTENT NOTE] Original semicolon-separated lists split into lines; wording unchanged.");
}

// ===== SECTION 8 =====
sec("Community & Next Steps");

// 28 — Development cycle
{
  const s = pres.addSlide({ masterName: "MYSNR_GLOW_LEFT", sectionTitle: curSection }); n = 28;
  chrome(s, 28, "Community & Next Steps");
  T(s, "Knowing Is Not the Same as Executing", M, 1.3, 4.1, 2.5, { fontSize: 44, bold: true, charSpacing: -1 });
  T(s, [{ text: "You don’t have to go through that learning process " }, { text: "alone.", options: { color: PK } }], M, 5.2, 4.4, 1.2, { fontSize: 24, bold: true, color: OW });
  const cx = 8.55, cy = 4.05, r = 1.7;
  oval(s, cx, cy, r * 2, null, { line: { color: PK, width: 2.5 } });
  const nodes = [["LEARN", "Understand the concept."], ["APPLY", "Practise on charts or demo."], ["REVIEW", "Record decisions and get feedback."], ["REFINE", "Correct mistakes and repeat."]];
  nodes.forEach(([w, d], i) => {
    const th = (i * 90) * Math.PI / 180;
    const nx = cx + r * Math.sin(th), ny = cy - r * Math.cos(th);
    oval(s, nx, ny, 0.3, OW, { line: { color: BK, width: 3 } });
    const mid = ((i * 90 + 45) * Math.PI) / 180;
    tri(s, cx + r * Math.sin(mid), cy - r * Math.cos(mid), 0.24, i * 90 + 45 + 90, PK);
    let lx, ly, al, lw = 2.6;
    if (i === 0) { lx = nx - lw / 2; ly = ny - 1.1; al = "center"; }
    else if (i === 1) { lx = nx + 0.35; ly = ny - 0.42; al = "left"; lw = 1.95; }
    else if (i === 2) { lx = nx - lw / 2; ly = ny + 0.25; al = "center"; }
    else { lx = nx - 2.3; ly = ny - 0.42; al = "right"; lw = 1.95; }
    T(s, w, lx, ly, lw, 0.4, { fontSize: 22, bold: true, color: OW, align: al, charSpacing: 2 });
    T(s, d, lx, ly + 0.4, lw, 0.6, { fontSize: 16, color: GR, align: al });
  });
  T(s, "↻", cx - 0.7, cy - 0.7, 1.4, 1.4, { fontSize: 64, color: PK, align: "center", valign: "middle" });
  s.addNotes(NOTE_HEAD + "Knowing is not the same as executing. Development is a cycle: learn — understand the concept; apply — practise on charts or demo; review — record decisions and get feedback; refine — correct mistakes and repeat. You don't have to go through that learning process alone.");
}

// 29 — Community showcase
{
  const s = pres.addSlide({ masterName: "MYSNR_SPOT", sectionTitle: curSection }); n = 29;
  chrome(s, 29, "Community & Next Steps");
  // phone mockup
  const phx = 1.35, phy = 1.15, phw = 2.95, phh = 5.95;
  rect(s, phx, phy, phw, phh, BK, { round: 0.18, line: { color: G4, width: 1.5 }, name: "Phone mockup" });
  rect(s, phx + 0.14, phy + 0.14, phw - 0.28, phh - 0.28, CH, { round: 0.12, name: "INSERT AREA — community screenshot" });
  rect(s, phx + phw / 2 - 0.45, phy + 0.25, 0.9, 0.16, BK, { round: 0.5 });
  T(s, "INSERT\nCOMMUNITY\nSCREENSHOT", phx, phy + 2.3, phw, 1.1, { fontSize: 15, bold: true, color: BP, align: "center", charSpacing: 2 });
  T(s, "Authentic screenshot only", phx, phy + 3.45, phw, 0.3, { fontSize: 11, color: G1, align: "center" });
  const tx = 5.1, tw = W - M - tx;
  T(s, "Introducing Our Private Trading Community", tx, 1.0, tw, 1.3, { fontSize: 38, bold: true, charSpacing: -1 });
  const b = [["Live trading sessions", "Observe the analysis as the market develops."], ["Market analysis", "Understand the reasoning."], ["Malaysian SNR education", "Develop your understanding."], ["Private community", "Learn alongside other traders."], ["Guidance and feedback", "Where available."]];
  b.forEach(([h, d], i) => {
    const y = 2.45 + i * 0.75;
    oval(s, tx + 0.07, y + 0.18, 0.12, PK);
    T(s, h, tx + 0.35, y, tw - 0.35, 0.36, { fontSize: 20, bold: true, color: OW, valign: "middle" });
    T(s, d, tx + 0.35, y + 0.36, tw - 0.35, 0.32, { fontSize: 17, color: GR, valign: "middle" });
  });
  T(s, [{ text: "Learn together. ", options: { color: OW } }, { text: "Practise together. ", options: { color: OW } }, { text: "Develop together.", options: { color: PK } }], tx, 6.45, tw, 0.5, { fontSize: 20, bold: true });
  s.addNotes(NOTE_HEAD + "Introducing our private trading community: live trading sessions where you observe the analysis as the market develops; market analysis to understand the reasoning; Malaysian SNR education to develop your understanding; a private community to learn alongside other traders; and guidance and feedback where available. Learn together. Practise together. Develop together.\n\n[PRODUCTION] Insert an authentic community screenshot inside the phone frame. No member counts, testimonials or chat content were added.");
}

// 30 — Live sessions
{
  const s = pres.addSlide({ masterName: "MYSNR_DARK", sectionTitle: curSection }); n = 30;
  chrome(s, 30, "Community & Next Steps");
  T(s, "What Happens Inside Our Live Trading Sessions?", M, 1.0, 6.2, 1.6, { fontSize: 38, bold: true, charSpacing: -1 });
  const fx = 7.35, fy = 1.0, fw = W - M - fx, fh = fw * 9 / 16;
  placeholderArea(s, fx, fy, fw, fh, "INSERT LIVE SESSION VISUAL", "Authentic session capture", { tsize: 15, grid: false });
  rect(s, fx + 0.2, fy + 0.2, 0.8, 0.3, PK, { round: 0.5 });
  T(s, "LIVE", fx + 0.2, fy + 0.2, 0.8, 0.3, { fontSize: 11, bold: true, color: BK, align: "center", valign: "middle", charSpacing: 2 });
  // timeline of 5
  const steps = [["Observe", " how I establish market direction."], ["Understand", " why I select certain key levels."], ["See", " what confirmation I am waiting for."], ["Understand", " why I may choose not to enter."], ["Observe", " how risk and decisions are reviewed."]];
  const ty = 4.6, sw = (W - 2 * M) / 5;
  line(s, M, ty, W - M, ty, { line: { color: G2, width: 1.25 } });
  steps.forEach(([v, rest], i) => {
    const x = M + i * sw;
    oval(s, x + 0.08, ty, 0.18, i === 3 ? PK : OW);
    T(s, String(i + 1).padStart(2, "0"), x, ty - 0.45, 1, 0.3, { fontSize: 12, bold: true, color: G1, charSpacing: 2 });
    T(s, [{ text: v, options: { bold: true, color: i === 3 ? PK : OW } }, { text: rest, options: { color: LG } }], x, ty + 0.3, sw - 0.3, 1.25, { fontSize: 19 });
  });
  statement(s, [{ text: "From seeing the signal to " }, { text: "understanding the process.", options: { color: PK } }]);
  s.addNotes(NOTE_HEAD + "What happens inside our live trading sessions? You observe how I establish market direction, understand why I select certain key levels, see what confirmation I am waiting for, understand why I may choose not to enter, and observe how risk and decisions are reviewed. From seeing the signal to understanding the process.\n\n[PRODUCTION] Insert an authentic live-session visual.");
}

// 31 — Access, requirements & risks (light)
{
  const s = pres.addSlide({ masterName: "MYSNR_LIGHT", sectionTitle: curSection }); n = 31;
  chrome(s, 31, "Community & Next Steps", "light");
  T(s, "Community Access, Account Requirements & Risks", M, 1.0, 11.85, 0.75, { fontSize: 30, bold: true, color: BK, charSpacing: -1 });
  const rows = ["Broker / account type", "Deposit / fees / eligibility", "Access conditions / duration / demo policy", "Broker relationship / referral compensation"];
  rows.forEach((r, i) => {
    const y = 2.05 + i * 0.85;
    line(s, M, y, W - M, y, { line: { color: LG } });
    T(s, r, M, y + 0.1, 6.4, 0.65, { fontSize: 22, bold: true, color: BK, valign: "middle" });
    rect(s, 7.6, y + 0.15, W - M - 7.6, 0.55, "FFFFFF", { round: 0.08, line: { color: PK, width: 1, dashType: "dash" }, name: "Editable field — " + r });
    T(s, "[confirm]", 7.85, y + 0.15, 4, 0.55, { fontSize: 20, color: PK, valign: "middle" });
  });
  line(s, M, 5.45, W - M, 5.45, { line: { color: LG } });
  oval(s, M + 0.3, 6.2, 0.6, BK);
  T(s, "!", M, 5.9, 0.6, 0.6, { fontSize: 26, bold: true, color: PK, align: "center", valign: "middle" });
  T(s, "RISK DISCLOSURE", M + 0.85, 5.72, 5, 0.3, { fontSize: 12, bold: true, color: G1, charSpacing: 3 });
  T(s, "Trading involves financial risk and may result in losses. Membership does not guarantee profitability.", M + 0.85, 6.02, W - 2 * M - 0.85, 0.8, { fontSize: 22, bold: true, color: BK });
  s.addNotes(NOTE_HEAD + "Before joining, here are the access terms and risks. [Read each confirmed field.] Trading involves financial risk and may result in losses. Membership does not guarantee profitability.\n\n[PRODUCTION — DO NOT PRESENT UNTIL CONFIRMED] All four fields still read [confirm]: broker/account type; deposit/fees/eligibility; access conditions/duration/demo policy; broker relationship/referral compensation.");
}

// 32 — Closing
{
  const s = pres.addSlide({ masterName: "MYSNR_HERO", sectionTitle: curSection }); n = 32;
  rect(s, M, 0.55, 2.1, 0.62, null, { line: { color: G2, dashType: "dash" }, name: "OFFICIAL LOGO — insert supplied file" });
  T(s, "OFFICIAL LOGO", M, 0.55, 2.1, 0.62, { fontSize: 10, color: G1, align: "center", valign: "middle", charSpacing: 3 });
  T(s, [{ text: "32", options: { bold: true, color: OW } }, { text: "  /  32", options: { color: G1 } }], W - M - 2, 0.75, 2, 0.25, { fontSize: 10, align: "right", charSpacing: 2.5 });
  T(s, "Continue Your Malaysian SNR Journey With Us", M, 1.6, 8.3, 0.5, { fontSize: 24, bold: true, color: GR });
  T(s, "STOP JUST\nFOLLOWING SIGNALS.", M - 0.04, 2.25, 8.6, 1.6, { fontSize: 48, bold: true, color: OW, charSpacing: -2, lineSpacingMultiple: 0.92 });
  T(s, "START UNDERSTANDING\nTHE MARKET.", M - 0.04, 3.95, 8.6, 1.6, { fontSize: 48, bold: true, color: PK, charSpacing: -2, lineSpacingMultiple: 0.92 });
  // onboarding rows
  const oy = 6.25, ow = 1.95;
  for (let i = 0; i < 4; i++) {
    const x = M + i * (ow + 0.12);
    line(s, x, oy, x + ow, oy, { line: { color: G2 } });
    T(s, String(i + 1).padStart(2, "0"), x, oy + 0.1, 0.5, 0.3, { fontSize: 12, bold: true, color: PK, charSpacing: 2 });
    T(s, "[confirm step]", x, oy + 0.4, ow, 0.35, { fontSize: 14, color: G1 });
  }
  // QR block
  const qx = 9.55, qy = 2.05, qs = 3.0;
  rect(s, qx, qy, qs, qs, OW, { round: 0.06, name: "QR CODE — insert verified official QR" });
  rect(s, qx + 0.2, qy + 0.2, qs - 0.4, qs - 0.4, null, { line: { color: G1, width: 1, dashType: "dash" } });
  T(s, "INSERT\nOFFICIAL\nQR CODE", qx, qy + 0.85, qs, 1.3, { fontSize: 18, bold: true, color: BK, align: "center", valign: "middle", charSpacing: 2 });
  T(s, "Verified link + onboarding contact", qx - 0.45, qy + qs + 0.2, qs + 0.9, 0.35, { fontSize: 14, bold: true, color: OW, align: "center" });
  T(s, "[confirm link]  ·  [confirm contact]", qx - 0.45, qy + qs + 0.58, qs + 0.9, 0.3, { fontSize: 12, color: G1, align: "center" });
  s.addNotes(NOTE_HEAD + "Continue your Malaysian SNR journey with us. Stop just following signals. Start understanding the market. [Walk through the four confirmed onboarding steps and point to the QR code.]\n\n[PRODUCTION — DO NOT PRESENT UNTIL CONFIRMED] Insert the official logo, verified QR code, registration link, onboarding contact and the four onboarding step descriptions (source slide shows 01–04 with no text).");
}

(async () => {
  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log("wrote", OUT, "slides:", n);
})();
