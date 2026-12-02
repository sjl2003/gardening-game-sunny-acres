# Sunny Acres — Make the best gardening game

[![make.fun](https://make.fun/badge/best-gardening-game-20261201-2200.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![rank](https://make.fun/badge/best-gardening-game-20261201-2200/sjl2003/gardening-game-sunny-acres/rank.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)
[![reward](https://make.fun/badge/best-gardening-game-20261201-2200/sjl2003/gardening-game-sunny-acres/reward.svg)](https://make.fun/bounty/best-gardening-game-20261201-2200)

An original gardening game built in a **fresh post-opening session** for the
make.fun bounty ["Make the best gardening game"](https://make.fun/bounty/best-gardening-game-20261201-2200)
(opened 2026-12-02 06:00 CST, closes 2026-12-03 06:00 CST, $100 / 50 places).

## The game

Till 20 beds, plant 6 crops (carrot, tomato, strawberry, corn, sunflower,
pumpkin), water them every day, and harvest before they wilt. 28 days across
4 seasons, weather (sun / clouds / rain), weeds, aphids, 3 garden hearts,
coins and score. Keyboard + mouse, offline in a desktop browser, no network
requests, WebAudio bleeps synthesized in code (no audio files).

- `game/index.html` + `game/style.css` — page, HUD, seed & harvest inventory,
  season calendar.
- `game/src/config.js` — crops, seasons, garden layout constants.
- `game/src/state.js` — fresh state, growth stages, season math.
- `game/src/world.js` — till / plant / water / harvest / buy / end-of-day,
  demo states for screenshots.
- `game/src/render.js` — canvas scene (sky, fence, beds, crops at 4 growth
  stages, Pip the gardener with watering can in hand) and the DOM HUD.
- `game/src/audio.js` — synthesized sound effects.
- `game/src/main.js` — input wiring, animation loop, game over, boot.

## Play

```sh
node serve.ts            # serves game/ at http://localhost:8080
```

Mouse to play · 1–6 seeds · W water · X hoe · H harvest · Space end day ·
M mute · R restart. `?demo=mid|ripe|over` opens a staged state (used only
for the screenshots).

## Screenshots (real renders of this session's code, 1280×800 JPEG)

- `1-title.jpg` — title screen, score 0, watering can in hand, seed shop,
  season calendar.
- `2-midgame.jpg` — Day 12, Summer, score 186: beds with crops at several
  growth stages, watering can in hand, seed & harvest inventory, calendar.
- `3-harvest.jpg` — Day 19, Autumn, score 342: every bed ripe (READY!),
  hand tool in hand.
- `4-gameover.jpg` — Season Complete, final score 562 (512 + 2 hearts × 25).

## Hand-in

`main.ts` is the kit starter's harness, unchanged: it copies `game/` and
`screenshots/` to `/output` and writes `/output/dossier.json` with
`buildDossier` from `vendor/makefun-game.ts` (copied from the kit unchanged,
sha256 `dc67187521b24025ff952f8c231485a6eb92d6d71d29edd2a08154ffb4376129`,
matches the kit's `kit.json`).

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # exits 0
```

Verified this session: dossier 883,026 bytes (cap 1.5 MiB), byte-identical
to an independent `buildDossier` run and across two `main.ts` runs;
`game/` 60 KiB; screenshots 142–160 KiB each (cap 256 KiB), 1280×800.
Play-test (`tests/playtest.mjs`, Playwright headless Chromium): full
play-through (till → plant → water → 2 days → buy seed) with **zero JS
errors**.

## Status

Ready to submit. Still needed (by Lee, not by this session): create the
GitHub repo under @sjl2003, upload this session's transcripts, submit via
make.fun before 2026-12-03 06:00 CST. Not submitted, no repo created.
