// news-image-20261206 — "THE WORLD IN ONE DAY", Sunday 6 December 2026.
// Built 6 Dec 2026 ~09:40–11:00 UTC from the VERIFIED research only:
//   ../research-20261206-round2.md §4 (27 verified Sunday stories,
//   6 KPI stats, extended UTC timeline, DATE CHECK additions) and
//   ../research-20261206.md Round 1 (full bodies, sources, status tags).
// Never from the user's HTML draft (garbled sources, wrong-date
// stories) and never an unverified story. Iran tankers stays DROPPED
// (coordinator decision; DATE CHECK only).
//
// Monolith: data + layout + 11 drawn scenes + locator map + render,
// rasterised with the repo's own vendored @resvg/resvg-js 2.6.2 and
// bundled fonts. No network, no clock, no randomness. main.ts (repo
// root) only validates and copies the committed entry.png.
//
// Layout: the rank-1 format (20261205, 99.096%): 6-band skeleton —
// forest masthead with one giant serif date, THE DAY IN UTC strip,
// 6-stat numbers strip, hero row of 3 large cards, 4 medium, 4 small,
// map + briefs band, forest DATE CHECK footer. Identical card anatomy
// x11 (picture with data badge -> red kicker -> serif headline ->
// body -> WHY IT MATTERS on heroes -> source + status pill); red
// numbered discs 1-11 mirror red pins on the map; serif reserved for
// headlines only. Palette "Forest Ledger": deep forest #123524, cool
// paper #f6f4ec, white cards, burnt-orange accent #c2401f, gold #d9a441.
//
// HARD RULE (user order 5 Dec ~08:59 WIB, standing): EVERY illustration
// object must fit FULLY inside its picture box. Enforcement is three
// layers: (1) every scene primitive records its pixel bbox and the
// build FAILS if any bbox leaves the picture rect inset by 1px;
// (2) each picture band is wrapped in a clipPath; (3) the builder
// inspects a crop of every box before reporting. Box rule is
// CONTAINMENT, not size: bold objects may fill their box as long as
// they stay fully inside it. Sky objects (sun/moon/planet/coin) are
// drawn small (radius <= 6 grid units) and never touch a border.
//
// FREEZE (build time 09:39 UTC, 6 Dec): F1 (13:00 UTC), CFP bracket
// (17:00 UTC), La Liga + PL Sunday results (from 13:00 UTC), Gambia
// result (Sunday night), Eisenkot deadline outcome (21:59 UTC) all
// land AFTER this build — every one is framed SCHEDULED/today, never
// as a result. US 23/5 trading starts 9pm ET Sunday — labelled Sunday
// (US), not Monday. Bitcoin: "steadies near $44,000" (Sunday), NOT
// "falls below $42,000" (Friday). South America has no verified Sunday
// story — noted in PROGRESS.md, none invented.
import { createHash } from "node:crypto";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Resvg } from "@resvg/resvg-js";

const TOOLS = dirname(fileURLToPath(import.meta.url));
const ROOT = join(TOOLS, "..");
const OUT = join(ROOT, "out");

const FONT_FILES = [
  "LiberationSerif-Regular.ttf", "LiberationSerif-Bold.ttf",
  "LiberationSans-Regular.ttf", "LiberationSans-Bold.ttf",
  "LiberationSans-Italic.ttf", "DejaVuSans.ttf", "DejaVuSans-Bold.ttf",
].map((f) => join(TOOLS, "fonts", f));
const FONT_OPTS = {
  loadSystemFonts: false, fontFiles: FONT_FILES,
  serifFamily: "Liberation Serif", sansSerifFamily: "DejaVu Sans",
  defaultFontFamily: "DejaVu Sans",
};
const SERIF = "Liberation Serif";
const SANS = "DejaVu Sans";
const ITAL = "Liberation Sans";

// ------------------------------------------------------------------ data
// kind: lead (3) | card (8) | brief (16). num 1..27 continuous.
// tier: C CONFIRMED / O OFFICIAL / R REPORTED / T SCHEDULED.
//   C: 2+ outlets or a primary source states the fact directly.
//   O: from the authority itself (BoM forecast, US Embassy statement).
//   R: single wire / developing story with disputed numbers.
//   T: verified as scheduled for 6 Dec; outcome pending at the cut.
// lon/lat on the 11 picture stories only (one map pin each). No picture
// story is GLOBAL this edition, so all 11 get pins. Story fields: n,
// kind, region, place, field, tier, head, body, why (leads only), src,
// badge, lon, lat.
const STORIES = [
  { n: 1, kind: "lead", region: "Middle East", place: "JERUSALEM", field: "POLITICS", tier: "C",
    head: "Eisenkot's deadline to oust Netanyahu",
    body: "Six B'Yachad MKs join Yashar (21 → 27 seats, level with Likud); mandate ends 23:59.",
    why: "Notify Herzog and Israel's map changes overnight; fail and the mandate returns.",
    src: "Times of Israel · Jerusalem Post", scene: "eisenkot", lon: 35.21, lat: 31.77, badge: "DEADLINE 23:59" },
  { n: 2, kind: "lead", region: "Africa", place: "BANJUL", field: "ELECTION", tier: "T",
    head: "Gambia counts its marbles: result due tonight",
    body: "1,146,474 voters at 1,773 stations; Barrow seeks a third term vs Darboe; 49.06% reported.",
    why: "A third term means 15 years of Barrow; the ballot tests a young democracy.",
    src: "AP · Reuters", scene: "gambia", lon: -16.58, lat: 13.45, badge: "49.06% REPORTED" },
  { n: 3, kind: "lead", region: "Americas", place: "NEW YORK", field: "MARKETS", tier: "T",
    head: "US stocks go 23/5 from Sunday night",
    body: "Five exchanges open 9pm ET Sunday; US equities trade 23 hours a day, five days a week.",
    why: "Wall Street never sleeps from Sunday night; Asia gets a live US price at last.",
    src: "Fast Company · TradingView", scene: "stocks", lon: -74.01, lat: 40.71, badge: "9PM ET SUNDAY" },
  { n: 4, kind: "card", region: "Asia-Pacific", place: "NEW DELHI", field: "POLITICS", tier: "R",
    head: "Seven states set to ratify women's quota",
    body: "NDA states call special sessions from Mon 7 Dec; 14 of 28 must ratify. None has yet.",
    src: "Times of India · Moneycontrol", scene: "quota", lon: 77.21, lat: 28.61, badge: "7 STATES" },
  { n: 5, kind: "card", region: "Asia-Pacific", place: "ADELAIDE", field: "WEATHER", tier: "O",
    head: "Australia bakes above 40°C",
    body: "BoM forecasts 40°C+ Sunday; bushfire danger in South Australia and Victoria.",
    src: "Bureau of Meteorology · ABC", scene: "heat", lon: 138.6, lat: -34.93, badge: "40°C+" },
  { n: 6, kind: "card", region: "Middle East", place: "YAS MARINA", field: "FORMULA 1", tier: "T",
    head: "F1 finale: Hadjar on maiden pole",
    body: "Lights out 13:00 UTC; Hadjar 1:23.956 leads Antonelli; third place open.",
    src: "formula1.com", scene: "f1", lon: 54.6, lat: 24.47, badge: "POLE 1:23.956" },
  { n: 7, kind: "card", region: "Americas", place: "NASHVILLE", field: "WEATHER", tier: "T",
    head: "Rare Level 3 storm risk for Sunday",
    body: "NOAA Enhanced Risk: Tennessee Valley + Southeast; gusts 60+ mph, EF2+ possible.",
    src: "NOAA SPC · Fox Weather", scene: "storm", lon: -86.78, lat: 36.16, badge: "LEVEL 3 OF 5" },
  { n: 8, kind: "card", region: "Asia-Pacific", place: "CANBERRA", field: "POLITICS", tier: "C",
    head: "Albanese to run in 2028, no early poll",
    body: "PM on ABC Insiders: 'I'll contest the 2028 election definitely yes'; no early poll.",
    src: "ABC · AAP", scene: "albanese", lon: 149.13, lat: -35.28, badge: "MAY 2028" },
  { n: 9, kind: "card", region: "Americas", place: "VANDENBERG", field: "SPACE", tier: "T",
    head: "SpaceX flies first 32 new OneWeb satellites",
    body: "Liftoff 15:54 UTC, Vandenberg; 32 Airbus-built satellites, first since Oct 2024.",
    src: "Eutelsat", scene: "oneweb", lon: -120.2, lat: 35.0, badge: "15:54 UTC" },
  { n: 10, kind: "card", region: "Middle East", place: "GAZA CITY", field: "CONFLICT", tier: "R",
    head: "Israeli strike kills 3–4 in Gaza City flat",
    body: "Early Sunday, al-Sahaba flat hit: 3 killed (Al Jazeera) / 4 killed, 9 wounded (PressTV).",
    src: "Al Jazeera · PressTV", scene: "gaza", lon: 34.47, lat: 31.5, badge: "3–4 KILLED" },
  { n: 11, kind: "card", region: "Europe", place: "YORK", field: "SNOOKER", tier: "T",
    head: "UK final: Trump v world champion Wu",
    body: "Best of 19, York, 1pm + 7pm GMT; winner £312,500; Wu is No. 1 regardless.",
    src: "BBC · Xinhua", scene: "snooker", lon: -1.08, lat: 53.96, badge: "£312,500" },
  { n: 12, kind: "brief", region: "Asia-Pacific", place: "JAPAN", field: "quake",
    head: "M4.6, 103 km NNE of Tatsugō, 05:28 JST, 74 km deep; no tsunami warning.", src: "USGS" },
  { n: 13, kind: "brief", region: "Asia-Pacific", place: "LADAKH", field: "election",
    head: "Count begins in first hill-council polls; turnout 71.85%; Congress leads.", src: "The Hindu · Times of India" },
  { n: 14, kind: "brief", region: "Middle East", place: "RIYADH", field: "conflict",
    head: "Coalition downs Houthi drone over Riyadh; response announced Saturday.", src: "People's Daily · Middle East Eye" },
  { n: 15, kind: "brief", region: "Americas", place: "CFP", field: "sport",
    head: "Bracket reveal noon–3pm ET; Georgia No. 1 seed; top 4 get byes.", src: "NCAA.com · NBC Sports" },
  { n: 16, kind: "brief", region: "Middle East", place: "DOHA", field: "diplomacy",
    head: "Forum Day 2: Steinmeier remarks, Fidan interview, Clinton on US–Gulf panel.", src: "Doha Forum" },
  { n: 17, kind: "brief", region: "Europe", place: "UKRAINE", field: "conflict",
    head: "Redkino chemical plant struck overnight; 10+ explosions; Kyiv, Moscow silent.", src: "Kyiv Independent" },
  { n: 18, kind: "brief", region: "Asia-Pacific", place: "SINGAPORE", field: "banking",
    head: "StanChart online banking restoring from 13:17 SGT after Saturday outage.", src: "CNA · Bloomberg" },
  { n: 19, kind: "brief", region: "Asia-Pacific", place: "CHENNAI", field: "wildlife",
    head: "Man-eater T37 sighted ~6am Sunday in Vandalur zoo; 25 teams closing in.", src: "The Daily Jagran (ANI) · PTI" },
  { n: 20, kind: "brief", region: "Middle East", place: "JERUSALEM", field: "trade",
    head: "India–Israel FTA talks resume; third round, first hosted in Israel.", src: "Reuters · Israel Economy Ministry" },
  { n: 21, kind: "brief", region: "Asia-Pacific", place: "TIRUPATI", field: "politics",
    head: "Modi closes police chiefs' conference; temple visit in Madurai ~4:45pm.", src: "Press Information Bureau" },
  { n: 22, kind: "brief", region: "Asia-Pacific", place: "MANILA", field: "diplomacy",
    head: "US condemns China water-cannon attack on Philippine vessel.", src: "US Embassy Manila · Philippine News Agency" },
  { n: 23, kind: "brief", region: "Europe", place: "LA LIGA", field: "football",
    head: "Real Madrid at Athletic 15:15 UTC; Atlético host Betis 20:00 UTC.", src: "Sports Mole · Vavel" },
  { n: 24, kind: "brief", region: "Europe", place: "PREMIER LEAGUE", field: "football",
    head: "Tottenham–Arsenal 16:30 GMT; Newcastle–Sunderland 14:00 GMT.", src: "premierleague.com · NBC Sports" },
  { n: 25, kind: "brief", region: "Europe", place: "ROME", field: "religion",
    head: "Pope Leo XIV: Angelus at noon, Advent Mass 5pm; ~4,000 expected.", src: "Vatican Report · Diocese of Rome" },
  { n: 26, kind: "brief", region: "Global", place: "BITCOIN", field: "markets",
    head: "Near $44,000, off Saturday's $40,833 low; still −26% in a week.", src: "FinanceFeeds (CoinGecko) · CryptoPotato" },
  { n: 27, kind: "brief", region: "Asia-Pacific", place: "PERTH", field: "cricket",
    head: "Weatherald, 32, earns Test recall after four Shield tons in six innings.", src: "cricket.com.au · ICC" },
];

