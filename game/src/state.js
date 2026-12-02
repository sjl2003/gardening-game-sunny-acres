// Sunny Acres — game state: what a fresh garden looks like, and the
// small pure helpers (growth stage, season) every module uses.
import { CROPS, DAYS_PER_SEASON, ROWS, COLS } from './config.js';

export function freshState() {
  const plots = [];
  for (let i = 0; i < ROWS * COLS; i++) {
    plots.push({ tilled: false, crop: null, growth: 0, water: 0, weed: false, pest: false, dryDays: 0 });
  }
  return {
    started: false, over: false,
    day: 1, season: 0, coins: 30, score: 0,
    hearts: 3, harvests: 0, earned: 0, planted: 0, watered: 0,
    seeds: { carrot: 3, tomato: 2, strawberry: 2, corn: 1, sunflower: 1, pumpkin: 1 },
    tool: 'water', // 'water' | 'hoe' | 'hand' | 'seed:<key>'
    weather: 'sunny',
    forecast: ['sunny', 'cloudy', 'rainy'],
    plots,
    msg: 'Welcome to Sunny Acres! Till a bed with the hoe, plant a seed, water it.',
    muted: false,
  };
}

// Growth stage of a plot's crop: 0 seeds, 1 sprout, 2 growing, 3 ripe; -1 none.
export function cropStage(plot) {
  if (!plot.crop) return -1;
  const frac = plot.growth / CROPS[plot.crop].days;
  if (frac >= 1) return 3;
  if (frac >= 0.66) return 2;
  if (frac >= 0.33) return 1;
  return 0;
}

export function seasonIndex(day) {
  return Math.floor((day - 1) / DAYS_PER_SEASON);
}

export function dayName(state) {
  return 'Day ' + state.day + ' / ' + 28;
}

export function toolLabel(state) {
  if (state.tool === 'water') return '💧 Watering Can';
  if (state.tool === 'hoe') return '⛏️ Hoe';
  if (state.tool === 'hand') return '✋ Hand (harvest)';
  const c = CROPS[state.tool.slice(5)];
  return c ? c.emoji + ' ' + c.name + ' Seeds' : '💧 Watering Can';
}
