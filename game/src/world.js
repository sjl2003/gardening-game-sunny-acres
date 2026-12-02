// Sunny Acres — the gardening itself: tilling, planting, watering,
// harvesting, buying seeds, and what happens when a day ends.
// Every function takes the state and a `ui` bundle { msg, render, sfx,
// gameOver } so this module never touches the DOM itself.
import { CROPS, CROP_KEYS, SEASONS, TOTAL_DAYS, WEATHERS } from './config.js';
import { cropStage, seasonIndex, dayName } from './state.js';

export function tillPlot(S, i, ui) {
  const p = S.plots[i];
  if (p.weed) {
    p.weed = false;
    ui.sfx.plant();
    ui.msg('Weed pulled out. Now till the bed with the hoe.');
    ui.render();
    return;
  }
  if (p.tilled) { ui.msg('That bed is already tilled. Plant a seed!'); return; }
  p.tilled = true;
  p.water = 40;
  ui.sfx.plant();
  ui.msg('Bed tilled and ready. Pick a seed and plant it!');
  ui.render();
}

export function plantSeed(S, i, key, ui) {
  const p = S.plots[i];
  if (!p.tilled) { ui.msg('Till the bed with the hoe first!'); ui.sfx.bad(); return; }
  if (p.crop) { ui.msg('Something is already growing here.'); return; }
  if (p.weed) { ui.msg('Pull the weed first (click it with the hoe).'); ui.sfx.bad(); return; }
  if ((S.seeds[key] || 0) <= 0) { ui.msg('Out of ' + CROPS[key].name + ' seeds — buy more in the seed shop!'); ui.sfx.bad(); return; }
  S.seeds[key]--;
  p.crop = key;
  p.growth = 0;
  p.water = Math.max(p.water, 50);
  p.dryDays = 0;
  S.planted++;
  S.score += 2;
  ui.sfx.plant();
  ui.msg(CROPS[key].emoji + ' ' + CROPS[key].name + ' planted! Keep it watered and it will be ready in ' + CROPS[key].days + ' days.');
  ui.render();
}

export function waterPlot(S, i, ui) {
  const p = S.plots[i];
  if (!p.tilled) { ui.msg('Water the tilled beds — dry soil grows nothing. Till a bed first!'); return; }
  p.water = 100;
  p.dryDays = 0;
  S.watered++;
  ui.spawnDrops(i);
  ui.sfx.water();
  ui.msg('💧 Splish splash! Bed watered. ' + (p.crop ? CROPS[p.crop].name + ' is happy.' : 'Soil is nice and damp.'));
  ui.render();
}

export function harvestPlot(S, i, ui) {
  const p = S.plots[i];
  if (p.pest) {
    p.pest = false;
    ui.sfx.harvest();
    ui.msg('🐛 Aphid shooed away! The crop is safe.');
    ui.render();
    return;
  }
  if (p.weed) {
    p.weed = false;
    ui.sfx.plant();
    ui.msg('Weed pulled. The bed can breathe again.');
    ui.render();
    return;
  }
  if (!p.crop) { ui.msg('Nothing to harvest here yet.'); return; }
  if (cropStage(p) < 3) { ui.msg(CROPS[p.crop].name + ' is still growing — stage ' + (cropStage(p) + 1) + ' of 4. Water it!'); return; }
  const c = CROPS[p.crop];
  S.coins += c.sell;
  S.earned += c.sell;
  S.harvests++;
  S.score += c.sell + 10;
  ui.spawnSparkles(i);
  ui.sfx.harvest();
  setTimeout(ui.sfx.coin, 120);
  ui.msg('🎉 Harvested a ' + c.name + '! Sold for ' + c.sell + ' coins. (+' + (c.sell + 10) + ' score)');
  p.crop = null;
  p.growth = 0;
  p.water = 40;
  ui.render();
}

export function clickPlot(S, i, ui) {
  if (!S.started || S.over) return;
  if (S.tool === 'hoe') return tillPlot(S, i, ui);
  if (S.tool === 'water') return waterPlot(S, i, ui);
  if (S.tool === 'hand') return harvestPlot(S, i, ui);
  if (S.tool.startsWith('seed:')) return plantSeed(S, i, S.tool.slice(5), ui);
}

export function buySeed(S, key, ui) {
  const c = CROPS[key];
  if (S.coins < c.cost) { ui.msg('Not enough coins for ' + c.name + ' seeds (' + c.cost + ' coins). Harvest something first!'); ui.sfx.bad(); return; }
  S.coins -= c.cost;
  S.seeds[key] = (S.seeds[key] || 0) + 1;
  ui.sfx.coin();
  ui.msg('Bought 1 ' + c.name + ' seed for ' + c.cost + ' coins. Seeds in bag: ' + S.seeds[key] + '.');
  ui.render();
}

