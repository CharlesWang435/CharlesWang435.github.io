// FluoroScan. There is no CAD of the whole device: the model was made from photos. Light, timing and drift are drawn.
import { story, ease, ramp } from './engine.js';
function setup({ T, add, beam, paint }) {
  const blue = [], red = []; for (let i = 0; i < 12; i++) { const a = (i + .5) / 12 * 2 * Math.PI, x = Math.cos(a), z = Math.sin(a); if (z > .3) continue; blue.push(beam([[x * .052, .190, z * .052], [x * .016, .021, z * .016]], .0030, '#4c7dff', .5)); }
  for (let i = 0; i < 5; i++) { const x = -.018 + i * .009; red.push(beam([[x, .022, -.004], [x * .12, .224, -.002]], .0020, '#ff4a3a', .8)); }
  return { cut: ['box', 'lid', 'led-plate', 'holder', 'bracket', 'lens', 'filter'], at: 0, apply(n) { for (const b of blue) b.set(n.blue || 0, n.lit || 0); for (const b of red) b.set(n.red || 0, n.lit || 0); } };
}
const steps = [
  { layer: 'price', dur: 4, draw(l, t) { const k = ease(t); l.querySelector('#bA').style.width = 100 * k + '%'; l.querySelector('#bB').style.width = 10 * k + '%'; } },
  { cam: [8, 10, .88, 0, .140, 0], dur: 7, pose(P, t) { P.cut(ramp(t, 0, .25)); P.num('lit', 1); P.num('blue', ramp(t, .25, .5)); P.num('red', ramp(t, .5, .85)); P.glow('led-plate', .2 * ramp(t, .2, .3)); }, tags: [{ at: 'camera', text: 'Camera', dx: 130, dy: -20 }, { at: 'filter', text: '680/720 nm filter', dx: 200, dy: -30, hot: true }, { at: [-.05, .188, -.01], text: '450 nm LEDs', dx: -190, dy: -30 }, { at: 'leaf', text: 'Leaf', dx: -190, dy: 40 }] },
  { layer: 'leds', dur: 4 },
  { cam: t => [28 + 20 * t, 14, 1.62, 0, .235, 0], dur: 8, out: 1.2, tagsAt: .5, pose(P, t) { P.apart(ramp(t, 0, .7)); }, tags: [{ at: 'camera', text: 'Camera and lens', dx: 120, dy: -20 }, { at: 'led-plate', text: 'LED ring', dx: 160, dy: 0, hot: true }, { at: 'box', text: 'Light-tight box', dx: -170, dy: 0 }, { at: 'leaf', text: 'Leaf under glass', dx: -160, dy: 30 }, { at: 'holder', text: 'Tray', dx: 160, dy: 40, wide: true }] },
  { layer: 'clock', dur: 6, still: .56, draw(l, t) { const x = 110 + 630 * t; l.querySelector('#now').setAttribute('d', `M${x} 20V300`); } },
  { layer: 'wipes', dur: 4 },
  { layer: 'warm', dur: 5, draw(l, t) { l.querySelector('#dr').style.strokeDashoffset = 1 - t; } },
  { layer: 'walk', dur: 9, draw(l, t) { l.querySelectorAll('.wait3 > div').forEach((d, i) => { const k = Math.min(1, Math.max(0, t * 3.05 - i)); d.querySelector('u').style.width = Math.min(1, k / .9) * 100 + '%'; d.classList.toggle('ok', k > .93); }); } },
];
story({ steps, model: 'fluo', setup });
