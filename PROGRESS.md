# PROGRESS.md — news-image-20261206

## SCAFFOLD (6 Dec 2026 ~16:30 WIB) — setup only, NO entry built

- Competition facts fetched live (`competition.json`, `kit.json`,
  `quota.json` in the workdir): open 6 Dec 07:00 WIB, entries close
  **8 Dec 2026 07:00 WIB**, final phase 8 Dec 07:00–15:00 WIB, fee $0,
  pot $100 / 50 places, 8,196 submissions already at ~16:27 WIB.
- Kit downloaded fresh: `news-image-20261206-kit.tar.gz` (9,000,781 B),
  tarball sha256 matches the server header `x-kit-sha256` /
  `x-kit-tarball-sha256` (`1d90ae79…`); all 11 manifest files verify
  against kit.json (hashes + sizes); inner kit.json identical to the
  fetched one. bundle_sha256 `1f29b77e…` matches competition.json.
  Kit level LIVE **138** (`x-makefun-kit-served-level: 138`,
  ~16:27 WIB — up from 137 at 14:46 WIB).
  NEW harness `harness@d63320ec…` + NEW scorer `scorer@395e99b9…`
  (program@ unchanged `cdad4017…`). NOT kit 129 from 20261205.
- RULES.txt + competition.yaml read fully and diffed vs 20261205:
  only date/day changes + Superbot witnessing wording + opencode
  provider-name clause + per-competition escrow addresses + resolve
  22 Dec / hard 4 Mar 2027. Transcript gate UNCHANGED
  (thinking_in_window / reproduces ≥30% authored, ≤40% unwritten /
  revised ≥2 writes / turns ≥5 / run record required).
- Repo scaffolded in `repo/`: `main.ts` (v2 validator, dates adapted),
  `tools/render.mjs` skeleton (parses OK, fails at the 27-story gate
  by design — `GATE FAIL: total 0 != 27`), vendored fonts +
  @resvg/resvg-js 2.6.2 + package.json, LICENSE (MIT, meongs123),
  README.md / SOURCES.md / DESIGN.md (templates). No 20261205 story
  data copied in.
- BLOCKED on: verified research (in progress, coordinator). The build
  session must fill STORIES/KPI/DATE_CHECK from verified research
  only, author scenes + map + full buildPage in its own post-opening
  session (transcript gate), then render 2× byte-identical, run the
  kit check on the final commit, and hand off for QC/Red Team.
- Submit chain (for later, NOT executed): file-only bundle,
  `--mcp none --provider meta --effort default`, entry_signature via
  `--keypair ~/workspace/makefun/makefun-keypair.json` (payout wallet
  7xF3…cg2y), fresh user ACC required. NEVER submit from this task.

## BUILD (6 Dec 2026 ~09:40–10:05 UTC) — entry built, committed, pushed

- Renderer authored in the build session from the VERIFIED research
  only (Round 2 §4 + Round 1 full bodies): `tools/render.mjs`
  rewritten — 27 stories (3 leads + 8 cards + 16 briefs), 6 KPI,
  UTC strip, DATE CHECK, 11 new drawn scenes, hand-drawn locator
  map (own coastlines), full buildPage. No story text from the user's
  HTML draft; Iran tankers stays DROPPED.
- Freeze 09:39 UTC: F1 (13:00 UTC), CFP bracket (17:00 UTC), La Liga
  + PL Sunday results, Gambia result (Sunday night), Eisenkot
  deadline outcome (21:59 UTC) all land AFTER the build — every one
  framed SCHEDULED/today, never as a result. US 23/5 trading labelled
  Sunday (US), 9pm ET. Bitcoin "near $44,000" (Sunday), NOT
  "below $42,000" (Friday).
- Render: `entry.png` 336,506 bytes, sha256
  `d03a00dec7954aa26b2dad95843c0bf825af6cf244ac07fccd2fe8c857ebd480`,
  1024×1024 RGBA 8-bit. Rendered 2× byte-identical (determinism
  verified). `main.ts` gate passes
  (`MAKEFUN_OUTPUT_DIR=out node main.ts` → copy verified).
- Gates all pass: 27 total, split 3/8/16, regions Europe 5 ·
  Asia-Pacific 10 · Americas 4 · Middle East 6 · Africa 1 · Global 1
  (= 27), fields 17, picture tally 2 CONFIRMED · 1 OFFICIAL ·
  2 REPORTED · 6 SCHEDULED, min badge distance 21.9 px, 0 briefs /
  0 sources truncated, all 11 scenes min margin ≥ 1 px.
