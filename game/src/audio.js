// Sunny Acres — sound. Every effect is synthesized with WebAudio:
// no audio files, no network, and silence when audio is unavailable.
export function createSfx(isMuted) {
  let ac = null;
  function beep(freq, dur, type, vol) {
    if (isMuted()) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const o = ac.createOscillator(), g = ac.createGain();
      o.type = type || 'sine';
      o.frequency.value = freq;
      g.gain.setValueAtTime(vol || 0.08, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
      o.connect(g);
      g.connect(ac.destination);
      o.start();
      o.stop(ac.currentTime + dur);
    } catch (e) { /* audio unavailable — the game still plays */ }
  }
  const later = (fn, ms) => setTimeout(fn, ms);
  return {
    plant: () => beep(520, 0.12, 'triangle', 0.09),
    water: () => { beep(300, 0.15, 'sine', 0.07); later(() => beep(420, 0.12, 'sine', 0.06), 90); },
    harvest: () => { beep(660, 0.1, 'triangle', 0.09); later(() => beep(880, 0.14, 'triangle', 0.09), 90); },
    coin: () => { beep(990, 0.08, 'square', 0.05); later(() => beep(1320, 0.16, 'square', 0.05), 80); },
    bad: () => beep(180, 0.25, 'sawtooth', 0.06),
    day: () => { beep(440, 0.1, 'sine', 0.07); later(() => beep(554, 0.1, 'sine', 0.07), 100); later(() => beep(659, 0.16, 'sine', 0.07), 200); },
  };
}
