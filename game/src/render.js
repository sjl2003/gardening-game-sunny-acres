// Sunny Acres — everything you see: the canvas garden scene and the
// DOM HUD (score, coins, hearts, calendar, seed shop, tool buttons).
import { CROPS, CROP_KEYS, SEASONS, TOTAL_DAYS, DAYS_PER_SEASON, plotXY } from './config.js';
import { cropStage, dayName, toolLabel } from './state.js';
import { weatherLabel } from './config.js';

const $ = (id) => document.getElementById(id);

// ---------- particles (water drops, harvest sparkles, butterflies) ----------
export const particles = { drops: [], sparks: [] };
const flies = Array.from({ length: 3 }, (_, k) => ({ x: 150 + k * 260, y: 90 + k * 40, t: Math.random() * 10 }));

export function spawnDrops(i) {
  const c = plotXY(i);
  for (let k = 0; k < 14; k++) particles.drops.push({ x: c.x + 14 + Math.random() * (c.w - 28), y: c.y - 10, vy: 2 + Math.random() * 3, life: 30 });
}
export function spawnSparkles(i) {
  const c = plotXY(i);
  for (let k = 0; k < 16; k++) particles.sparks.push({ x: c.x + c.w / 2, y: c.y + c.h / 2, vx: (Math.random() - 0.5) * 4, vy: -1 - Math.random() * 3, life: 40 });
}

