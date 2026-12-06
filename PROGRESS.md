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