- Map fixes during build: Eurasia outline reworked so the Yas Marina
  pin (54.6, 24.47) tests on land (UAE coast raised + Dubai/Musandam
  bulge); badge overrides for the Levant pair (1 Jerusalem → Syria,
  10 Gaza → Sinai), Yas Marina (→ Saudi), Banjul, Vandenberg,
  Adelaide/Canberra (south-coast pushes land in the sea) and
  Nashville (New York's badge would be pushed into the Atlantic).
- Scene fixes after crop inspection: storm funnel redrawn as a proper
  tapered funnel; quota "33%" moved clear of the "7 STATES" badge;
  eisenkot moon moved off the dome; gambia sun moved off the marble;
  heat "40°C+" and albanese "2028" lifted off the bottom edge.
- Visual QC: full page + 300 px downscale + all 11 picture crops
  inspected. Masthead date, 6 KPI values, 11 headlines and 11 pins
  read at 300 px.
- Repo created public: https://github.com/meongs123/news-image-20261206
  (owner meongs123, same as 20261205). Commit
  `67072f0d75995ca0adf679734c6a178ccfa92bea` ("news-image-20261206:
  THE WORLD IN ONE DAY — Sunday 6 December 2026, 27 stories"),
  pushed to main. `.makefun/owner.json` payout wallet
  7xF3VspVJX1NnX4iQJsVY2ufEAQ1VVAXwZGwn133cg2y (same as 20261205).
- SOURCES.md rewritten to agree with the page word for word (proof
  tags + tally counted from the page; full 39-item left-out list).
  README.md updated with the real entry sha/size, regions, KPI.
- Known defects (disclose before any submit): (1) Jerusalem + Gaza
  City dots coincide on the map (70 km apart at this scale) — badges
  1 + 10 separate them; footer states it. (2) No verified South
  America story exists in either research round — none invented;
  footer + SOURCES.md state it. (3) All five freeze outcomes were
  still pending at build time — if a later refresh fills them in,
  the entry must be re-rendered and re-committed; this commit frames
  them as scheduled only.
## FIX D1–D3 (6 Dec 2026 ~17:45 WIB) — QC conditional-pass defects fixed, re-rendered, re-QC PASS

- User ACC "Acc semua" 17:38 WIB (WhatsApp) covering the blocked fix
  step (renderer + main.ts gate + git commit) after a security notice
  (execution-risk) blocked the first fixer attempt. A fresh notice
  landed on this fixer's read/exec results; proceeding under that same
  fresh user approval for this exact step.
- D1: deleted the redundant in-scene "2028" text in the albanese
  picture (the MAY 2028 data badge already states it); badge now
  clean, no clipping.
- D2: regions bar step made dynamic — step = 26 + bar width + 4 +
  measured count width + 12 px gap (was fixed 70 px); "10AMER" now
  reads "10 AMER" with a clear gap; row total ~368 px, fits the
  420 px map width.
- D3: stocks chart polyline shortened to a single rising segment
  L(76,36,88,24) + arrowhead, clear of the "23/5" text (was crossing
  the "2").
- Re-render: entry.png 334,888 bytes, sha256
  `a82e404fff47f00ab69138d661062ce4df7b75563e0d0d82a3259039dabc919e`,
  1024×1024 RGBA 8-bit. Rendered 2× byte-identical (determinism
  verified). `main.ts` gate passes
  (`MAKEFUN_OUTPUT_DIR=out node main.ts` → copy verified, sha matches).
- Gates all pass (unchanged): 27 total, regions Europe 5 ·
  Asia-Pacific 10 · Americas 4 · Middle East 6 · Africa 1 · Global 1,
  fields 17, tiers 2 CONFIRMED · 6 SCHEDULED · 2 REPORTED · 1 OFFICIAL,
  min badge distance 21.9 px, briefs/sources truncated 0, all 11
  scenes min margin ≥ 1 px.
- Re-QC PASS (this session): pic 8 crop (D1), regions row (D2), pic 3
  crop (D3) all visually verified fixed at 2× zoom; 300 px downscale
  reads (masthead, 6 KPI, 11 headlines, 11 pins).
- Next (NOT done here): kit check on the final commit, Red Team
  review, then submit only on fresh user ACC. NEVER submit from this
  task.
