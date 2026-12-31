// Runs one story: which card is being read, the clock of its animation, the controls, and the pictures and drawings on the stage.
// The 3D part (stage3d.js and the model) is fetched separately, so the text and the drawings work before it arrives, and without it.
// story({ steps, model, setup, files }): one entry of steps per card, in order:
//   dur     seconds its animation takes           cam   [turn, height (degrees), distance, x, y, z] of the 3D view
//   layer   id of the drawing or picture shown    over  true: the drawing lies over the 3D view instead of replacing it
//   pose(P, t, time)  where the parts are at t (0..1), see stage3d.js      draw(element, t)  what the drawing shows at t
//   live    true: something keeps turning, so the view goes on after t has reached 1
//   tags    [{ at: part name or [x, y, z], text, dx, dy, hot, wide }] names with a line, dx/dy in pixels. wide: only on wide windows
//   wire(root)  buttons of its own on a drawing
//   still   the moment shown with "less motion" (1 if left out)
// Two ways to see it: the quick version (class "quick" on <html>) keeps the cards with data-quick, their seconds, in one place and plays them by itself.
// The full story is all cards, one screen each, and follows the scrolling. A link to a step opens the full story.
export async function story({ steps, model, setup, files = {}, wire }) {
  if (globalThis.PROCESS) return PROCESS.take({ steps, model, setup, files, wire }); // on the bench process.js plays them
  wire?.(document);
  const $ = q => document.querySelector(q), stage = $('.stage'), cards = [...document.querySelectorAll('.beat')], links = [...document.querySelectorAll('.chap a')], layers = [...stage.querySelectorAll('.layer')], bar = $('#scrub'), go = $('#go'), all = $('#all'), prev = $('#prev'), next = $('#next'), kind = $('.kind span');
  const calm = matchMedia('(prefers-reduced-motion: reduce)'), narrow = matchMedia('(max-width: 940px), (max-aspect-ratio: 1/1)'), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  let i = -1, t = 0, run = true, auto = false, rest = 0, S = null, raf = 0, last = 0, seen = true, shown = false, begun = false;
  const root = document.documentElement, steps0 = $('.steps'), down = $('#down'), looks = [...document.querySelectorAll('[data-look]')], EVERY = cards.map((c, n) => n), QUICK = EVERY.filter(n => cards[n].dataset.quick); let quick = root.classList.contains('quick');
  const near = d => { const L = quick ? QUICK : EVERY; return L[L.indexOf(i) + d]; }, dur = s => quick ? Math.min(s.dur || 5, cards[i].dataset.quick - 1.2) : s.dur || 5, hold = s => quick ? cards[i].dataset.quick - dur(s) : s.hold || 2.5;
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.500-6.500z"/></svg>', STOP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg>', AGAIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.300-5.200M7 3v4h4"/></svg>';

  const line = () => narrow.matches ? stage.getBoundingClientRect().bottom + (innerHeight - stage.getBoundingClientRect().bottom) * .42 : 60 + (innerHeight - 60) / 2;
  const reading = () => { if (quick) return QUICK.includes(i) ? i : QUICK[0]; const y = line(); let best = 0, far = 1e9; cards.forEach((c, n) => { const r = c.firstElementChild.getBoundingClientRect(), d = r.top > y ? r.top - y : r.bottom < y ? y - r.bottom : 0; if (d < far) { far = d; best = n; } }); return best; };
  function face() { const on = quick && auto, s = t >= 1 && !on ? 'again' : run || on ? 'stop' : 'play'; if (go.dataset.s != s) { go.dataset.s = s; go.innerHTML = { again: AGAIN, stop: STOP, play: PLAY }[s]; go.setAttribute('aria-label', { again: 'Replay this animation', stop: 'Pause', play: 'Play' }[s]); } if (document.activeElement != bar || run) bar.value = Math.round(t * 1000); bar.style.setProperty('--v', t * 100 + '%'); }
  function enter(n) {
    if (n == i) return; i = n; const s = steps[n], c = cards[n]; t = calm.matches ? s.still ?? 1 : 0; run = !calm.matches; rest = 0; cards.forEach((c, k) => c.classList.toggle('on', k == n));
    links.forEach((a, k) => { if (k == n) { a.setAttribute('aria-current', 'step'); const o = a.closest('ol'); o.scrollTo({ left: a.offsetLeft - (o.clientWidth - a.offsetWidth) / 2, behavior: calm.matches ? 'auto' : 'smooth' }); } else a.removeAttribute('aria-current'); });
    layers.forEach(l => { const on = l.id == s.layer; l.classList.toggle('on', on); l.inert = !on; }); stage.classList.toggle('flat', !!s.layer && !s.over); kind.innerHTML = c.dataset.kind; prev.disabled = near(-1) == null; next.disabled = near(1) == null; bar.setAttribute('aria-label', 'Animation: ' + c.querySelector('h2').textContent); S?.tags(s.tags || []); wake();
  }
  function wake(on) { if (!raf && seen && !document.hidden) { if (on !== true) last = performance.now(); raf = requestAnimationFrame(frame); } }
  function frame(now) {
    raf = 0; const gone = clamp((now - last) / 1000, 0, .25), dt = Math.min(gone, .05), s = steps[i]; last = now; let busy = false;
    if (run && t < 1) { t = Math.min(1, t + gone / dur(s)); busy = true; } else if (auto && t >= 1 && (shown || !quick)) { rest += gone; busy = true; if (rest > hold(s)) { rest = 0; if (near(1) != null) { to(near(1)); if (quick) return; } else setAuto(false); } }
    const l = layers.find(l => l.id == s.layer); if (l) { l.style.setProperty('--t', t); s.draw?.(l, t); }
    if (S && !(s.layer && !s.over)) busy = S.frame(s, t, dt, now / 1000, run || t < 1 ? run : false) || busy || (s.live && !calm.matches && (run || t >= 1));
    face(); if (busy) wake(true);  // the clock goes on from this frame, so the time it took to draw counts too
  }
  function to(n, now) { if (n == null) return; if (quick) return enter(n); n = clamp(n, 0, cards.length - 1); const r = cards[n].firstElementChild.getBoundingClientRect(), space = narrow.matches ? stage.offsetHeight + 60 + 14 : Math.max(76, 60 + (innerHeight - 60 - r.height) / 2); scrollTo({ top: scrollY + r.top - space, behavior: calm.matches || now ? 'auto' : 'smooth' }); }
  function setAuto(on) { auto = on; rest = 0; all.setAttribute('aria-pressed', on); all.textContent = on ? 'Stop' : 'Play all'; if (on) { run = true; if (!quick && t >= 1 && i < steps.length - 1 && !inside()) to(i); } steps0.setAttribute('aria-live', quick && !on ? 'polite' : 'off'); wake(); }
  // from one version to the other, at step n of the full story
  function mode(q, n = 0) {
    setAuto(false); quick = q; root.classList.toggle('quick', q); i = -1; look(); try { history.replaceState(history.state, '', q ? location.href.split('#')[0] : '#' + cards[n].id); } catch { }
    S?.size(); enter(q ? QUICK[0] : n); if (q) { setAuto(!calm.matches); scrollTo({ top: scrollY + stage.getBoundingClientRect().top - 60, behavior: calm.matches ? 'auto' : 'smooth' }); } else to(n, true);
  }
  const look = () => looks.forEach(b => b.hasAttribute('aria-pressed') && b.setAttribute('aria-pressed', (b.dataset.look == 'quick') == quick));
  const inside = () => { const r = stage.getBoundingClientRect(); return r.top < innerHeight * .5 && r.bottom > innerHeight * .4; };

  links.forEach((a, n) => a.addEventListener('click', e => { e.preventDefault(); if (quick) setAuto(false); else history.replaceState(null, '', a.getAttribute('href')); to(n); }));
  looks.forEach(b => b.onclick = () => mode(b.dataset.look == 'quick')); down.onclick = () => { const r = $('.after').getBoundingClientRect(); scrollTo({ top: scrollY + r.top - 60, behavior: calm.matches ? 'auto' : 'smooth' }); };
  prev.onclick = () => { setAuto(false); to(near(-1)); }; next.onclick = () => { if (quick) setAuto(false); to(near(1)); }; all.onclick = () => setAuto(!auto);
  go.onclick = () => { if (quick) { if (auto) { run = false; setAuto(false); } else { if (t >= 1 && near(1) == null) to(QUICK[0]); else if (t >= 1) t = 0; setAuto(true); } return face(); } if (t >= 1) { t = 0; run = true; } else run = !run; if (!run) setAuto(false); wake(); };
  bar.addEventListener('input', () => { run = false; auto && setAuto(false); t = bar.value / 1000; wake(); });
  addEventListener('keydown', e => { if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) || !inside()) return; if (e.key == 'ArrowRight') { e.preventDefault(); if (quick) setAuto(false); to(near(1)); } if (e.key == 'ArrowLeft') { e.preventDefault(); setAuto(false); to(near(-1)); } });
  for (const k of ['wheel', 'touchmove']) addEventListener(k, () => auto && !quick && setAuto(false), { passive: true });
  let due = 0; addEventListener('scroll', () => { if (!due) due = requestAnimationFrame(() => { due = 0; enter(reading()); }); }, { passive: true });
  addEventListener('resize', () => { S?.size(); enter(reading()); wake(); }); document.addEventListener('visibilitychange', wake);
  new IntersectionObserver(e => { seen = e[0].isIntersecting; wake(); }).observe(stage);
  // the quick version waits until picture and text are in view, then starts from the beginning
  { const part = new Map(), eye = new IntersectionObserver(l => { for (const e of l) part.set(e.target, e.intersectionRatio); shown = part.get(stage) >= .7 && part.get(steps0) >= .4; if (shown && !begun) { begun = true; if (quick && auto && i == QUICK[0]) { t = 0; rest = 0; } } wake(); }, { threshold: [0, .4, .7, 1] }); eye.observe(stage); eye.observe(steps0); }
  // a before and after to wipe, and anything else on a drawing that has a slider of its own
  document.querySelectorAll('.wipe input').forEach(q => { const f = () => q.parentElement.style.setProperty('--w', q.value + '%'); q.addEventListener('input', f); f(); });
  look(); enter(reading()); if (quick) setAuto(!calm.matches); const self = { get quick() { return quick; }, get auto() { return auto; }, full: n => mode(false, n), get step() { return i; }, get t() { return t; }, set(n, v) { setAuto(false); enter(n); run = false; t = v; wake(); }, to(n) { if (quick && !QUICK.includes(n)) mode(false, n); else to(n); }, wake, get S() { return S; } }; window.story = self;
  const h = location.hash.slice(1); if (h) { const n = cards.findIndex(c => c.id == h); if (n >= 0) requestAnimationFrame(() => { to(n); }); }

  try {
    const { create } = await import('./stage3d.js'); S = await create({ stage, model, setup, files, calm, narrow, wake: () => wake() }); S.tags(steps[i].tags || []); stage.classList.add('ready'); if (!calm.matches && !steps[i].layer) t = 0; self.ready = true; wake();
  } catch (e) { console.warn('3D view not available:', e); stage.classList.add('ready', 'no3d'); $('.stage .wait')?.remove(); const p = document.createElement('p'); p.className = 'wait'; p.style.display = 'block'; p.textContent = 'The 3D view can’t run in this browser. The text, photos and drawings still work.'; stage.append(p); self.ready = 'no3d'; }
  return self;
}
// small helpers for the stories
export const ease = v => { v = Math.min(1, Math.max(0, v)); return v * v * (3 - 2 * v); }, ramp = (t, a, b) => ease((t - a) / (b - a)), lerp = (a, b, k) => a + (b - a) * k;
