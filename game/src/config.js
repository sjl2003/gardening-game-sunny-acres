// Sunny Acres — crop, season and garden constants.
// One file, one job: everything the other modules agree on lives here.
export const CROPS = {
  carrot:     { name: 'Carrot',     emoji: '🥕', cost: 2, sell: 6,  days: 3, color: '#ff8c42', leaf: '#3e9b4f' },
  tomato:     { name: 'Tomato',     emoji: '🍅', cost: 3, sell: 9,  days: 4, color: '#e63946', leaf: '#2e7d32' },
  strawberry: { name: 'Strawberry', emoji: '🍓', cost: 4, sell: 12, days: 4, color: '#ff4d6d', leaf: '#2e7d32' },
  corn:       { name: 'Corn',       emoji: '🌽', cost: 4, sell: 13, days: 5, color: '#ffd60a', leaf: '#4c9a2a' },
  sunflower:  { name: 'Sunflower',  emoji: '🌻', cost: 5, sell: 16, days: 5, color: '#ffb703', leaf: '#2e7d32' },
  pumpkin:    { name: 'Pumpkin',    emoji: '🎃', cost: 6, sell: 20, days: 6, color: '#fb8500', leaf: '#2e7d32' },
};
export const CROP_KEYS = ['carrot', 'tomato', 'strawberry', 'corn', 'sunflower', 'pumpkin'];

export const SEASONS = [
  { name: 'Spring', icon: '🌸', sky: ['#bfe8ff', '#e8f9e3'], soil: '#7a5230' },
  { name: 'Summer', icon: '☀️', sky: ['#8fd3ff', '#fff3c4'], soil: '#8a5a33' },
  { name: 'Autumn', icon: '🍂', sky: ['#ffd9a0', '#ffe9c9'], soil: '#7c4a26' },
  { name: 'Winter', icon: '❄️', sky: ['#dfe9f5', '#f4f8ff'], soil: '#6b4a30' },
];
export const DAYS_PER_SEASON = 7;
export const TOTAL_DAYS = 28;
export const ROWS = 4;
export const COLS = 5;

// Garden canvas is 900 x 560; beds are laid out 5 across, 4 down.
export function plotXY(i) {
  const col = i % COLS, row = Math.floor(i / COLS);
  return { x: 150 + col * 150, y: 150 + row * 105, w: 128, h: 84 };
}

export const WEATHERS = ['sunny', 'cloudy', 'rainy'];
export function weatherLabel(w) {
  return w === 'rainy' ? '🌧️ Rainy' : w === 'cloudy' ? '⛅ Cloudy' : '☀️ Sunny';
}
export function weatherIcon(w) {
  return w === 'rainy' ? '🌧️' : w === 'cloudy' ? '⛅' : '☀️';
}