export function endDay(S, ui) {
  if (!S.started || S.over) return;
  if (S.weather === 'rainy') {
    S.plots.forEach((p) => { if (p.tilled) p.water = 100; });
  }
  let wilted = 0, grew = 0, newWeeds = 0;
  S.plots.forEach((p) => {
    if (p.crop) {
      if (p.water > 20 && !p.weed) { p.growth += 1; grew++; }
      p.water = Math.max(0, p.water - 45);
      if (p.water <= 20) p.dryDays++;
      else p.dryDays = 0;
      if (p.dryDays >= 2) {
        p.crop = null;
        p.growth = 0;
        wilted++;
        S.hearts = Math.max(0, S.hearts - 1);
      } else if (cropStage(p) === 3 && Math.random() < 0.18) {
        p.pest = true;
      }
    } else if (p.tilled && Math.random() < 0.22 && !p.weed) {
      p.weed = true;
      newWeeds++;
    }
  });
  S.day++;
  if (S.hearts <= 0) return ui.gameOver(false, 'Your garden wilted away…');
  if (S.day > TOTAL_DAYS) return ui.gameOver(true, 'The season is complete!');
  S.season = seasonIndex(S.day);
  S.weather = S.forecast[0];
  S.forecast = [S.forecast[1], S.forecast[2], WEATHERS[Math.floor(Math.random() * 3)]];
  ui.sfx.day();
  const bits = [];
  if (S.weather === 'rainy') bits.push('🌧️ Rain watered every bed for free!');
  if (grew) bits.push(grew + ' crop' + (grew > 1 ? 's' : '') + ' grew.');
  if (wilted) bits.push('🥀 ' + wilted + ' crop' + (wilted > 1 ? 's' : '') + ' wilted from thirst! −1 ❤');
  if (newWeeds) bits.push('🌿 ' + newWeeds + ' weed' + (newWeeds > 1 ? 's' : '') + ' sprouted.');
  ui.msg('☀️ ' + dayName(S) + ' — ' + SEASONS[S.season].name + '. ' + (bits.join(' ') || 'A quiet morning in the garden.'));
  ui.render();
}

// Demo states, used only to take real screenshots of the game's own code.
export function applyDemo(S, mode, ui) {
  S.started = true;
  ui.hideTitle();
  if (mode === 'mid') {
    S.day = 12; S.season = 1; S.coins = 47; S.score = 186; S.harvests = 9; S.planted = 14; S.watered = 22;
    S.weather = 'sunny'; S.forecast = ['cloudy', 'rainy', 'sunny'];
    S.tool = 'water';
    const plan = [
      ['tomato', 4, 90], ['carrot', 3, 80], ['sunflower', 2, 70], ['pumpkin', 1, 60], ['strawberry', 4, 85],
      ['corn', 3, 75], ['carrot', 2, 55], ['tomato', 4, 90], ['strawberry', 0, 60], ['sunflower', 4, 80],
      ['pumpkin', 2, 50], ['corn', 4, 85], ['carrot', 3, 70], ['tomato', 1, 45], ['strawberry', 3, 90],
      [null, 0, 0], ['carrot', 1, 40], [null, 0, 0], ['sunflower', 2, 65], ['tomato', 3, 75],
    ];
    S.plots.forEach((p, i) => {
      const [crop, growth, water] = plan[i];
      p.tilled = true; p.crop = crop; p.growth = growth; p.water = water;
    });
    S.plots[7].weed = true;
    S.plots[13].pest = true;
    S.seeds = { carrot: 4, tomato: 3, strawberry: 2, corn: 2, sunflower: 2, pumpkin: 1 };
    ui.msg('💧 Watering can in hand — Day 12, Summer! The tomatoes are ripe, the sunflowers are blooming. Water the thirsty beds!');
  } else if (mode === 'ripe') {
    S.day = 19; S.season = 2; S.coins = 83; S.score = 342; S.harvests = 21; S.planted = 26; S.watered = 41;
    S.weather = 'cloudy'; S.forecast = ['rainy', 'sunny', 'sunny'];
    S.tool = 'hand';
    const plan = [
      ['pumpkin', 6, 80], ['sunflower', 5, 75], ['tomato', 4, 85], ['corn', 5, 70], ['strawberry', 4, 90],
      ['carrot', 3, 80], ['pumpkin', 6, 85], ['tomato', 4, 80], ['corn', 5, 75], ['sunflower', 5, 90],
      ['strawberry', 4, 85], ['carrot', 3, 70], ['pumpkin', 6, 80], ['tomato', 4, 90], ['corn', 5, 75],
      ['sunflower', 5, 80], ['carrot', 3, 85], ['strawberry', 4, 80], ['pumpkin', 6, 90], ['tomato', 4, 75],
    ];
    S.plots.forEach((p, i) => { const [crop, growth, water] = plan[i]; p.tilled = true; p.crop = crop; p.growth = growth; p.water = water; });
    S.seeds = { carrot: 5, tomato: 4, strawberry: 3, corn: 3, sunflower: 2, pumpkin: 2 };
    ui.msg('🎉 Harvest time! Everything is ripe — click the golden crops with your hand to collect them!');
  } else if (mode === 'over') {
    S.day = 28; S.season = 3; S.coins = 124; S.score = 512; S.harvests = 34; S.planted = 41; S.watered = 63; S.earned = 412; S.hearts = 2;
    S.weather = 'sunny'; S.tool = 'hand';
    S.plots.forEach((p, i) => { p.tilled = true; p.crop = CROP_KEYS[i % 6]; p.growth = CROPS[p.crop].days; p.water = 60; });
    ui.gameOver(true, 'The season is complete!');
    ui.msg('🌻 Season complete! Final score: ' + S.score + '.');
  }
  ui.render();
}
