# DOSSIER — Sunny Acres (fresh post-opening session)

Session: 2026-12-02, started after the competition opened (2026-12-01
22:00 UTC / 2026-12-02 06:00 CST). This is the session that built this
entry; the pre-opening draft in `../gardening-game/` (built 2026-12-01
23:43, before opening) was **not** submitted and its files were not copied
in as source — the game code below was written fresh in this session, using
the draft only as a design reference (same concept, mechanics and crop
numbers). The kit's RULES.txt states a session that began before the
opening cannot be entered (`thinking_in_window`), so this rebuild exists.

## What this session did, in order

1. Verified the bounty page live: "Make the best gardening game", open,
   $100 / 50 places (1st $20), ends Dec 3 06:00 CST (Dec 2 22:00 UTC).
   Brief unchanged: beds with crops at several growth stages, a watering
   can in hand, a seed and harvest inventory, and the season's calendar on
   screen; AI judge ranks pairwise on screenshots + source outline.
2. Read the kit's RULES.txt (fresh-session rule confirmed, lines 6/110/214)
   and the kit's `starter/` layout. Copied `vendor/makefun-game.ts` from
   the already-downloaded kit (`../gardening-game/kit/`, bundle digest
   `dad04717…`) unchanged; sha256
   `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129` matches
   the kit's `kit.json` (and is identical to the arcade kit's vendor file).
3. Wrote the game fresh in this session (see README.md for the module map):
   `game/index.html`, `game/style.css`, `game/src/{config,state,world,
   render,audio,main}.js`. `main.ts`, `serve.ts` and `LICENSE` are the kit
   starter's, unchanged (the kit's documented starting point: "Start from
   starter/").
4. Wrote `tests/playtest.mjs` fresh in this session. Two environment
   findings, both verified by experiment:
   - The Hatch-sandboxed Chrome cannot see the workspace over `file://`
     (ERR_FILE_NOT_FOUND) or reach a loopback HTTP server
     (ERR_CONNECTION_REFUSED).
   - Playwright's own headless-shell Chromium
     (`~/.cache/ms-playwright/chromium_headless_shell-1255/…`) **can** see
     the workspace over `file://`, and with
     `--allow-file-access-from-files` the game's ES modules load with zero
     errors. The play-test uses that setup; the shipped game itself is
     unchanged by it (it also serves fine over `node serve.ts`).
5. Play-test: title → start → till 3 beds → plant carrots → water → end
   day twice → buy a seed, all with zero JS errors; then demo states
   `?demo=mid|ripe|over` for the screenshots. Scores: play-through Day 3
   score 6; mid Day 12 Summer 186; ripe Day 19 Autumn 342; game over
   Day 28 Winter final 562 (512 + 2 hearts × 25).
6. Visually inspected all 4 screenshots against the brief's criteria:
   beds at several growth stages ✓, watering can in hand (Pip holds the
   green can; "In hand: 💧 Watering Can" in the HUD) ✓, seed & harvest
   inventory ✓, season calendar on screen ✓. Minor cosmetic notes only:
   the "Pip the Gardener" label sits close to the canvas bottom edge, and
   a READY! tag overlaps the game-over overlay text in shot 4 — both
   readable, left as-is.
7. Dossier build: `MAKEFUN_OUTPUT_DIR=out node main.ts` exits 0;
   dossier.json 883,026 bytes (cap 1.5 MiB), 4 images; byte-identical
   across two `main.ts` runs and byte-identical (Buffer comparison) to an
   independent `buildDossier` run on a fresh copy. (An earlier string
   `===` comparison read false at the same byte length; re-checking with
   Buffers and with Python confirmed the files are byte-identical —
   the string comparison was the artifact, not the dossier.)
   `game/` 60 KiB, no network references; screenshots 142–160 KiB each
   (cap 256 KiB), 1280×800 JPEG.

## Files (this folder)

- `main.ts`, `serve.ts`, `LICENSE` (MIT, kit starter's)
- `vendor/makefun-game.ts` (kit, unchanged, sha256 above)
- `game/` — index.html, style.css, src/*.js (8 source files, 42,999 bytes)
- `screenshots/` — 1-title.jpg, 2-midgame.jpg, 3-harvest.jpg, 4-gameover.jpg
- `shots.json`, `README.md`, `DOSSIER.md` (this file)
- `tests/playtest.mjs`, `tests/launch-chrome.sh` (dev harness; Playwright
  1.49.1, install with `npm install` in tests/ — node_modules not shipped)

## CLI init / anchor (thinking_fresh)

The kit CLI init was **not** run in this session, and no anchor line was
printed. Per the kit's own RULES.txt (line 126 / Transcript gate):
for an entry uploaded as a source bundle, the `thinking_fresh` check
"skips as a note: the entry is not rejected, and its reward, if it
places, is paid as any other" when the anchor is absent. Same finding as
the arcade rebuild. If the submission route turns out to need the anchor,
run the kit init in a recorded session first and re-check — do not
fabricate an anchor line.

## What remains (needs Lee)

1. Create a GitHub repo under @sjl2003 with this folder's contents
   (created after the opening; one commit).
2. Upload **this session's** transcripts with the submission.
3. Submit via make.fun before Dec 3, 06:00 CST.
