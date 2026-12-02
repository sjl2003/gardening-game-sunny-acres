// Sunny Acres — wiring: input, buttons, the animation loop, game over,
// and boot (including ?demo= states for real screenshots of this code).
import { CROPS, CROP_KEYS, plotXY } from './config.js';
import { freshState, toolLabel } from './state.js';
import { createSfx } from './audio.js';
import { clickPlot, buySeed, endDay, applyDemo } from './world.js';
import { drawScene, renderHUD, spawnDrops, spawnSparkles } from './render.js';

const $ = (id) => document.getElementById(id);
const canvas = $('garden');
const ctx = canvas.getContext('2d');

const S = freshState();
const sfx = createSfx(() => S.muted);

function setMsg(t) { S.msg = t; $('msg').textContent = t; }

const ui = {
  msg: setMsg,
  render,
  sfx,
  spawnDrops,
  spawnSparkles,
  hideTitle: () => $('titleScreen').classList.add('hidden'),
  gameOver: (finished, reason) => showGameOver(finished, reason),
};

function showGameOver(finished, reason) {
  S.over = true;
  const bonus = S.hearts * 25;
  S.score += bonus;
  $('finalScore').textContent = S.score;
  $('finalStats').textContent =
    '🌻 ' + S.harvests + ' harvests  •  🪙 ' + S.earned + ' coins earned  •  🌱 ' +
    S.planted + ' seeds planted  •  💧 ' + S.watered + ' waterings  •  ❤ ' + S.hearts +
    ' garden health left  •  Season bonus +' + bonus;
  $('overTitle').textContent = finished ? '🌻 Season Complete!' : '🥀 Garden Over';
  $('overReason').textContent = reason + ' Final score: ' + S.score + '.';
  $('overScreen').classList.remove('hidden');
  sfx.day();
  render();
}

function render() {
  renderHUD(S, (key) => {
    S.tool = 'seed:' + key;
    sfx.plant();
    setMsg(CROPS[key].emoji + ' ' + CROPS[key].name + ' seeds in hand — click a tilled bed to plant. (' + CROPS[key].days + ' days to grow, sells for ' + CROPS[key].sell + ' coins)');
    render();
  }, (key) => buySeed(S, key, ui));
}

function pickTool(tool, label) {
  S.tool = tool;
  setMsg(label);
  render();
}

canvas.addEventListener('click', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * canvas.width / r.width;
  const y = (e.clientY - r.top) * canvas.height / r.height;
  for (let i = 0; i < S.plots.length; i++) {
    const b = plotXY(i);
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { clickPlot(S, i, ui); return; }
  }
});
canvas.addEventListener('mousemove', (e) => {
  const r = canvas.getBoundingClientRect();
  const x = (e.clientX - r.left) * canvas.width / r.width;
  const y = (e.clientY - r.top) * canvas.height / r.height;
  let hit = false;
  for (let i = 0; i < S.plots.length; i++) {
    const b = plotXY(i);
    if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) { hit = true; break; }
  }
  canvas.style.cursor = hit ? 'pointer' : 'default';
});

document.addEventListener('keydown', (e) => {
  if (e.key === ' ') { e.preventDefault(); endDay(S, ui); return; }
  if (e.key === 'm' || e.key === 'M') { S.muted = !S.muted; setMsg(S.muted ? '🔇 Sound off.' : '🔊 Sound on.'); render(); return; }
  if (e.key === 'r' || e.key === 'R') { location.reload(); return; }
  if (e.key === 'w' || e.key === 'W') { pickTool('water', '💧 Watering can in hand — click a bed to water it.'); return; }
  if (e.key === 'x' || e.key === 'X') { pickTool('hoe', '⛏️ Hoe in hand — click a grassy bed to till it.'); return; }
  if (e.key === 'h' || e.key === 'H') { pickTool('hand', '✋ Hand in hand — click a ripe crop to harvest it.'); return; }
  const n = parseInt(e.key, 10);
  if (n >= 1 && n <= 6) {
    const key = CROP_KEYS[n - 1];
    pickTool('seed:' + key, CROPS[key].emoji + ' ' + CROPS[key].name + ' seeds in hand — click a tilled bed to plant.');
  }
});

$('tool-water').onclick = () => pickTool('water', '💧 Watering can in hand — click a bed to water it.');
$('tool-hoe').onclick = () => pickTool('hoe', '⛏️ Hoe in hand — click a grassy bed to till it.');
$('tool-hand').onclick = () => pickTool('hand', '✋ Hand in hand — click a ripe crop to harvest it.');
$('endDayBtn').onclick = () => endDay(S, ui);
$('muteBtn').onclick = () => {
  S.muted = !S.muted;
  $('muteBtn').textContent = S.muted ? '🔇 Muted' : '🔊 Sound';
  render();
};
$('startBtn').onclick = () => {
  S.started = true;
  $('titleScreen').classList.add('hidden');
  setMsg('Day 1 — Spring! Till a bed with the hoe (X), plant seeds (1–6), water with the can (W).');
  sfx.day();
  render();
};
$('againBtn').onclick = () => location.reload();
$('helpBtn').onclick = () => {
  setMsg('How to play: 1) Hoe (X) tills a bed. 2) Pick seeds (1–6) and click a tilled bed. 3) Water (W) every day. 4) Hand (H) harvests ripe crops. Space = end day. Crops dry out if not watered — 2 dry days and they wilt! Rain waters everything for free. 28 days, 4 seasons. Good luck!');
};

function loop(t) {
  drawScene(ctx, canvas, S, t);
  requestAnimationFrame(loop);
}

// Boot: render the HUD, apply a demo state if asked (?demo=mid|ripe|over),
// then start the animation loop.
(function boot() {
  const q = new URLSearchParams(location.search);
  const demo = q.get('demo');
  render();
  if (demo) applyDemo(S, demo, ui);
  requestAnimationFrame(loop);
})();

// Expose the tool label for the play-test's "in hand" check.
window.__sunnyAcres = { state: S, toolLabel: () => toolLabel(S) };