const KPI = [
  { v: "27–27", l: "Yashar, Likud seats each", match: "27 seats" },
  { v: "7", l: "states set to ratify quota", match: "Seven states" },
  { v: "32", l: "OneWeb satellites launch", match: "32 Airbus-built" },
  { v: "Level 3", l: "severe-storm risk, Sunday", match: "Level 3" },
  { v: "40°C+", l: "Australia heat, Sunday", match: "40°C+" },
  { v: "£312,500", l: "snooker winner's prize", match: "£312,500" },
];

const UTC_LINE = "00:30 Tiger sighted · 01:15 US condemns China · 03:00 Ladakh count · 11:00 Angelus · 13:00 F1 · 15:54 OneWeb · 17:00 CFP · 21:00 ET trading · 23:59 Eisenkot deadline";

const DATE_CHECK = {
  out: "Left out (NOT 6 Dec): Iran tankers (Sat) · Azores floods (Sat) · Reko Diq (Sat) · Jikeng tunnel (Fri) · Gaza flooding (Wed) · Tianwen-2 (Sat) · ICJ Myanmar (19 Nov) ·",
  out2: "Kaniv dam (Sat) · Fort Hood (Sat) · F-16 (Fri–Sat) · Europe–Ukraine call (Fri) · UNRWA/ISF (Thu) · China water cannon (Sat) · Kalina burial (Sat) · + 25 more in SOURCES.md.",
  notYet: "Not yet at 09:39 UTC freeze: F1 result · CFP bracket · La Liga + PL results · Gambia result · Eisenkot outcome — framed as scheduled, never as results.",
  honest: "27/27 dated Sun 6 Dec 2026 (UTC). Japan quake 20:28 UTC Sat = 05:28 JST Sun. Singapore outage began Sat, restoring Sun. Jerusalem + Gaza share one dot; badges 1 + 10 separate them.",
  proof: "CONFIRMED 2+ outlets · OFFICIAL from the authority · REPORTED single wire · SCHEDULED set for today. Picture tally: 2 CONFIRMED · 1 OFFICIAL · 2 REPORTED · 6 SCHEDULED.",
};

