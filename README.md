# THE WORLD IN ONE DAY — 6 December 2026

[![make.fun · news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/meongs123/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/meongs123/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261206)

**Sunday, 6 December 2026 · 27 stories · 11 picture stories — ALL dated 6 Dec (UTC)**

> Built 6 Dec 2026 ~09:40–10:00 UTC from the VERIFIED research only
> (`research-20261206-round2.md` §4 + `research-20261206.md` Round 1).
> Freeze 09:39 UTC: F1, CFP bracket, La Liga + PL results, Gambia
> result and the Eisenkot outcome all land after the freeze — framed
> as SCHEDULED, never as results. Iran tankers stays DROPPED
> (coordinator decision). No verified South America story exists —
> none invented.

One image that sums up 6 December 2026's world news, following the
live rank-1 format of news-image-20261205 (99.096%): forest masthead
with one giant serif date → THE DAY IN UTC strip → 6-stat numbers
strip → hero row of 3 large cards → 4 medium → 4 small → map + briefs
side by side → forest DATE CHECK footer. Identical card anatomy ×11
(picture with data badge → red kicker → serif headline → body →
WHY IT MATTERS on heroes → source + status pill); red numbered discs
1–11 mirror red pins on the map; serif reserved for headlines only.
Regions bars stay as our plus; Forest Ledger palette stays; hero
headlines stay bigger than rank 1's.

## Palette "Forest Ledger" (modern, not classic-newspaper dull)

Cool paper `#f6f4ec` · deep forest `#123524` · gold `#d9a441` · white
cards · burnt-orange accent `#c2401f` · ink `#1a1a1a` · body `#333333` ·
WHY IT MATTERS bg `#eef3ea` · pills: CONFIRMED emerald `#1e7a46` ·
REPORTED slate `#55677a` · CLAIM amber `#e65100` · TODAY purple
`#7b1fa2` · FORECAST ochre `#b45309` · map ground `#dce8dd`, land
`#ece5cf`. WCAG-AA verified (forest on white 13.46:1, accent on white
5.19:1).

## How it is built

`tools/render.mjs` is a single-file monolith (Node 22): story data +
layout + 11 drawn scenes + locator map + render. It rasterises with the
repo's own vendored `@resvg/resvg-js` 2.6.2 and bundled Liberation /
DejaVu fonts — no network, no clock, no randomness. `main.ts` (repo
root, standard library only) only validates the committed `entry.png`
and copies it to the output directory.

```sh
node tools/render.mjs        # writes entry.png (1024x1024, <= 1 MiB)
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Entry

- `entry.png`: 336,506 bytes, sha256
  `d03a00dec7954aa26b2dad95843c0bf825af6cf244ac07fccd2fe8c857ebd480`
  (1024×1024, RGBA 8-bit, ≤ 1 MiB).
- Determinism: `tools/render.mjs` run 2× into the same tree →
  byte-identical (same sha256 both runs) — verified before any submit
  claim.
- Map: all 11 pin dots verified on land (point-in-polygon); numbered
  badges min 21.9 px apart, badge centres on land. Jerusalem + Gaza
  City dots coincide (70 km apart at this scale); badges 1 + 10
  separate them, as the footer states.
- Overflow gate: every scene primitive's bbox is asserted inside its
  picture box (build fails on any overflow); each picture band is also
  clip-path clipped; all 11 boxes pixel-checked (edge rows/columns
  single-colour). Sky objects are drawn small and never touch a box
  border — box rule is CONTAINMENT, not size: bold objects may fill
  their box as long as they stay fully inside it.
- Regions (counted from the page): Europe 5 · Asia-Pacific 10 ·
  Americas 4 · Middle East 6 · Africa 1 · Global 1 = 27. Fields: 17.
  Picture tally: 2 CONFIRMED · 1 OFFICIAL · 2 REPORTED · 6 SCHEDULED.
- KPI strip (verbatim): 27–27 Yashar/Likud seats · 7 states set to
  ratify quota · 32 OneWeb satellites launch · Level 3 severe-storm
  risk · 40°C+ Australia heat · £312,500 snooker winner's prize.

## Date honesty

27/27 items dated Sunday 6 December 2026 (UTC). Results still pending
at the research cut are framed as "today / scheduled", never as
results. The footer states what was deliberately left out (5 Dec and
earlier events) and what had not happened yet. Every story's source is
named on the page; the full list is in `SOURCES.md`.

## Known differences

- Fonts: Georgia is not bundled — Liberation Serif substitutes for
  headlines (narrower, lighter); Liberation Sans is metric-compatible
  with Arial. No font downloads.
- The map is a coarse, stylised equirectangular locator: coastlines are
  simplified, but every pin dot and badge disc is verified against the
  same outlines, so no pin sits in the sea.
- A GLOBAL story has NO map pin — a global market cannot be pinned to
  one coast, so it is marked with a red disc in the regions legend
  under the map.