// ---------- one crop plant, drawn at its growth stage ----------
function drawCrop(ctx, p, cx, baseY, t) {
  const c = CROPS[p.crop];
  const st = cropStage(p);
  ctx.save();
  ctx.translate(cx, baseY);
  if (st === 0) {
    ctx.fillStyle = '#5d3a1a';
    ctx.beginPath(); ctx.ellipse(0, -4, 16, 5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.color;
    [-8, 0, 8].forEach((x) => { ctx.beginPath(); ctx.arc(x, -6, 3, 0, Math.PI * 2); ctx.fill(); });
  } else if (st === 1) {
    ctx.strokeStyle = c.leaf; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-4, -14, -12, -18); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4, -14, 12, -18); ctx.stroke();
    ctx.fillStyle = c.leaf;
    ctx.beginPath(); ctx.ellipse(-12, -19, 8, 4, -0.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, -19, 8, 4, 0.5, 0, Math.PI * 2); ctx.fill();
  } else if (st === 2) {
    ctx.strokeStyle = '#2f7d32'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(3, -22, 0, -38); ctx.stroke();
    ctx.fillStyle = c.leaf;
    for (let k = -1; k <= 1; k++) {
      ctx.beginPath(); ctx.ellipse(k * 13, -26 + Math.abs(k) * 4, 11, 6, k * 0.5, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    drawRipe(ctx, p, c);
    if (Math.sin(t / 300 + cx) > 0.6) {
      ctx.fillStyle = 'rgba(255,255,180,0.95)';
      ctx.beginPath(); ctx.arc(18, -44, 3, 0, Math.PI * 2); ctx.fill();
    }
  }
  if (p.water <= 20 && p.crop) {
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 20px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('💧', 26, -30);
  }
  ctx.restore();
}

function drawRipe(ctx, p, c) {
  if (p.crop === 'sunflower') {
    ctx.strokeStyle = '#2f7d32'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(4, -30, 0, -52); ctx.stroke();
    ctx.fillStyle = '#7a4a21'; ctx.beginPath(); ctx.arc(0, -58, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffcf3f';
    for (let k = 0; k < 10; k++) {
      const a = (k / 10) * Math.PI * 2;
      ctx.beginPath(); ctx.ellipse(Math.cos(a) * 17, -58 + Math.sin(a) * 17, 8, 4, a, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#5b3a1a'; ctx.beginPath(); ctx.arc(0, -58, 8, 0, Math.PI * 2); ctx.fill();
  } else if (p.crop === 'corn') {
    ctx.strokeStyle = '#2f7d32'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -52); ctx.stroke();
    ctx.fillStyle = c.leaf;
    ctx.beginPath(); ctx.ellipse(-12, -30, 13, 5, -0.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(12, -36, 13, 5, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffd60a'; ctx.beginPath(); ctx.ellipse(0, -34, 7, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff3b0'; ctx.fillRect(-2, -46, 4, 22);
  } else if (p.crop === 'pumpkin') {
    ctx.strokeStyle = '#2f7d32'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-16, -8, -26, -4); ctx.moveTo(0, 0); ctx.quadraticCurveTo(16, -8, 26, -4); ctx.stroke();
    ctx.fillStyle = c.color; ctx.beginPath(); ctx.ellipse(0, -14, 20, 14, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#e36414'; ctx.lineWidth = 2;
    [-8, 0, 8].forEach((x) => { ctx.beginPath(); ctx.moveTo(x, -27); ctx.quadraticCurveTo(x + 2, -14, x, -2); ctx.stroke(); });
    ctx.fillStyle = '#2f7d32'; ctx.fillRect(-2, -30, 4, 6);
  } else if (p.crop === 'carrot') {
    ctx.fillStyle = c.leaf;
    ctx.beginPath(); ctx.ellipse(-8, -22, 7, 12, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0, -26, 7, 13, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(8, -22, 7, 12, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.color;
    ctx.beginPath(); ctx.moveTo(-9, -12); ctx.lineTo(9, -12); ctx.lineTo(0, 2); ctx.closePath(); ctx.fill();
  } else if (p.crop === 'tomato' || p.crop === 'strawberry') {
    ctx.fillStyle = c.leaf;
    ctx.beginPath(); ctx.arc(-10, -12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(10, -12, 12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(0, -20, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.color;
    if (p.crop === 'tomato') {
      [[-12, -14], [10, -12], [0, -26]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 6.5, 0, Math.PI * 2); ctx.fill(); });
    } else {
      [[-12, -8], [11, -8], [0, -14]].forEach(([x, y]) => {
        ctx.beginPath(); ctx.moveTo(x, y + 5); ctx.quadraticCurveTo(x - 6, y - 3, x, y - 6); ctx.quadraticCurveTo(x + 6, y - 3, x, y + 5); ctx.fill();
      });
    }
  }
}

// ---------- Pip the gardener, watering can in hand ----------
function drawGardener(ctx, S, t) {
  const bob = Math.sin(t / 400) * 2;
  const gx = 62, gy = 470 + bob;
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath(); ctx.ellipse(gx, 500, 34, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a90d9';
  ctx.beginPath(); ctx.roundRect(gx - 18, gy - 6, 36, 52, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffd93b'; ctx.fillRect(gx - 18, gy + 14, 36, 6);
  ctx.fillStyle = '#ffcf9e'; ctx.beginPath(); ctx.arc(gx, gy - 26, 17, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f4d35e'; ctx.beginPath(); ctx.ellipse(gx, gy - 34, 26, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e9b949'; ctx.beginPath(); ctx.arc(gx, gy - 36, 13, Math.PI, 0); ctx.fill();
  ctx.fillStyle = '#222';
  ctx.beginPath(); ctx.arc(gx - 6, gy - 26, 2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(gx + 6, gy - 26, 2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#a34a28'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(gx, gy - 20, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.strokeStyle = '#4a90d9'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(gx + 16, gy + 6); ctx.lineTo(gx + 34, gy + 16); ctx.stroke();
  if (S.tool === 'water') {
    ctx.fillStyle = '#7fb069';
    ctx.beginPath(); ctx.roundRect(gx + 28, gy + 6, 26, 20, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5c8a4d'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(gx + 54, gy + 12); ctx.lineTo(gx + 68, gy + 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx + 70, gy + 0, 5, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx + 28, gy + 12, 8, Math.PI / 2, Math.PI * 1.5); ctx.stroke();
  } else if (S.tool === 'hoe') {
    ctx.strokeStyle = '#8b5e34'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(gx + 34, gy + 16); ctx.lineTo(gx + 52, gy - 8); ctx.stroke();
    ctx.fillStyle = '#9aa0a6'; ctx.fillRect(gx + 48, gy - 16, 12, 10);
  } else {
    ctx.fillStyle = '#fff';
    ctx.font = '16px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('✋', gx + 38, gy + 22);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath(); ctx.roundRect(gx - 34, gy + 56, 68, 20, 10, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#4a6741'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
  ctx.fillText('🌱 Pip the Gardener', gx, gy + 70);
  ctx.restore();
}

// ---------- the whole garden scene ----------
export function drawScene(ctx, canvas, S, t) {
  const W = canvas.width, H = canvas.height;
  const sky = SEASONS[S.season].sky;
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, sky[0]); g.addColorStop(0.55, sky[1]); g.addColorStop(0.56, '#8fce6e'); g.addColorStop(1, '#6db35a');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#ffd93b';
  ctx.beginPath(); ctx.arc(820, 62, 34, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,217,59,0.35)';
  ctx.beginPath(); ctx.arc(820, 62, 48 + Math.sin(t / 600) * 4, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  [[180, 60, 1], [520, 40, 0.7], [700, 110, 0.8]].forEach(([x, y, s], k) => {
    const cx = ((x + t * 0.008 * (k + 1)) % (W + 160)) - 80;
    ctx.beginPath(); ctx.ellipse(cx, y, 42 * s, 16 * s, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(cx + 26 * s, y + 4, 30 * s, 13 * s, 0, 0, Math.PI * 2); ctx.fill();
  });
  ctx.fillStyle = '#a9805a';
  ctx.fillRect(0, 96, W, 8); ctx.fillRect(0, 122, W, 8);
  for (let x = 20; x < W; x += 52) ctx.fillRect(x, 88, 10, 52);
  flies.forEach((f) => {
    f.t += 0.02;
    const x = f.x + Math.sin(f.t * 1.3) * 30, y = f.y + Math.cos(f.t * 1.7) * 14;
    const flap = Math.sin(t / 90 + f.x) * 0.6;
    ctx.fillStyle = '#ff8fab';
    ctx.save(); ctx.translate(x, y); ctx.scale(1 + flap * 0.4, 1);
    ctx.beginPath(); ctx.ellipse(-4, 0, 5, 7, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(4, 0, 5, 7, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  });
  S.plots.forEach((p, i) => {
    const { x, y, w, h } = plotXY(i);
    ctx.fillStyle = p.tilled ? SEASONS[S.season].soil : '#9aa578';
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 12, 0, Math.PI * 2); ctx.fill();
    if (!p.tilled) {
      ctx.fillStyle = '#7d915f';
      ctx.font = '26px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('🌿', x + w / 2, y + h / 2 + 9);
    } else {
      ctx.strokeStyle = 'rgba(0,0,0,0.18)'; ctx.lineWidth = 2;
      for (let r = 1; r <= 3; r++) { ctx.beginPath(); ctx.moveTo(x + 10, y + r * h / 4); ctx.lineTo(x + w - 10, y + r * h / 4); ctx.stroke(); }
      ctx.fillStyle = 'rgba(0,0,0,0.25)';
      ctx.beginPath(); ctx.roundRect(x + 8, y + h - 12, w - 16, 6, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = p.water > 20 ? '#4db2ff' : '#ff9f43';
      ctx.beginPath(); ctx.roundRect(x + 8, y + h - 12, (w - 16) * p.water / 100, 6, 3, 0, Math.PI * 2); ctx.fill();
      if (p.crop) drawCrop(ctx, p, x + w / 2, y + h - 18, t);
      if (p.weed) {
        ctx.fillStyle = '#2f6b2f'; ctx.font = '22px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('🌿', x + 18, y + 26);
        ctx.fillStyle = '#fff'; ctx.font = 'bold 10px sans-serif';
        ctx.fillText('WEED!', x + w - 26, y + 22);
      }
      if (p.pest) {
        ctx.fillStyle = '#222'; ctx.font = '18px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('🐛', x + w - 20, y + 30);
      }
      if (p.crop && cropStage(p) === 3) {
        ctx.fillStyle = '#fff8d6'; ctx.font = 'bold 11px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText('READY!', x + w / 2, y + 16);
      }
    }
  });
  drawGardener(ctx, S, t);
  if (S.weather === 'rainy') {
    ctx.strokeStyle = 'rgba(120,170,255,0.7)'; ctx.lineWidth = 2;
    for (let k = 0; k < 40; k++) {
      const rx = (k * 97 + t * 0.35) % W, ry = (k * 53 + t * 0.9) % 140;
      ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 4, ry + 12); ctx.stroke();
    }
  }
  particles.drops = particles.drops.filter((d) => d.life-- > 0);
  particles.drops.forEach((d) => { d.y += d.vy; ctx.fillStyle = 'rgba(80,180,255,0.9)'; ctx.beginPath(); ctx.arc(d.x, d.y, 3, 0, Math.PI * 2); ctx.fill(); });
  particles.sparks = particles.sparks.filter((s) => s.life-- > 0);
  particles.sparks.forEach((s) => { s.x += s.vx; s.y += s.vy; ctx.fillStyle = 'rgba(255,215,0,0.95)'; ctx.beginPath(); ctx.arc(s.x, s.y, 3.5, 0, Math.PI * 2); ctx.fill(); });
  if (!S.started) {
    ctx.fillStyle = 'rgba(20,60,30,0.45)'; ctx.fillRect(0, 0, W, H);
  }
}

// ---------- the DOM HUD ----------
export function renderHUD(S, onSeedClick, onBuySeed) {
  $('score').textContent = S.score;
  $('coins').textContent = '🪙 ' + S.coins;
  $('hearts').textContent = '❤'.repeat(S.hearts) + '🤍'.repeat(3 - S.hearts);
  $('dayLabel').textContent = dayName(S);
  $('seasonLabel').textContent = SEASONS[S.season].icon + ' ' + SEASONS[S.season].name + ' ' + (S.season + 1) + '/4';
  $('weatherLabel').textContent = weatherLabel(S.weather);
  $('inHand').textContent = toolLabel(S);
  $('msg').textContent = S.msg;
  const shop = $('seedShop');
  shop.innerHTML = '';
  CROP_KEYS.forEach((key, idx) => {
    const c = CROPS[key];
    const b = document.createElement('button');
    b.className = 'seed' + (S.tool === 'seed:' + key ? ' selected' : '');
    b.innerHTML = '<span class="se">' + c.emoji + '</span><span class="sn">' + c.name + '</span>' +
      '<span class="sp">🪙' + c.cost + ' · ' + c.days + 'd · sells ' + c.sell + '</span>' +
      '<span class="sc">in bag: <b>' + (S.seeds[key] || 0) + '</b></span>' +
      '<span class="buy" data-buy="' + key + '">+ Buy</span>';
    b.title = 'Click to plant (or press ' + (idx + 1) + '), + Buy to buy one';
    b.onclick = (e) => {
      if (e.target.dataset.buy) { onBuySeed(key); return; }
      onSeedClick(key);
    };
    shop.appendChild(b);
  });
  [['water', 'W'], ['hoe', 'X'], ['hand', 'H']].forEach(([t, k]) => {
    const el = $('tool-' + t);
    el.classList.toggle('selected', S.tool === t);
    el.querySelector('.k').textContent = k;
  });
  const cal = $('calendar');
  cal.innerHTML = '';
  for (let d = 1; d <= TOTAL_DAYS; d++) {
    const s = Math.floor((d - 1) / DAYS_PER_SEASON);
    const cell = document.createElement('div');
    cell.className = 'cal-day s' + s + (d === S.day ? ' today' : '') + (d < S.day ? ' past' : '');
    cell.textContent = d;
    cell.title = SEASONS[s].name + ' — Day ' + d;
    cal.appendChild(cell);
  }
  $('forecast').textContent = 'Forecast: ' +
    S.forecast.map((w, i) => {
      const d = S.day + i + 1;
      if (d > TOTAL_DAYS) return 'Season done 🌻';
      return 'Day ' + d + ' ' + (w === 'rainy' ? '🌧️' : w === 'cloudy' ? '⛅' : '☀️');
    }).join('  ·  ');
  $('goalLine').textContent = 'Goal: harvest as much as you can in 28 days!  🌻 ' + S.harvests + ' harvested  •  🌱 ' + S.planted + ' planted';
}