// --------------------------------------------------------------- measure
const esc = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const wCache = new Map();
function measureStr(text, s) {
  const k = `${s.family}|${s.size}|${s.weight}|${s.style}|${text}`;
  if (wCache.has(k)) return wCache.get(k);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="3000" height="200"><text x="0" y="100" font-family="${s.family}" font-size="${s.size}" font-weight="${s.weight}" font-style="${s.style}">${esc(text)}</text></svg>`;
  const bb = new Resvg(svg, { font: FONT_OPTS }).getBBox();
  if (!bb) throw new Error(`measure failed: ${JSON.stringify(text)}`);
  wCache.set(k, bb.width);
  return bb.width;
}
// Greedy wrap on whole-line ink widths (+2px side-bearing correction).
function wrapText(text, s, maxW) {
  const words = text.split(" ");
  const lines = [];
  let cur = "";
  const wOf = (ln) => measureStr(ln, s) + 2;
  for (const w of words) {
    const cand = cur ? `${cur} ${w}` : w;
    if (cur && wOf(cand) > maxW) { lines.push(cur); cur = w; }
    else cur = cand;
  }
  if (cur) lines.push(cur);
  return lines;
}
// One-line fit: drop trailing words until it fits, then add an ellipsis.
function oneLine(text, s, maxW) {
  if (measureStr(text, s) + 2 <= maxW) return text;
  const words = text.split(" ");
  while (words.length > 1) {
    words.pop();
    const cand = `${words.join(" ")}…`;
    if (measureStr(cand, s) + 2 <= maxW) return cand;
  }
  return "…";
}

// ---------------------------------------------------------------- scenes
// 11 drawn scenes, one per picture story, on a 100x62 grid mapped into
// the picture rect. Every primitive is gated: its pixel bbox must lie
// inside the picture rect inset by 1px, else the build FAILS. Round
// objects (sun/moon/planet/coin) are capped at radius 6 grid units —
// small by construction, never filling the box, never touching a border.
// The background fill is ungated (it IS the box); everything drawn on
// top of it is gated. Each picture band also gets a clipPath backstop.
// Scenes are layered, textured scene art — never plain geometry.
const SCENE_REPORT = [];
function sceneInner(key, x, y, w, h, disc = null) {
  // The 100x62 grid maps into the picture rect inset by 2px on every
  // side, so even a full-width band keeps >= 2px clearance from the edge.
  const u = (w - 4) / 100, v = (h - 4) / 62;
  const X = (px) => x + 2 + px * u, Y = (py) => y + 2 + py * v;
  const box = { x0: x + 1, y0: y + 1, x1: x + w - 1, y1: y + h - 1 };
  let minMargin = Infinity, count = 0;
  const gate = (bx0, by0, bx1, by1, what) => {
    count++;
    if (bx0 < box.x0 || by0 < box.y0 || bx1 > box.x1 || by1 > box.y1) {
      throw new Error(`SCENE OVERFLOW box ${key}: ${what} bbox [${bx0.toFixed(1)},${by0.toFixed(1)} ${bx1.toFixed(1)},${by1.toFixed(1)}] leaves picture rect [${box.x0.toFixed(1)},${box.y0.toFixed(1)} ${box.x1.toFixed(1)},${box.y1.toFixed(1)}]`);
    }
    minMargin = Math.min(minMargin, bx0 - box.x0, by0 - box.y0, box.x1 - bx1, box.y1 - by1);
  };
  const f1 = (n) => n.toFixed(1);
  // Numbered-disc clearance: no discrete scene object may come within
  // 2px of the red number disc drawn over the picture's top-left corner.
  // Full-width backdrop bands are exempt — the disc sits on them by
  // design. Clearance is exact geometry per primitive type (circle,
  // rect closest point, polygon edge distance, segment distance, text
  // bbox), not bbox-vs-circle, so clean scenes are not false-flagged.
  const distToSeg = (px, py, ax, ay, bx, by) => {
    const dx = bx - ax, dy = by - ay;
    const l2 = dx * dx + dy * dy;
    let t = l2 ? ((px - ax) * dx + (py - ay) * dy) / l2 : 0;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (ax + t * dx), py - (ay + t * dy));
  };
  const bandW = 0.85 * (w - 4);
  const discClear = (d, what) => {
    if (disc && d <= disc.r + 2) throw new Error(`SCENE DISC-OVERLAP box ${key}: ${what} comes within ${d.toFixed(1)}px of the number disc (centre ${disc.cx.toFixed(1)},${disc.cy.toFixed(1)} r=${disc.r})`);
  };
  const BG = (fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
  const R = (rx, ry, rw, rh, fill, extra = "") => {
    const rx0 = X(rx), ry0 = Y(ry), rx1 = X(rx + rw), ry1 = Y(ry + rh);
    gate(rx0, ry0, rx1, ry1, `rect ${rx},${ry} ${rw}x${rh}`);
    if (disc && rx1 - rx0 < bandW) {
      const cx = Math.max(rx0, Math.min(disc.cx, rx1));
      const cy = Math.max(ry0, Math.min(disc.cy, ry1));
      discClear(Math.hypot(disc.cx - cx, disc.cy - cy), `rect ${rx},${ry} ${rw}x${rh}`);
    }
    return `<rect x="${f1(X(rx))}" y="${f1(Y(ry))}" width="${f1(rw * u)}" height="${f1(rh * v)}" fill="${fill}" ${extra}/>`;
  };
  const C = (cx, cy, r, fill, extra = "") => {
    if (r > 6.5) throw new Error(`SCENE ROUND-OBJECT box ${key}: circle r=${r} exceeds the 6.5-unit cap (draw sky objects SMALL)`);
    const rr = r * u;
    gate(X(cx) - rr, Y(cy) - rr, X(cx) + rr, Y(cy) + rr, `circle ${cx},${cy} r=${r}`);
    if (disc) discClear(Math.hypot(X(cx) - disc.cx, Y(cy) - disc.cy) - rr, `circle ${cx},${cy} r=${r}`);
    return `<circle cx="${f1(X(cx))}" cy="${f1(Y(cy))}" r="${f1(rr)}" fill="${fill}" ${extra}/>`;
  };
  const P = (pts, fill, extra = "") => {
    const xs = pts.map(([px]) => X(px)), ys = pts.map(([, py]) => Y(py));
    gate(Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys), `polygon ${pts.length} pts`);
    if (disc && Math.max(...xs) - Math.min(...xs) < bandW) {
      const pp = pts.map(([px, py]) => [X(px), Y(py)]);
      let d;
      if (pointInPoly(disc.cx, disc.cy, pp)) d = 0;
      else {
        d = Infinity;
        for (let i = 0; i < pp.length; i++) {
          const a = pp[i], b = pp[(i + 1) % pp.length];
          d = Math.min(d, distToSeg(disc.cx, disc.cy, a[0], a[1], b[0], b[1]));
        }
      }
      discClear(d, `polygon ${pts.length} pts`);
    }
    return `<polygon points="${pts.map(([px, py]) => `${f1(X(px))},${f1(Y(py))}`).join(" ")}" fill="${fill}" ${extra}/>`;
  };
  const L = (x1, y1, x2, y2, stroke, sw = 1) => {
    const hw = (sw * u) / 2;
    gate(Math.min(X(x1), X(x2)) - hw, Math.min(Y(y1), Y(y2)) - hw,
      Math.max(X(x1), X(x2)) + hw, Math.max(Y(y1), Y(y2)) + hw, `line ${x1},${y1}-${x2},${y2}`);
    if (disc) discClear(distToSeg(disc.cx, disc.cy, X(x1), Y(y1), X(x2), Y(y2)) - hw, `line ${x1},${y1}-${x2},${y2}`);
    return `<line x1="${f1(X(x1))}" y1="${f1(Y(y1))}" x2="${f1(X(x2))}" y2="${f1(Y(y2))}" stroke="${stroke}" stroke-width="${f1(sw * u)}"/>`;
  };
  const T = (tx, ty, size, fill, str, weight = "bold") => {
    const px = size * u;
    const s = { family: SANS, size: px, weight, style: "normal" };
    const tw = measureStr(str, s);
    gate(X(tx), Y(ty) - px * 0.85, X(tx) + tw, Y(ty) + px * 0.2, `text "${str}"`);
    if (disc) {
      const bx0 = X(tx), by0 = Y(ty) - px * 0.85, bx1 = X(tx) + tw, by1 = Y(ty) + px * 0.2;
      const cx = Math.max(bx0, Math.min(disc.cx, bx1));
      const cy = Math.max(by0, Math.min(disc.cy, by1));
      discClear(Math.hypot(disc.cx - cx, disc.cy - cy), `text "${str}"`);
    }
    return `<text x="${f1(X(tx))}" y="${f1(Y(ty))}" font-family="${SANS}" font-size="${f1(px)}" font-weight="${weight}" fill="${fill}">${esc(str)}</text>`;
  };
  let inner = "";
  switch (key) {
    case "eisenkot": // Knesset at dusk: domed parliament, flag, steps, trees
      inner = BG("#232a3d")
        + R(0, 0, 100, 30, "#2c3550")
        + C(24, 12, 4, "#e8d9a0")
        + R(22, 32, 56, 20, "#c8b18a") + R(20, 28, 60, 4, "#a68d5f")
        + C(50, 22, 6.5, "#e8e0d0", `stroke="#8a6f45" stroke-width="${f1(0.8 * u)}"`)
        + R(49, 14, 2, 4, "#e8e0d0")
        + R(28, 36, 3, 16, "#8a6f45") + R(38, 36, 3, 16, "#8a6f45") + R(48, 36, 3, 16, "#8a6f45")
        + R(58, 36, 3, 16, "#8a6f45") + R(68, 36, 3, 16, "#8a6f45")
        + R(46, 40, 8, 12, "#5b3a1a")
        + R(16, 52, 68, 4, "#c8b18a") + R(12, 56, 76, 4, "#a68d5f")
        + L(86, 16, 86, 34, "#333", 1) + P([[86, 16], [96, 19], [86, 22]], "#2e7d32")
        + P([[86, 22], [96, 25], [86, 28]], "#ffffff")
        + C(10, 46, 4, "#4a6b3a") + C(90, 46, 4, "#4a6b3a");
      break;
    case "gambia": // Marble ballot: drum, coloured marbles, flag, sun
      inner = BG("#f3e9d2")
        + R(0, 46, 100, 16, "#7a9a5b")
        + C(30, 12, 4, "#e8a33d")
        + R(30, 28, 40, 18, "#8b5a2b") + R(28, 24, 44, 4, "#6b4423")
        + R(46, 30, 8, 6, "#f5efe8")
        + C(50, 16, 2.5, "#2e7d32") + C(56, 12, 2.5, "#c0392b") + C(44, 12, 2.5, "#1565c0")
        + C(62, 18, 2.5, "#e8a33d") + C(38, 18, 2.5, "#6a1b9a")
        + L(82, 16, 82, 34, "#333", 1) + P([[82, 16], [94, 19], [82, 22]], "#2e7d32")
        + P([[82, 22], [94, 25], [82, 28]], "#c0392b")
        + R(8, 40, 12, 6, "#b98a3e") + R(80, 40, 12, 6, "#b98a3e")
        + C(16, 52, 2, "#2e7d32") + C(24, 54, 2, "#c0392b") + C(70, 54, 2, "#1565c0");
      break;
    case "stocks": // Night skyline, exchange colonnade, rising green chart
      inner = BG("#141c2e")
        + R(8, 26, 12, 22, "#2c3e5c") + R(24, 18, 12, 30, "#35486b") + R(40, 30, 10, 18, "#2c3e5c")
        + R(27, 22, 3, 3, "#f5c542") + R(33, 22, 3, 3, "#f5c542") + R(27, 30, 3, 3, "#f5c542")
        + R(62, 26, 10, 22, "#2c3e5c") + R(76, 20, 12, 28, "#35486b") + R(79, 24, 3, 3, "#f5c542")
        + L(56, 44, 66, 34, "#2e7d32", 2) + L(66, 34, 76, 38, "#2e7d32", 2) + L(76, 38, 88, 24, "#2e7d32", 2)
        + P([[88, 24], [82, 24], [88, 30]], "#2e7d32")
        + R(0, 48, 100, 14, "#0f1626")
        + T(56, 56, 8, "#f5efe8", "23/5");
      break;
    case "quota": // Parliament colonnade, big 33% figure, tricolour band
      inner = BG("#f3e9d2")
        + R(0, 0, 100, 10, "#e07b39") + R(0, 10, 100, 5, "#f5efe8") + R(0, 15, 100, 5, "#2e7d32")
        + R(14, 30, 34, 18, "#c8b18a") + R(12, 26, 38, 4, "#a68d5f")
        + C(31, 22, 5, "#b98a3e")
        + R(18, 34, 3, 14, "#8a6f45") + R(26, 34, 3, 14, "#8a6f45") + R(34, 34, 3, 14, "#8a6f45")
        + R(42, 34, 3, 14, "#8a6f45")
        + R(0, 48, 100, 14, "#7a9a5b")
        + T(48, 46, 10, "#c2401f", "33%");
      break;
    case "heat": // Scorched outback: small sun, thermometer, gum tree, smoke
      inner = BG("#f2d8a0")
        + C(72, 18, 5, "#e07b39")
        + P([[0, 40], [26, 30], [52, 40], [78, 30], [100, 40], [100, 62], [0, 62]], "#e8c98a")
        + R(0, 50, 100, 12, "#c8a06a")
        + R(12, 26, 6, 24, "#e8eef4", `stroke="#999" stroke-width="${f1(0.6 * u)}"`)
        + C(15, 24, 3.5, "#c0392b") + R(13.5, 30, 3, 16, "#c0392b")
        + L(12, 34, 18, 34, "#999", 0.8) + L(12, 40, 18, 40, "#999", 0.8) + L(12, 46, 18, 46, "#999", 0.8)
        + L(30, 50, 30, 34, "#5b3a1a", 1.5) + C(30, 30, 5, "#4a6b3a") + C(24, 36, 3.5, "#5b7a4a") + C(36, 36, 3.5, "#5b7a4a")
        + P([[62, 30], [66, 22], [70, 30], [66, 30], [68, 22]], "#9aa3ab")
        + P([[72, 32], [76, 24], [80, 32], [76, 32], [78, 24]], "#9aa3ab")
        + T(52, 54, 7, "#8a3a1a", "40°C+");
      break;
    case "f1": // Night circuit: grandstand, track, two cars, floodlights
      inner = BG("#141c2e")
        + R(0, 0, 100, 20, "#1a2438")
        + C(20, 8, 1, "#ffffff") + C(60, 6, 1, "#ffffff") + C(88, 10, 1, "#ffffff")
        + R(12, 4, 26, 12, "#46587a") + R(12, 4, 26, 3, "#c0392b")
        + C(16, 12, 1, "#f5c542") + C(19, 12, 1, "#e8eef4") + C(22, 12, 1, "#c0392b") + C(25, 12, 1, "#ffffff") + C(28, 12, 1, "#f5c542") + C(31, 12, 1, "#e8eef4") + C(34, 12, 1, "#c0392b")
        + P([[0, 30], [100, 26], [100, 62], [0, 62]], "#2c3e5c")
        + L(20, 29, 98, 26, "#e8eef4", 1)
        + R(38, 34, 22, 7, "#e25822") + R(42, 30, 10, 5, "#c0392b")
        + C(43, 42, 2.5, "#111111") + C(55, 42, 2.5, "#111111")
        + R(14, 46, 16, 5, "#e8a33d") + R(17, 43, 7, 4, "#b97f10")
        + C(18, 52, 2, "#111111") + C(27, 52, 2, "#111111")
        + L(70, 26, 70, 12, "#999", 1) + C(70, 11, 1.5, "#f5c542")
        + L(90, 26, 90, 12, "#999", 1) + C(90, 11, 1.5, "#f5c542");
      break;
    case "storm": // Storm front: dark clouds, lightning, rain, funnel
      inner = BG("#4a6b8a")
        + R(50, 0, 50, 62, "#dcebf5")
        + P([[14, 22], [24, 14], [36, 22], [28, 26]], "#e8eef4")
        + P([[26, 24], [30, 24], [27, 34], [31, 34], [25, 44], [29, 34], [25, 34]], "#f5c542")
        + L(10, 30, 8, 40, "#bcd6ea", 1) + L(20, 32, 18, 42, "#bcd6ea", 1) + L(30, 30, 28, 40, "#bcd6ea", 1)
        + P([[34, 14], [50, 14], [44, 28], [40, 46], [36, 46], [38, 28]], "#5b6b7a")
        + P([[54, 52], [74, 28], [94, 52]], "#ffffff")
        + P([[68, 34], [74, 28], [80, 34]], "#e8eef4")
        + R(50, 50, 50, 12, "#7a9a5b")
        + C(58, 10, 1.2, "#ffffff") + C(62, 18, 1.2, "#ffffff") + C(96, 30, 1.2, "#ffffff");
      break;
    case "albanese": // Parliament House, Canberra: grass roof, flag mast
      inner = BG("#dcebf5")
        + P([[14, 10], [22, 6], [32, 10], [24, 12]], "#ffffff")
        + P([[66, 12], [74, 8], [84, 12], [76, 14]], "#ffffff")
        + P([[0, 44], [30, 30], [70, 30], [100, 44], [100, 62], [0, 62]], "#5b7a4a")
        + R(24, 38, 52, 10, "#e8e0d0") + R(28, 42, 3, 6, "#8a6f45") + R(38, 42, 3, 6, "#8a6f45")
        + R(48, 42, 3, 6, "#8a6f45") + R(58, 42, 3, 6, "#8a6f45") + R(68, 42, 3, 6, "#8a6f45")
        + L(50, 30, 50, 12, "#333", 1.2) + P([[50, 12], [62, 15], [50, 18]], "#c0392b")
        + P([[50, 18], [62, 21], [50, 24]], "#1565c0")
        + R(44, 50, 12, 6, "#8b5a2b") + R(46, 46, 8, 4, "#5b3a1a")
        + T(68, 52, 7, "#f5efe8", "2028");
      break;
    case "oneweb": // Falcon 9 on the pad: rocket, flame, smoke, ocean
      inner = BG("#dcebf5")
        + R(0, 0, 100, 26, "#bcd6ea")
        + P([[14, 10], [22, 6], [32, 10], [24, 12]], "#ffffff")
        + P([[66, 12], [74, 8], [84, 12], [76, 14]], "#ffffff")
        + R(0, 58, 100, 3, "#2a6b8a")
        + R(46, 14, 8, 24, "#e8eef4", `stroke="#999" stroke-width="${f1(0.6 * u)}"`)
        + P([[46, 14], [50, 6], [54, 14]], "#c0392b")
        + R(46, 38, 8, 4, "#333333")
        + P([[46, 38], [42, 44], [46, 44]], "#c0392b") + P([[54, 38], [58, 44], [54, 44]], "#c0392b")
        + L(48, 16, 48, 36, "#bcd6ea", 1)
        + P([[47, 42], [50, 52], [53, 42]], "#e25822") + P([[48, 42], [50, 48], [52, 42]], "#f5a623")
        + C(40, 48, 3, "#dfe5ec") + C(58, 50, 2.5, "#dfe5ec") + C(50, 51, 2.5, "#dfe5ec")
        + R(30, 58, 40, 3, "#5b6b7a")
        + R(20, 8, 12, 4, "#1565c0") + R(24, 14, 4, 3, "#1565c0");
      break;
    case "gaza": // Dusk skyline, smoke over one block, small moon, candle
      inner = BG("#2c3550")
        + C(14, 17, 4, "#e8d9a0")
        + R(8, 30, 12, 18, "#3d4a63") + R(24, 20, 12, 28, "#46587a") + R(42, 30, 10, 18, "#3d4a63")
        + R(58, 24, 12, 24, "#46587a") + R(76, 30, 10, 18, "#3d4a63")
        + R(27, 24, 3, 3, "#f5c542") + R(33, 24, 3, 3, "#f5c542") + R(61, 28, 3, 3, "#f5c542")
        + P([[60, 24], [64, 16], [68, 24], [64, 24], [66, 16]], "#9aa3ab")
        + P([[66, 18], [70, 10], [74, 18], [70, 18], [72, 10]], "#9aa3ab")
        + R(0, 48, 100, 14, "#161c29")
        + R(18, 40, 3, 8, "#e8e0c8") + C(19.5, 38, 1.6, "#e25822")
        + R(44, 40, 3, 8, "#e8e0c8") + C(45.5, 38, 1.6, "#e25822")
        + R(72, 40, 3, 8, "#e8e0c8") + C(73.5, 38, 1.6, "#e25822");
      break;
    case "snooker": // Green baize, ball triangle, cue, spotlights
      inner = BG("#1f2a3a")
        + R(0, 0, 100, 62, "#1f2a3a")
        + P([[30, 8], [36, 14], [42, 8], [36, 8]], "#f5c542")
        + P([[60, 6], [66, 12], [72, 6], [66, 6]], "#f5c542")
        + R(10, 22, 80, 34, "#2e7d32") + R(10, 22, 80, 3, "#8a6f45")
        + R(10, 53, 80, 3, "#8a6f45") + R(10, 22, 3, 34, "#8a6f45") + R(87, 22, 3, 34, "#8a6f45")
        + L(50, 25, 50, 53, "#e8eef4", 0.8)
        + C(30, 30, 2.2, "#ffffff") + C(36, 30, 2.2, "#c0392b") + C(33, 34, 2.2, "#1565c0")
        + C(30, 38, 2.2, "#f5c542") + C(36, 38, 2.2, "#2e7d32") + C(33, 42, 2.2, "#6a1b9a")
        + C(66, 40, 2.5, "#ffffff") + C(66, 40, 1, "#c0392b")
        + L(70, 46, 88, 56, "#8a6f45", 1.5)
        + C(20, 46, 1.5, "#e8eef4");
      break;
    default:
      inner = BG("#cccccc");
  }
  SCENE_REPORT.push({ key, objects: count, minMargin: minMargin === Infinity ? null : +minMargin.toFixed(1) });
  return inner;
}

// ------------------------------------------------------------------- map
// Coarse continent outlines, hand-drawn for this edition on a plain
// equirectangular grid (lon/lat). Deliberately simplified — a stylised
// locator map, not a survey chart. Pins are verified against these
// polygons (point-in-polygon) so no pin sits in the sea: the check
// below throws if any pin dot is off land. The outlines carry explicit
// bulges for the coastlines the pins need: the Levant coast (Jerusalem
// + Gaza City, ~1px apart on this scale), the UAE coast (Yas Marina),
// the California coast (Vandenberg), the West African bulge (Banjul),
// plus separate small polygons for the UK, Japan and New Guinea.
const NEW_GUINEA = [[131,-1],[136,-2],[141,-3],[146,-6],[150,-8],[147,-10],[142,-9],[138,-9],[134,-4],[131,-2]];
const LAND = [
  // North America
  [[-168,66],[-158,70],[-140,70],[-128,71],[-115,73],[-100,73],[-95,80],[-90,73],[-85,66],[-80,62],[-75,62],[-68,58],[-60,52],[-55,47],[-62,44],[-70,42],[-75,36],[-80,32],[-81,26],[-84,30],[-90,29],[-97,26],[-97,18],[-92,15],[-86,12],[-82,9],[-78,8],[-82,10],[-88,13],[-94,16],[-100,19],[-106,22],[-110,24],[-114,29],[-120,34],[-124,40],[-124,48],[-130,54],[-140,60],[-155,58],[-165,60]],
  // Greenland
  [[-58,64],[-45,60],[-32,68],[-22,70],[-28,76],[-42,80],[-55,76],[-60,70]],
  // South America
  [[-79,9],[-77,4],[-80,-3],[-81,-6],[-77,-12],[-72,-18],[-70,-23],[-70,-30],[-72,-37],[-73,-44],[-70,-52],[-66,-55],[-60,-52],[-58,-45],[-57,-38],[-50,-33],[-41,-23],[-35,-9],[-35,-6],[-43,-3],[-50,0],[-55,4],[-60,8],[-68,11],[-72,12],[-77,10]],
  // Central America bridge (fills the wedge between the two above)
  [[-90,14],[-85,11],[-83,9],[-79,9],[-77,6],[-79,4],[-82,6],[-86,10],[-88,13]],
  // Africa
  [[-17,15],[-16,20],[-10,29],[-6,34],[0,36],[9,37],[11,34],[19,32],[30,31],[32,31],[35,28],[37,22],[39,18],[43,12],[48,11],[51,11],[46,5],[41,0],[40,-4],[39,-10],[36,-17],[33,-25],[28,-33],[20,-35],[17,-32],[14,-26],[12,-18],[9,-1],[9,4],[4,6],[-7,5],[-12,8],[-17,12]],
  // Eurasia (Levant coast drawn so Jerusalem + Gaza both sit on land;
  // Arabia drawn with the Gulf + UAE coast for the Yas Marina pin)
  [[-9,37],[-9,43],[-2,44],[-1,46],[-4,48],[1,51],[4,53],[8,55],[8,58],[12,56],[18,56],[21,58],[24,59],[28,61],[30,65],[35,66],[45,68],[60,69],[70,72],[85,74],[100,76],[115,74],[130,72],[145,72],[160,70],[170,66],[178,65],[178,62],[168,60],[160,56],[156,51],[142,50],[140,44],[135,43],[130,42],[127,38],[126,35],[122,38],[120,31],[121,28],[117,24],[110,20],[108,18],[105,9],[103,7],[100,8],[98,12],[96,16],[93,18],[91,22],[88,22],[85,19],[80,14],[77,8],[75,12],[72,20],[69,22],[66,25],[62,25],[58,26],[56,27],[54,26],[52,26],[50,28],[48,29],[48,27],[50,25],[52,24.6],[55,24.9],[56,25.2],[57,26],[58,24.5],[59,22.5],[58,20.5],[57,19],[55,17],[52,15],[48,14],[44,13],[42,15],[40,18],[39,21],[38,24],[37,27],[36,29],[35.5,29.5],[34.3,31.3],[30,31.2],[25,32],[22,33],[20,32.5],[15,32.5],[11,34],[10,37],[8,38],[3,38],[0,36],[-2,37],[-6,36]],
  // United Kingdom
  [[-5,50],[-3,53],[-5,56],[-3,58.5],[-1,58],[0,54],[1.5,51.5],[-1,50.5]],
  // Japan
  [[129,31],[132,34],[136,35],[139,38],[140,41],[143,43],[146,44],[143,42],[140,39],[137,37],[133,35],[130,33]],
  // New Guinea (own const so it can be stroked pale blue, drawing the
  // sea gap to Australia; still part of LAND for the onLand checks)
  NEW_GUINEA,
  // Australia
  [[113,-22],[114,-30],[115,-35],[120,-34],[129,-32],[135,-35],[140,-38],[146,-38],[150,-37],[153,-32],[153,-27],[150,-22],[146,-19],[142,-15],[142,-11],[137,-12],[135,-15],[132,-12],[130,-13],[126,-14],[122,-17],[118,-20]],
];
function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > lat) !== (yj > lat) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
}
const onLand = (lon, lat) => LAND.some((p) => pointInPoly(lon, lat, p));

// Map frame (pixels): equirectangular lon -170..190, lat 82..-58.
const MAP = { x: 16, y: 706, w: 420, h: 210 };
const projX = (lon) => MAP.x + ((lon + 170) / 360) * MAP.w;
const projY = (lat) => MAP.y + ((82 - lat) / 140) * MAP.h;
const unprojLon = (px) => ((px - MAP.x) / MAP.w) * 360 - 170;
const unprojLat = (py) => 82 - ((py - MAP.y) / MAP.h) * 140;
const inBounds = (x, y) => x >= MAP.x + 6 && x <= MAP.x + MAP.w - 6
  && y >= MAP.y + 6 && y <= MAP.y + MAP.h - 6;

// Badge gate: the badge CENTRE must be on land (point-in-polygon
// against the outlines above) and the whole 15px disc inside the map
// frame. A disc rim may overlap sea for coastal/island pins — a badge
// whose centre is on land cannot read as sitting in the sea.
const BADGE_R = 7.5;
function badgeOnLand(x, y) {
  if (!onLand(unprojLon(x), unprojLat(y))) return false;
  return x - BADGE_R >= MAP.x && x + BADGE_R <= MAP.x + MAP.w
    && y - BADGE_R >= MAP.y && y + BADGE_R <= MAP.y + MAP.h;
}
// Candidate badge spots around a dot, best-first: short leader first,
// with a penalty for drifting far in latitude — a badge parked on
// another continent is worse than a longer leader line.
function badgeCandidates(s) {
  const dx = projX(s.lon), dy = projY(s.lat);
  const list = [];
  for (let r = 0; r <= 48; r += 2) {
    const angs = r === 0 ? [0] : Array.from({ length: 16 }, (_, k) => (k * Math.PI) / 8);
    for (const a of angs) {
      const x = dx + r * Math.cos(a), y = dy + r * Math.sin(a);
      if (!inBounds(x, y) || !badgeOnLand(x, y)) continue;
      const dlat = Math.abs(unprojLat(y) - s.lat);
      list.push({ x, y, score: r + 4 * Math.max(0, dlat - 12) });
    }
  }
  list.sort((p, q) => p.score - q.score || p.x - q.x || p.y - q.y);
  return list;
}
function perms(arr) {
  if (arr.length <= 1) return [arr];
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    const rest = [...arr.slice(0, i), ...arr.slice(i + 1)];
    for (const p of perms(rest)) out.push([arr[i], ...p]);
  }
  return out;
}

// Numbered badges: the dot sits on the exact city; the badge is nudged
// (relaxation) so no two badges are closer than 20px, and its centre
// must stay on land (badgeOnLand centre test) and inside the map frame.
// Deterministic: simultaneous updates with damping plus a weak spring
// back to the dot, so the cluster settles instead of oscillating.
// Manual overrides: the Levant pair (Jerusalem 1 / Gaza 10, dots ~1px
// apart on this scale — see PROGRESS.md), the UAE pin (6), Banjul (2,
// coastal tip) and Vandenberg (9, coast) get fixed badge spots on real
// land before relaxation. Override badges have no spring (they must not
// drift back toward their dots), and a repulsion push against a fixed
// badge is absorbed in full by the other badge.
const OVERRIDES = {
  1: [44, 35], // Jerusalem: Syria, NE of the dot
  10: [29, 26], // Gaza City: Egypt (Sinai), SW of the dot
  6: [52, 20], // Yas Marina: Saudi Arabia, SW of the dot
  2: [-12, 13.5], // Banjul: inland West Africa EAST of the dot (Guinea)
  9: [-117, 38], // Vandenberg: inland California/Nevada
  5: [131, -28], // Adelaide: inland South Australia — the south-coast
  8: [151, -31], // Canberra: inland New South Wales — badges 5/8 cannot
  7: [-90, 33], // Nashville: Mississippi/Alabama — separate along the
  // coast (horizontal pushes land in the sea on both sides), so both
  // get fixed inland spots ~24px apart; same for 3/7 (New York's
  // badge would be pushed into the Atlantic, Nashville's inland).
};
function layoutPins(pics) {
  const badges = pics.map((s) => {
    const o = OVERRIDES[s.n];
    return { n: s.n,
      x: o ? projX(o[0]) : projX(s.lon), y: o ? projY(o[1]) : projY(s.lat),
      dx: projX(s.lon), dy: projY(s.lat), fixed: !!o };
  });
  const MIN = 20;
  for (let iter = 0; iter < 2000; iter++) {
    let worst = Infinity;
    const fx = new Array(badges.length).fill(0);
    const fy = new Array(badges.length).fill(0);
    for (let i = 0; i < badges.length; i++) {
      for (let j = i + 1; j < badges.length; j++) {
        const a = badges[i], b = badges[j];
        const ddx = b.x - a.x, ddy = b.y - a.y;
        const d = Math.hypot(ddx, ddy);
        worst = Math.min(worst, d);
        if (d >= MIN || d === 0) continue;
        const ux = ddx / d, uy = ddy / d;
        // A fixed (override) badge does not move: its partner absorbs
        // the full push. Two fixed badges are placed >= MIN apart by
        // construction, so they never meet here.
        const share = ((MIN - d) * 0.7) / 2;
        if (!badges[i].fixed) { fx[i] -= ux * share; fy[i] -= uy * share; }
        if (!badges[j].fixed) { fx[j] += ux * share; fy[j] += uy * share; }
        if (badges[i].fixed && !badges[j].fixed) { fx[j] += ux * share; fy[j] += uy * share; }
        if (badges[j].fixed && !badges[i].fixed) { fx[i] -= ux * share; fy[i] -= uy * share; }
      }
    }
    if (worst >= MIN) break;
    for (let i = 0; i < badges.length; i++) {
      const b = badges[i];
      const nx = b.x + fx[i] + (b.fixed ? 0 : (b.dx - b.x) * 0.005);
      const ny = b.y + fy[i] + (b.fixed ? 0 : (b.dy - b.y) * 0.005);
      if (inBounds(nx, ny) && onLand(unprojLon(nx), unprojLat(ny))) { b.x = nx; b.y = ny; }
    }
  }
  // Final snap: the relaxation equilibrates a hair below MIN (the weak
  // spring counteracts the last push), so enforce MIN exactly. Move the
  // closest pair apart along its separation axis, one pair per pass; a
  // fixed badge never moves, its partner absorbs the full push.
  for (let pass = 0; pass < 200; pass++) {
    let worst = Infinity, wi = -1, wj = -1;
    for (let i = 0; i < badges.length; i++) for (let j = i + 1; j < badges.length; j++) {
      const d = Math.hypot(badges[i].x - badges[j].x, badges[i].y - badges[j].y);
      if (d < worst) { worst = d; wi = i; wj = j; }
    }
    if (worst >= MIN) break;
    const a = badges[wi], b = badges[wj];
    const ddx = b.x - a.x, ddy = b.y - a.y, d = Math.hypot(ddx, ddy) || 1;
    const ux = ddx / d, uy = ddy / d;
    const need = (MIN - worst) / 2 + 0.05;
    const tryMove = (bb, mx, my) => {
      const nx = bb.x + mx, ny = bb.y + my;
      if (inBounds(nx, ny) && onLand(unprojLon(nx), unprojLat(ny))) { bb.x = nx; bb.y = ny; return true; }
      return false;
    };
    if (!a.fixed && !b.fixed) {
      if (!tryMove(a, -ux * need, -uy * need)) tryMove(b, ux * need * 2, uy * need * 2);
      else tryMove(b, ux * need, uy * need);
    } else if (a.fixed && !b.fixed) {
      if (!tryMove(b, ux * need * 2, uy * need * 2)) throw new Error(`badge ${b.n} cannot be snapped clear of fixed badge ${a.n}`);
    } else if (b.fixed && !a.fixed) {
      if (!tryMove(a, -ux * need * 2, -uy * need * 2)) throw new Error(`badge ${a.n} cannot be snapped clear of fixed badge ${b.n}`);
    } else {
      throw new Error(`fixed badges ${a.n} and ${b.n} are ${worst.toFixed(1)}px apart (< ${MIN}px)`);
    }
  }
  // Nudge pass: any badge whose disc is not fully on land is re-placed
  // jointly with its cluster (dots < 25px apart). Every order of the
  // cluster is tried; the placement with the lowest total score wins.
  // Throws if no placement exists.
  const byN = new Map(badges.map((b) => [b.n, b]));
  const dotOf = new Map(pics.map((s) => [s.n, s]));
  const failing = badges.filter((b) => !badgeOnLand(b.x, b.y)).map((b) => b.n);
  const adj = new Map(pics.map((s) => [s.n, []]));
  for (let i = 0; i < pics.length; i++) for (let j = i + 1; j < pics.length; j++) {
    const a = pics[i], b = pics[j];
    if (Math.hypot(projX(a.lon) - projX(b.lon), projY(a.lat) - projY(b.lat)) < 25) {
      adj.get(a.n).push(b.n); adj.get(b.n).push(a.n);
    }
  }
  const seen = new Set();
  for (const n of failing) {
    if (seen.has(n)) continue;
    const cluster = []; const q = [n]; seen.add(n);
    while (q.length) {
      const c = q.pop(); cluster.push(c);
      for (const m of adj.get(c)) if (!seen.has(m)) { seen.add(m); q.push(m); }
    }
    const cands = new Map(cluster.map((m) => [m, badgeCandidates(dotOf.get(m))]));
    const fixed = badges.filter((b) => !cluster.includes(b.n));
    const orders = cluster.length <= 5 ? perms(cluster) : [cluster];
    let best = null, bestScore = Infinity;
    for (const order of orders) {
      const placed = new Map();
      let score = 0, ok = true;
      for (const m of order) {
        const pick = cands.get(m).find((c) =>
          fixed.every((b) => Math.hypot(b.x - c.x, b.y - c.y) >= 20) &&
          [...placed.values()].every((p) => Math.hypot(p.x - c.x, p.y - c.y) >= 20));
        if (!pick) { ok = false; break; }
        placed.set(m, pick); score += pick.score;
      }
      if (ok && score < bestScore) { bestScore = score; best = placed; }
    }
    if (!best) throw new Error(`badges ${cluster.join(",")} cannot all be placed with centres on land`);
    for (const [m, p] of best) { byN.get(m).x = p.x; byN.get(m).y = p.y; }
  }
  return badges;
}

// ---------------------------------------------------------------- layout
// Palette "Forest Ledger": page cool paper #f6f4ec · deep forest #123524
// · gold #d9a441 · card white #ffffff · card border #d8ddd5 ·
// burnt-orange accent #c2401f · ink #1a1a1a · body #333 · muted #5a5a5a
// · source grey #777 · WHY bg #eef3ea / text #33402f · pills:
// CONFIRMED #1e7a46 · OFFICIAL #2563eb · REPORTED #55677a ·
// SCHEDULED #7b1fa2 · map ground #dce8dd · land #ece5cf ·
// land stroke #8a9a7a · pin #c2401f
// Band geometry (1024 tall): masthead 0-92 · UTC strip 92-120 ·
// KPI 122-170 · heroes 172-394 · middle 398-546 · bottom 550-682 ·
// map+briefs 688-946 · footer 950-1024.
const PAPER = "#f6f4ec", INK = "#1a1a1a", RED = "#c2401f", NAVY = "#123524";
const GOLD = "#d9a441", CARD = "#ffffff", CARDB = "#d8ddd5";
const BODY = "#333333", MUTED = "#5a5a5a", SRC = "#777777";
const WHYBG = "#eef3ea", WHYTX = "#33402f";
const PILL = { C: "#1e7a46", O: "#2563eb", R: "#55677a", T: "#7b1fa2" };
const TIER_WORD = { C: "CONFIRMED", O: "OFFICIAL", R: "REPORTED", T: "SCHEDULED" };
const W = 1024, H = 1024, MX = 16, CW = 992;
const S = {
  mastKick: { family: SANS, size: 12, weight: "bold", style: "normal" },
  mastDate: { family: SERIF, size: 48, weight: "bold", style: "normal" },
  mastSub: { family: SANS, size: 13, weight: "normal", style: "normal" },
  mastMeta: { family: SANS, size: 11, weight: "bold", style: "normal" },
  kpiHead: { family: SANS, size: 10.5, weight: "bold", style: "normal" },
  kpiV: { family: SANS, size: 24, weight: "bold", style: "normal" },
  kpiL: { family: SANS, size: 9, weight: "normal", style: "normal" },
  kickH: { family: SANS, size: 11, weight: "bold", style: "normal" },
  kickM: { family: SANS, size: 9.5, weight: "bold", style: "normal" },
  kickB: { family: SANS, size: 9, weight: "bold", style: "normal" },
  heroH: { family: SERIF, size: 24, weight: "bold", style: "normal" },
  midH: { family: SERIF, size: 17, weight: "bold", style: "normal" },
  botH: { family: SERIF, size: 15.5, weight: "bold", style: "normal" },
  heroB: { family: SANS, size: 12, weight: "normal", style: "normal" },
  midB: { family: SANS, size: 10.5, weight: "normal", style: "normal" },
  botB: { family: SANS, size: 10, weight: "normal", style: "normal" },
  why: { family: SANS, size: 10, weight: "normal", style: "normal" },
  whyLab: { family: SANS, size: 10, weight: "bold", style: "normal" },
  srcH: { family: ITAL, size: 9, weight: "normal", style: "italic" },
  srcM: { family: ITAL, size: 8, weight: "normal", style: "italic" },
  pill: { family: SANS, size: 8.5, weight: "bold", style: "normal" },
  mapH: { family: SANS, size: 11, weight: "bold", style: "normal" },
  tall: { family: SANS, size: 10, weight: "normal", style: "normal" },
  brief: { family: SANS, size: 11, weight: "normal", style: "normal" },
  briefB: { family: SANS, size: 11, weight: "bold", style: "normal" },
  badge: { family: SANS, size: 9.5, weight: "bold", style: "normal" },
  utc: { family: SANS, size: 10, weight: "normal", style: "normal" },
  utcLab: { family: SANS, size: 10, weight: "bold", style: "normal" },
  foot: { family: SANS, size: 9.5, weight: "normal", style: "normal" },
  footB: { family: SANS, size: 9.5, weight: "bold", style: "normal" },
  pin: { family: SANS, size: 10, weight: "bold", style: "normal" },
};
function text(x, y, str, s, fill = INK, anchor = "start", extra = "") {
  return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${s.family}" font-size="${s.size}" font-weight="${s.weight}" font-style="${s.style}" fill="${fill}" text-anchor="${anchor}" ${extra}>${esc(str)}</text>`;
}
function hline(x1, x2, y, color = INK, sw = 1) {
  return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${color}" stroke-width="${sw}"/>`;
}
function vline(x, y1, y2, color = INK, sw = 1) {
  return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="${color}" stroke-width="${sw}"/>`;
}
function pill(xRight, yBase, word, tier) {
  const w = measureStr(word, S.pill) + 10;
  const x = xRight - w, y = yBase - 10;
  return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="13" rx="6.5" fill="${PILL[tier]}"/>`
    + text(x + w / 2, yBase, word, S.pill, "#ffffff", "middle");
}

