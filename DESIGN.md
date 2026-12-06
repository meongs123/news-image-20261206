# DESIGN.md — news-image-20261206: THE BAR

## The entry

One image, 1024×1024, ≤ 1 MiB, that sums up Sunday 6 December 2026's
world news so a viewer who missed the day can tell what happened from
the image alone. Judge: z-ai/glm-5.3-flash, pairwise, no news feed, no
day told — it judges by what the image itself shows. Criteria, in
order: (1) one day's news, names that day; (2) selection + breadth
across regions and fields; (3) reads — each story clear from its
picture + short labels, nothing self-contradictory, implausible or
known-false; (4) faithful — as reported, no hype, no speculation as
fact; (5) craft — one clear composition, cleanly drawn, legible at
about 300 px across, no smears, artefacts or garbled text.

## THE BAR (standing, from the winners recipe + 20261205 lessons)

- **27 stories, no filler, rank-1 format:** 3 leads + 8 picture cards
  + 16 briefs, ALL dated 6 Dec (UTC). Region split counted from the
  set, stated in the footer. Borderline 5 Dec events marked UPDATE,
  never claimed as 6 Dec. (The user's draft has 12 main + 21 "also" =
  33 items — the coordinator confirms the final 27 from verified
  research; the draft's story text is UNVERIFIED.)
- **Numbers stay in:** briefs are never shortened by dropping a figure,
  a percentage, or an UPDATE suffix.
- **6 KPI, verbatim:** the key-numbers strip carries the day's six
  sharpest figures, exactly as sourced, and the README repeats them
  verbatim — checked by QC against the page. Every KPI value is
  gate-checked to appear in some story's headline/body.
- **Illustrations are scene art, not geometry:** 11 detailed, layered,
  textured illustrations (one per picture story), downsampled to ~2×
  displayed size. Plain geometric game art is permanently banned. At
  300 px the picture must still read: masthead date, 6 KPI values,
  11 headlines, 11 pins as separate dots.
- **Map pins on land, separated:** every pin centre inside a land
  polygon (point-in-polygon), min centre distance ≥ 2r + 3 px. A GLOBAL
  story gets a red disc in the regions legend, never a pin glued to a
  coast. Europe + US clusters spread, checked on the 300 px downscale.
- **DATE CHECK footer:** what was deliberately left out (wrong-date
  events, unverified/dropped stories, not-yet-happened events) is stated
  on the page. SOURCES.md must agree with the page word for word.
- **Proof tags honest:** C/R/T/F per story from source strength;
  default REPORTED when in doubt; nothing inflated to OFFICIAL/CONFIRMED.
  Tally counted from the page, stated in the footer.
- **Fonts:** Georgia → Liberation Serif (narrower/lighter — disclosed,
  never claimed "near-identical" without qualification); Arial →
  Liberation Sans (metric-compatible). No font downloads.
- **Determinism:** no network/clock/randomness; fixed zlib level 9;
  render 2× byte-identical before any submit claim. `main.ts` is a
  validator + copier (stdlib only), never a renderer.
- **Kit gate first:** kit check runs on the final commit BEFORE any
  submit decision. thinking_reproduces ≥ 30% authored / ≤ 40% unwritten
  is a hard gate — the build session must author its lines in its own
  post-opening session; do not paste scaffold lines in and call them
  authored, and do not re-type 20261205 lines.
- **Disclosure before submit:** known defects + their judging cost are
  stated to the user BEFORE submit is executed. No submit without fresh
  user approval. Force_Last: the last submission before the deadline
  is the final entry — never re-submit without fresh approval.

## Layout (rank-1 format, from 20261205)

Masthead 0–100 (navy, serif date 48 px) · THE DAY IN UTC strip ·
KPI strip (6 boxes) · heroes (3 leads) · 4 medium + 4 small cards ·
map + briefs side by side (map 420 wide, briefs 2 cols × 8 rows at
11 px) · footer (DATE CHECK + tallies). Paper background #f6f4ec,
forest #123524, burnt-orange accent #c2401f, gold #d9a441. Data badge
inside EVERY picture (11/11). Box rule = CONTAINMENT, not size: hero
objects may be bold and fill their box; the inset/clipPath gates are
never weakened. Results pending at the research cut are framed as
"today / scheduled", never as results.

## Scaffold note (6 Dec ~16:30 WIB)

Setup only: `tools/render.mjs` is a skeleton (empty STORIES/KPI/
DATE_CHECK, placeholder `sceneInner`, map TODO, skeleton `buildPage`
rendering masthead + placeholder text). It parses and fails at the
27-story gate by design (`GATE FAIL: total 0 != 27`) until the build
session fills verified data and authors scenes + map + layout. The
vendored toolchain (fonts + @resvg/resvg-js 2.6.2 + package.json) is
copied from the 20261205 v2 repo; `main.ts` is the v2 validator
adapted for 20261206 (header dates only). No 20261205 story data was
copied into this repo.