function buildPage() {
  const pics = STORIES.filter((s) => s.kind !== "brief");
  const briefs = STORIES.filter((s) => s.kind === "brief");
  const regions = {};
  for (const s of STORIES) regions[s.region] = (regions[s.region] || 0) + 1;
  const fields = [...new Set(STORIES.map((s) => s.field.toLowerCase()))];
  const tierTally = {};
  for (const s of STORIES) if (s.tier) tierTally[s.tier] = (tierTally[s.tier] || 0) + 1;
  const crops = [];
  const srcTrunc = [];

  const out = [];
  out.push(`<rect x="0" y="0" width="${W}" height="${H}" fill="${PAPER}"/>`);
  // ---- masthead (forest, 0-92): gold kicker, one giant serif date
  out.push(`<rect x="0" y="0" width="${W}" height="92" fill="${NAVY}"/>`);
  out.push(text(MX, 22, "THE WORLD IN ONE DAY", S.mastKick, GOLD, "start", `letter-spacing="2"`));
  out.push(text(MX + CW, 22, "27 STORIES · 6 REGIONS · TIMES UTC", S.mastMeta, "#ffffff", "end"));
  out.push(text(MX, 62, "Sunday 6 December 2026", S.mastDate, "#ffffff"));
  out.push(text(MX, 84, "Eisenkot's deadline · Gambia counts · US stocks go 23/5 · F1 finale — all dated 6 Dec, times UTC", S.mastSub, "#e8e4dc"));
  // ---- THE DAY IN UTC strip (92-120): timed beats of the day, one line
  out.push(text(MX, 110, "THE DAY IN UTC", S.utcLab, RED));
  if (measureStr(UTC_LINE, S.utc) > MX + CW - (MX + 118)) throw new Error(`UTC strip too long: ${measureStr(UTC_LINE, S.utc).toFixed(0)}px`);
  out.push(text(MX + 118, 110, UTC_LINE, S.utc, BODY));
  out.push(hline(MX, MX + CW, 118, CARDB, 0.8));
  // ---- numbers strip (122-170): label cell + 6 stats
  const kpiY = 122;
  out.push(text(MX, kpiY + 20, "SUNDAY", S.kpiHead, RED));
  out.push(text(MX, kpiY + 34, "IN NUMBERS", S.kpiHead, RED));
  const cellX0 = 146, cellW = (MX + CW - cellX0) / 6;
  for (let i = 0; i < 6; i++) {
    const cx = cellX0 + i * cellW;
    out.push(text(cx + 8, kpiY + 26, KPI[i].v, S.kpiV, NAVY));
    const ll = wrapText(KPI[i].l, S.kpiL, cellW - 10);
    if (ll.length > 1) throw new Error(`KPI ${i} label wraps to ${ll.length} lines`);
    out.push(text(cx + 8, kpiY + 42, ll[0], S.kpiL, MUTED));
    if (i) out.push(vline(cx, kpiY + 6, kpiY + 42, "#d8d2c8", 0.8));
  }
  out.push(hline(MX, MX + CW, kpiY + 48, CARDB, 0.8));
  // ---- picture cards: identical anatomy x11
  // picture (clipPath) -> red disc -> data badge -> red kicker ->
  // serif headline (<=2) -> body (heroes <=2, middle <=2, bottom <=2)
  // -> WHY IT MATTERS (heroes, <=2 lines) -> source + status pill
  const drawCard = (s, x, y, w, h, picH, discR, kickS, headS, bodyS, srcS, hero, bodyMax) => {
    out.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${CARD}" stroke="${CARDB}" stroke-width="0.8"/>`);
    out.push(`<clipPath id="cp${s.n}"><rect x="${x + 1}" y="${y + 1}" width="${w - 2}" height="${picH}"/></clipPath>`);
    out.push(`<g clip-path="url(#cp${s.n})">${sceneInner(s.scene, x + 1, y + 1, w - 2, picH, { cx: x + discR + 6, cy: y + discR + 6, r: discR })}</g>`);
    crops.push({ n: s.n, scene: s.scene, x: x + 1, y: y + 1, w: w - 2, h: picH });
    out.push(`<circle cx="${x + discR + 6}" cy="${y + discR + 6}" r="${discR}" fill="${RED}" stroke="#fff" stroke-width="1.2"/>`);
    out.push(text(x + discR + 6, y + discR + 6 + (discR > 9 ? 4 : 3.5), String(s.n), S.pin, "#ffffff", "middle"));
    if (s.badge) {
      const bw = measureStr(s.badge, S.badge) + 12;
      const bx = x + w - 6 - bw, by = y + 5;
      out.push(`<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${bw.toFixed(1)}" height="15" fill="${NAVY}"/>`);
      out.push(text(bx + bw / 2, by + 11, s.badge, S.badge, "#ffffff", "middle"));
    }
    const pad = hero ? 8 : 6;
    const bottom = !hero && picH === 40;
    const kickY = y + picH + (hero ? 16 : bottom ? 11 : 13);
    out.push(text(x + pad, kickY, `${s.n}. ${s.place} · ${s.field}`, kickS, RED));
    const hl = wrapText(s.head, headS, w - pad * 2);
    if (hl.length > 2) throw new Error(`card ${s.n} headline wraps to ${hl.length} lines: "${s.head}"`);
    const lhH = headS.size + (bottom ? 0.5 : 2);
    const headY0 = kickY + lhH;
    hl.forEach((ln, k) => out.push(text(x + pad, headY0 + k * lhH, ln, headS)));
    const bl = wrapText(s.body, bodyS, w - pad * 2);
    if (bl.length > bodyMax) throw new Error(`card ${s.n} body wraps to ${bl.length} lines (max ${bodyMax}): "${s.body}"`);
    const lhB = bodyS.size + (bottom ? 1 : 2.5);
    const bodyY0 = headY0 + (hl.length - 1) * lhH + lhB + 2;
    // vertical-overlap gates: headline descender clears body cap-top;
    // body descender clears the WHY box (heroes) or the source line.
    const headLast = headY0 + (hl.length - 1) * lhH;
    if (headLast + 2.5 >= bodyY0 - bodyS.size * 0.7) throw new Error(`card ${s.n} headline/body overlap`);
    bl.forEach((ln, k) => out.push(text(x + pad, bodyY0 + k * lhB, ln, bodyS, BODY)));
    const bodyLast = bodyY0 + (bl.length - 1) * lhB;
    const srcY = y + h - 4;
    if (hero) {
      const whyTop = bodyLast + 6, whyH = 26;
      if (whyTop + whyH + 2 >= srcY - 5) throw new Error(`card ${s.n} WHY/source overlap`);
      const whyFull = `WHY IT MATTERS — ${s.why}`;
      const wl = wrapText(whyFull, S.why, w - pad * 2 - 14);
      if (wl.length > 2) throw new Error(`card ${s.n} WHY wraps to ${wl.length} lines`);
      out.push(`<rect x="${x + pad}" y="${whyTop}" width="${w - pad * 2}" height="${whyH}" fill="${WHYBG}"/>`);
      out.push(`<rect x="${x + pad}" y="${whyTop}" width="3" height="${whyH}" fill="${RED}"/>`);
      const prefix = "WHY IT MATTERS — ";
      const first = wl[0];
      const rest = first.startsWith(prefix) ? first.slice(prefix.length) : first;
      const tx0 = x + pad + 8;
      // The trailing space of the label is dropped by SVG/resvg
      // getBBox, so measure it as a separate space — otherwise the
      // sentence sticks to the em-dash ("WHY IT MATTERS —It…").
      // measureStr(" ") itself throws (getBBox is null for a
      // space-only string), so the space advance is measured as
      // "a a" − "aa" (DejaVu has no a-a kern pair, so the difference is
      // exactly one space advance in the label's bold font).
      const spaceW = measureStr("a a", S.whyLab) - measureStr("aa", S.whyLab);
      const labW = measureStr(prefix.trimEnd(), S.whyLab) + spaceW;
      out.push(`<text x="${tx0.toFixed(1)}" y="${(whyTop + 12).toFixed(1)}" font-family="${S.whyLab.family}" font-size="${S.whyLab.size}" font-weight="bold" fill="${RED}">${esc(prefix)}</text>`
        + `<text x="${(tx0 + labW).toFixed(1)}" y="${(whyTop + 12).toFixed(1)}" font-family="${S.why.family}" font-size="${S.why.size}" fill="${WHYTX}">${esc(rest)}</text>`);
      if (wl[1]) out.push(text(tx0, whyTop + 23, wl[1], S.why, WHYTX));
    } else {
      if (bodyLast + 2 >= srcY - 5) throw new Error(`card ${s.n} body/source overlap`);
    }
    // Source line is capped to the space left of the pill (never painted
    // under it): oneLine truncates with an ellipsis if it does not fit.
    const pillW = measureStr(TIER_WORD[s.tier], S.pill) + 10;
    const srcLine = oneLine(s.src, srcS, w - pad * 2 - pillW - 4);
    // Body-vs-pill gate: no body line may intersect the status pill
    // rect. A line's vertical span runs from its cap-top to its baseline
    // plus a descender allowance only when it has a descender letter.
    {
      const xPill = x + w - pad - pillW;
      const yPillTop = srcY - 10, yPillBot = srcY + 3;
      bl.forEach((ln, k) => {
        const base = bodyY0 + k * lhB;
        const top = base - bodyS.size * 0.75;
        const bot = base + (/[gjpqy]/.test(ln) ? bodyS.size * 0.25 : 0);
        const right = x + pad + measureStr(ln, bodyS);
        if (top < yPillBot && bot > yPillTop && right > xPill)
          throw new Error(`card ${s.n} body line ${k + 1} intersects the status pill`);
      });
    }
    if (srcLine !== s.src) srcTrunc.push(s.n);
    out.push(text(x + pad, srcY, srcLine, srcS, SRC));
    out.push(pill(x + w - pad, srcY, TIER_WORD[s.tier], s.tier));
  };
  // heroes (3 large): y172 h222, picture 78
  const leads = STORIES.filter((s) => s.kind === "lead");
  leads.forEach((s, i) => {
    const x = MX + i * (324 + 10);
    drawCard(s, x, 172, 324, 222, 78, 11, S.kickH, S.heroH, S.heroB, S.srcH, true, 2);
  });
  // middle row (4): y398 h148, picture 46
  const cards = STORIES.filter((s) => s.kind === "card");
  cards.slice(0, 4).forEach((s, i) => {
    const x = MX + i * (242 + 8);
    drawCard(s, x, 398, 242, 148, 46, 9, S.kickM, S.midH, S.midB, S.srcM, false, 2);
  });
  // bottom row (4): y550 h132, picture 40
  cards.slice(4).forEach((s, i) => {
    const x = MX + i * (242 + 8);
    drawCard(s, x, 550, 242, 132, 40, 8, S.kickB, S.botH, S.botB, S.srcM, false, 2);
  });
  // ---- map band (688-946): map left, REGIONS row under it, briefs right
  out.push(text(MX, 700, "WHERE IT HAPPENED · 11 PINS", S.mapH, NAVY));
  const pathOf = (poly) =>
    `M${poly.map(([lo, la]) => `${projX(lo).toFixed(1)},${projY(la).toFixed(1)}`).join(" L")} Z`;
  const landPath = LAND.filter((p) => p !== NEW_GUINEA).map(pathOf).join(" ");
  out.push(`<rect x="${MAP.x}" y="${MAP.y}" width="${MAP.w}" height="${MAP.h}" fill="#dce8dd"/>`);
  out.push(`<path d="${landPath}" fill="#ece5cf" stroke="#8a9a7a" stroke-width="0.7"/>`);
  out.push(`<path d="${pathOf(NEW_GUINEA)}" fill="#ece5cf" stroke="#7fa8c9" stroke-width="1.5"/>`);
  out.push(`<rect x="${MAP.x}" y="${MAP.y}" width="${MAP.w}" height="${MAP.h}" fill="none" stroke="#999" stroke-width="0.7"/>`);
  for (const s of pics) {
    if (!onLand(s.lon, s.lat)) throw new Error(`pin ${s.n} ${s.place} is off land (${s.lon},${s.lat})`);
  }
  const badges = layoutPins(pics);
  let minBadge = Infinity;
  for (let i = 0; i < badges.length; i++) for (let j = i + 1; j < badges.length; j++)
    minBadge = Math.min(minBadge, Math.hypot(badges[i].x - badges[j].x, badges[i].y - badges[j].y));
  if (minBadge < 20) {
    const dump = badges.map((b) => `${b.n}@${b.x.toFixed(1)},${b.y.toFixed(1)}${b.fixed ? "F" : ""}`).join(" ");
    throw new Error(`pin badges too close: min ${minBadge.toFixed(1)}px — ${dump}`);
  }
  for (const b of badges) {
    if (!badgeOnLand(b.x, b.y)) throw new Error(`badge ${b.n} centre not on land`);
  }
  for (const s of pics) {
    const b = badges.find((bb) => bb.n === s.n);
    const dx = projX(s.lon), dy = projY(s.lat);
    out.push(`<line x1="${dx.toFixed(1)}" y1="${dy.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="#333" stroke-width="0.8"/>`);
    out.push(`<circle cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="2.6" fill="#111" stroke="#fff" stroke-width="0.8"/>`);
    out.push(`<circle cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="7.5" fill="${RED}" stroke="#fff" stroke-width="1"/>`);
    out.push(text(b.x, b.y + 3.5, String(s.n), S.pin, "#fff", "middle"));
  }
  // REGIONS bars, one compact row under the map (our plus; rank 1 has none).
  const order = ["Europe", "Asia-Pacific", "Americas", "Middle East", "Africa", "Global"];
  const short = { Europe: "EUR", "Asia-Pacific": "APAC", Americas: "AMER", "Middle East": "ME", Africa: "AFR", Global: "GLOB" };
  let rx2 = MAP.x;
  order.forEach((r) => {
    const bw = (regions[r] || 0) * 3;
    out.push(text(rx2, 938, short[r], S.kpiL, BODY));
    out.push(`<rect x="${rx2 + 26}" y="930" width="${bw}" height="7" fill="${NAVY}"/>`);
    out.push(text(rx2 + 26 + bw + 4, 938, String(regions[r] || 0), S.kpiL, BODY));
    rx2 += 70;
  });
  // ---- briefs (688-946): 2 columns x 8 rows, 11px, max 2 lines each
  out.push(text(452, 700, "ALSO ON SUNDAY 6 DECEMBER — 16 MORE", S.mapH, NAVY));
  out.push(hline(452, MX + CW, 706, "#999", 0.7));
  const colW = 270;
  briefs.forEach((s, i) => {
    const col = Math.floor(i / 8), row = i % 8;
    const x = 452 + col * (colW + 16), y = 724 + row * 27.5;
    const lead = `${s.n}. ${s.place} — `;
    const full = lead + s.head;
    const wl = wrapText(full, S.brief, colW);
    if (wl.length > 2) throw new Error(`brief ${s.n} wraps to ${wl.length} lines: "${full}"`);
    const spaceWB = measureStr("a a", S.briefB) - measureStr("aa", S.briefB);
    const leadW = measureStr(lead.trimEnd(), S.briefB) + spaceWB;
    out.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-family="${S.briefB.family}" font-size="${S.briefB.size}" font-weight="bold" fill="${RED}">${esc(lead)}</text>`
      + `<text x="${(x + leadW).toFixed(1)}" y="${y.toFixed(1)}" font-family="${S.brief.family}" font-size="${S.brief.size}" fill="#111111">${esc(wl[0].slice(lead.length))}</text>`);
    if (wl[1]) out.push(text(x, y + 13.5, wl[1], S.brief, "#111111"));
  });
  // ---- footer (forest, 950-1024): DATE CHECK + legend + honesty window
  out.push(`<rect x="0" y="950" width="${W}" height="74" fill="${NAVY}"/>`);
  const footLines = [
    ["DATE CHECK — ", DATE_CHECK.out],
    ["", DATE_CHECK.out2],
    ["NOT YET — ", DATE_CHECK.notYet],
    ["PROOF — ", DATE_CHECK.proof],
    ["", DATE_CHECK.honest],
    ["", "SOURCES + FULL LEFT-OUT LIST IN SOURCES.md · NO VERIFIED SOUTH AMERICA STORY · 6 DECEMBER 2026"],
  ];
  footLines.forEach(([lab, txt], i) => {
    const y = 961 + i * 11;
    const full = lab + txt;
    const fl = wrapText(full, S.foot, MX + CW - MX);
    if (fl.length > 1) throw new Error(`footer line ${i + 1} wraps to ${fl.length} lines`);
    const spaceWF = measureStr("a a", S.footB) - measureStr("aa", S.footB);
    const labW = lab ? measureStr(lab.trimEnd(), S.footB) + spaceWF : 0;
    if (lab) out.push(text(MX, y, lab, S.footB, GOLD));
    out.push(text(MX + labW, y, txt, S.foot, "#ffffff"));
  });
  return {
    svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${out.join("")}</svg>`,
    regions, fields: fields.length, tierTally, minBadge, trunc: 0, truncNums: [], srcTrunc, crops,
  };
}

// ------------------------------------------------------------------ gates
function fail(msg) { console.error(`GATE FAIL: ${msg}`); process.exit(1); }
const leads = STORIES.filter((s) => s.kind === "lead");
const cards = STORIES.filter((s) => s.kind === "card");
const briefs = STORIES.filter((s) => s.kind === "brief");
if (STORIES.length !== 27) fail(`total ${STORIES.length} != 27`);
if (leads.length !== 3 || cards.length !== 8 || briefs.length !== 16)
  fail(`split ${leads.length}/${cards.length}/${briefs.length} != 3/8/16`);
STORIES.forEach((s, i) => { if (s.n !== i + 1) fail(`num gap at ${s.n}`); if (!s.src) fail(`story ${s.n} has no source`); });
for (const k of KPI) {
  const needle = k.match || k.v;
  const hit = STORIES.some((s) => `${s.head} ${s.body || ""}`.includes(needle));
  if (!hit) fail(`KPI "${k.v}" appears in no story`);
}
// Region split counted from the verified story set:
// Europe 5 (York, Ukraine, La Liga, PL, Rome) · Asia-Pacific 10
// (Delhi, Adelaide, Canberra, Japan, Ladakh, Singapore, Chennai,
// Tirupati, Manila, Perth) · Americas 4 (New York, Nashville,
// Vandenberg, CFP) · Middle East 6 (Jerusalem, Yas Marina, Gaza City,
// Riyadh, Doha, Jerusalem FTA) · Africa 1 (Banjul) · Global 1 (Bitcoin).
const EXPECT_REGIONS = { Europe: 5, "Asia-Pacific": 10, Americas: 4, "Middle East": 6, Africa: 1, Global: 1 };
const page = buildPage();
for (const [r, c] of Object.entries(EXPECT_REGIONS)) {
  if (page.regions[r] !== c) fail(`region ${r}: ${page.regions[r]} != ${c}`);
}
const regionTotal = Object.values(page.regions).reduce((a, b) => a + b, 0);
if (regionTotal !== 27) fail(`region total ${regionTotal} != 27`);
// Scene overflow report: every scene's gated objects must clear the box
// edge by >= 1px (gate() inside sceneInner already throws on any
// violation; this asserts the report itself is complete and clean).
for (const rep of SCENE_REPORT) {
  if (rep.minMargin === null || rep.minMargin < 1) fail(`scene ${rep.key}: min margin ${rep.minMargin}`);
}

const svg = page.svg;
mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "page.svg"), svg);
writeFileSync(join(OUT, "scene-report.json"), JSON.stringify(SCENE_REPORT, null, 2));
writeFileSync(join(OUT, "crops.json"), JSON.stringify(page.crops, null, 2));
const png = new Resvg(svg, {
  font: FONT_OPTS,
  fitTo: { mode: "width", value: 1024 },
}).render().asPng();
writeFileSync(join(ROOT, "entry.png"), png);
const sha = createHash("sha256").update(png).digest("hex");
console.log(`entry.png ${png.length} bytes sha256 ${sha}`);
console.log(`regions ${JSON.stringify(page.regions)} fields ${page.fields} tiers ${JSON.stringify(page.tierTally)}`);
console.log(`min badge distance ${page.minBadge.toFixed(1)}px, briefs truncated ${page.trunc}${page.trunc ? ` (${page.truncNums.join(",")})` : ""}, sources truncated ${page.srcTrunc.join(",") || "none"}`);
if (page.srcTrunc.length > 2) fail(`sources truncated: ${page.srcTrunc.join(",")}`);
console.log(`scenes: ${SCENE_REPORT.map((r) => `${r.key}:${r.minMargin}px/${r.objects}obj`).join(" ")}`);
if (png.length > 1048576) fail(`entry.png ${png.length} bytes exceeds 1 MiB`);
