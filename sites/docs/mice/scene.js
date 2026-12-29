// The cat and the mice on the wet floor of the word. Logos fall with the rain, mice bring them to the letters, and the cat hunts the mice.
// Everybody has a side: 0 in front of the word, 1 behind it. `d` is the depth between them. The cat walks in a half circle around the
// ends of the word; a mouse also fits through the letters that are open at the bottom. Dead mice go to one place beside the word,
// and when three lie there, the rain water takes them away.
import { createCat } from './cat.js';
import { KINDS } from './kinds.js';
import { LOGOS } from './logos.js';
import { drawBadge } from './badge.js';
import { MICE, createMice } from './mouse.js';

const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
const lerp = (a, b, t) => a + (b - a) * t;
const between = (a, b) => a + Math.random() * (b - a);
const picture = (src) => { const img = new Image(); img.src = src; return img; };
const rgbOf = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const css = (c, a) => `rgb(${c.join(' ')} / ${a})`;
const WATER = [[71, 85, 105], [226, 232, 240]];

// The cat and the mice of the home page of the docs. They live on two canvases of their own, before and behind the word of rain.js.
const box = document.querySelector('.rain');
const rain = box?.querySelector('canvas');
const canvas = (name) => { const made = document.createElement('canvas'); made.className = name; made.ariaHidden = 'true'; return made.getContext('2d'); };
const back = canvas('cat-back-canvas'); const front = canvas('mice-canvas');
// Things behind the word are drawn twice: under the glass of the letters, and here, with the letters cut out, for the free floor around them.
const behind = canvas('');
/** Ends this visit of the home page. */
let leave = null;
const come = () => { if (rain && document.querySelector('.front-docs-minimal')) start(); };
(globalThis.__pressNav ??= []).push({ dispose() { leave?.(); leave = null; }, mount: come });
come();

async function start() {
  // The page itself goes first. When somebody leaves it before that, nothing is loaded.
  let left = false; let stop = null; leave = () => { left = true; stop?.(); };
  if (document.readyState !== 'complete') await new Promise((done) => { addEventListener('load', done, { once: true }); });
  if (left) return;
  const { row } = JSON.parse(box.dataset.rain);
  const sheets = new Map(KINDS.map((kind) => [kind, picture(kind.src)]));
  const shapes = row.all.map(({ d, x }) => ({ x, path: new Path2D(d) }));
  const layers = picture('/assets/mice/cat-layers.webp');
  await layers.decode();
  const cat = createCat(layers);
  await Promise.all([...sheets.values()].map((img) => img.decode()));
  const herd = createMice(sheets);
  if (left) return;
  // Everything stands still when the rain does (also for people who want less motion), and when the settings of the page say so.
  const still = () => box.classList.contains('dryer') || document.documentElement.classList.contains('reduce-motion');
  const state = { hunt: Boolean(cat), paused: still(), caught: 0 };

  let wide = 0; let tall = 0; let high = 0; let floor = 0; let ground = 200; let dark = false; // ground: the floor between front and back, in pixels
  let letters = [];
  let long = 200; let size = 1; // the length of the cat, and how big a mouse is against the first version
  let mice = []; let logos = []; let flying = []; let sparks = []; let rings = []; let glows = [];
  let pointer = null; let wait = 0.3; let rainOf = 1.2; let count = 0; let before = 0; let shown = true; let clock = 0;
  let word = [0, 0]; let holes = []; let place = 0; let wave = null; let full = 0; // place: where the dead mice lie, full: for how long there are three
  const b = { state: 'sit', side: 0, d: 0, x: 0, dir: 1, speed: 0, t: 0, long: 2.4, rest: 2, prey: null, toy: null, goal: null, end: null, up: 0, leap: null, bored: 0, energy: 0.7, arc: null, tilt: 0, plays: 0 };
  const yOf = (d) => lerp(floor + high * 0.13 + 3, floor - high * 0.06, d);
  const sizeOf = (d) => lerp(1, 0.86, d);
  const isBack = (d) => d > 0.6;
  const LANE = [0.36, 0.94]; // the depth of the mice on both sides

  function layout() {
    const r = rain.getBoundingClientRect(); if (!r.width) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const root = document.documentElement;
    dark = root.dataset.theme === 'dark' || (root.dataset.theme !== 'light' && matchMedia('(prefers-color-scheme: dark)').matches);
    // rain.js says where the letters stand: in one line, or in two on a narrow page. The cat lives at the lower one.
    const row = box.row; if (!row) return;
    if (r.width === wide && r.height === tall && row.floor === floor) return;
    const old = wide; wide = r.width; tall = r.height; high = row.high; floor = row.floor;
    letters = row.letters.map((l, i) => ({ ...l, i, middle: l.x + l.w / 2 }));
    for (const pen of [back, front, behind]) { pen.canvas.width = Math.round(wide * dpr); pen.canvas.height = Math.round(tall * dpr); pen.setTransform(dpr, 0, 0, dpr, 0, 0); }
    const low = letters.filter((l) => !l.base); word = [low[0].x, low.at(-1).x + low.at(-1).w]; const [, , , , H, , T, A, , K] = letters;
    holes = [word[0] - 14, ...(H.base ? [] : [H.middle]), T.middle - T.w * 0.3, T.middle + T.w * 0.3, A.middle, K.middle, word[1] + 14];
    const catTall = clamp(high * (low.length < 9 ? 1.12 : 1.25), 60, 178); ground = catTall * 1.69; long = catTall * 1.45; size = Math.max(0.46, catTall * 0.0068);
    herd?.resize((80 * 1.12 * size * dpr) / 340);
    if (cat) { cat.resize(catTall, dpr); if (!old) { cat.reset(); cat.update(0, { moved: 0 }); b.x = Math.max(long * 0.5, word[0] - long * 0.62); } else { b.x *= wide / old; b.hole *= wide / old; if (b.goal) b.goal.x *= wide / old; b.arc = null; b.d = b.side; } }
    place = Math.min(wide - 52 * size, word[1] + (wide - word[1]) * 0.62); wave = null;
    for (const m of mice) if (m.state === 'dead') lie(m, m.slot);
    for (const one of [...mice, ...logos]) { one.x *= wide / (old || wide); one.goal = null; if (one.state === 'toss') one.state = 'run'; } // a throw needs its goal: it starts again
  }

  // ---- Water
  const ring = (x, d, r, rgb = WATER[+dark], strong = false) => rings.push({ x, y: yOf(d) + 1, d, r, rgb, strong, life: strong ? 1 : 0.65 });
  const splash = (x, y, n, rgb, push = 1) => {
    for (let i = 0; i < n; i++) { const life = between(0.3, 0.6); sparks.push({ x: x + between(-5, 5), y, vx: between(-90, 90) * push, vy: between(-190, -60) * push, r: between(0.9, 2.2), rgb, life, all: life }); }
  };

  function fill(letter, x, logo) {
    const rgb = rgbOf(logo.color);
    const y = floor + letter.base; glows.push({ x, y, w: letter.w, letter, logo, rgb, life: 1 });
    if (!letter.base) ring(x, 0.5, 44 * size, rgb, true);
    splash(x, y - 6, 10, rgb, 1.1);
  }

  // ---- Logos: they fall with the rain, bounce, and lie on the floor until somebody wants them.
  // The best known ones stand first in the list and come more often. Nobody carries what another one has.
  const anyLogo = () => { for (let i = 0; ; i++) { const logo = LOGOS[Math.floor(Math.random() ** 1.7 * LOGOS.length)]; if (i > 9 || ![...mice, ...logos, ...flying].some((one) => one.logo === logo)) return logo; } };
  const dropLogo = (x, d, h, logo = anyLogo(), push = 0) => { const one = { logo, x, d, h, fall: 0, push, turn: 0, wet: false, claimed: null }; logos.push(one); return one; };
  function moveLogo(l, dt) {
    const was = l.h; l.fall = Math.min(l.fall + 900 * size * dt, 620 * Math.max(0.5, size)); l.h -= l.fall * dt;
    // On its way down it can hit the cat. It rolls off, and the cat shakes the water out of its fur.
    const back = long * (b.state === 'nap' ? 0.34 : 0.45); if (state.hunt && !l.wet && was > back && l.h <= back && Math.abs(l.d - b.d) < 0.5 && Math.abs(l.x - b.x) < long * 0.3) { l.fall = -150 * size; l.push = (Math.sign(l.x - b.x) || 1) * 130 * size; splash(l.x, yOf(b.d) - back, 9, WATER[+dark], 0.9); if (['nap', ...CALM].includes(b.state) && !b.arc) enter('shake', 0.9); }
    if (l.h <= 0) { l.h = 0; if (!l.wet) { l.wet = true; ring(l.x, l.d, 22 * size, undefined, true); splash(l.x, yOf(l.d), 5, WATER[+dark], 0.7); } l.fall = l.fall > 90 * size ? -l.fall * 0.38 : 0; }
    l.x = clamp(l.x + l.push * dt, 14, wide - 14); l.push *= Math.exp(-(l.h ? 0.4 : 3.2) * dt); l.turn += (l.push * dt) / (13 * size);
    if (!l.h && Math.abs(l.push) < 14 * size) l.turn = lerp(l.turn, Math.round(l.turn / Math.PI / 2) * Math.PI * 2, 1 - Math.exp(-5 * dt)); // it settles on its flat corner, the logo upright
  }

  // ---- Mice
  const gone = (m) => !mice.includes(m);
  const lying = (m) => ['held', 'carried', 'still', 'dead', 'washed'].includes(m.state);
  const seesCat = (m) => state.hunt && b.state !== 'nap' && Math.abs(b.d - LANE[m.side]) < 0.62;
  function addMouse({ dir = Math.random() < 0.5 ? 1 : -1, x } = {}) {
    if (!wide || mice.length >= MICE - 2) return;
    const kind = KINDS[count % KINDS.length]; const scale = 1.12 * size * kind.scaleMul; const side = Math.random() < 0.65 ? 0 : 1;
    const m = {
      kind, scale, dir, h: dir > 0 ? 0 : Math.PI, roll: 0, hang: 0, side, d: LANE[side], x: x ?? (dir === 1 ? -60 * scale : wide + 60 * scale), logo: Math.random() < 0.6 ? anyLogo() : null,
      pace: between(125, 165) * size * kind.speedMul, speed: 0, way: Math.random() * 99,
      state: 'run', goal: null, pause: 0, next: between(0.9, 2.2), t: 0, tilt: 0, up: 0, fear: 0, wet: 0, brave: Math.random(), alert: 0, slow: 0, look: 0, dead: false,
    };
    count++; mice.push(m); return m;
  }

  // What a mouse wants next.
  function plan(m) {
    const [low, top] = [40 * m.scale, wide - 40 * m.scale];
    if (m.logo) { const letter = letters[Math.floor(Math.random() * letters.length)]; m.goal = { x: letter.middle + between(-0.15, 0.15) * letter.w, side: m.side, act: 'toss', letter }; return; }
    // Brave mice come close to a sleeping cat.
    if (b.state === 'nap' && state.hunt && m.brave > 0.55 && Math.random() < 0.6) { m.goal = { x: clamp(b.x + (Math.sign(m.x - b.x) || 1) * long * 0.66, low, top), side: b.side, act: 'tease' }; return; }
    // Now and then two mice want the same logo.
    const found = logos.filter((l) => (!l.claimed || (l.claimed !== b && l.claimed !== m && Math.random() < 0.5)) && l.wet && l !== b.toy && !(state.hunt && Math.abs(l.x - b.x) < long * 0.8)).sort((p, q) => Math.abs(p.x - m.x) - Math.abs(q.x - m.x))[0];
    if (found && Math.random() < 0.85) { found.claimed ??= m; m.goal = { x: found.x, side: isBack(found.d) ? 1 : 0, act: 'take', logo: found }; return; }
    m.goal = { x: between(low, top), side: Math.random() < 0.45 ? 1 - m.side : m.side, act: 'rest' };
  }
  const forget = (m) => { for (const l of logos) if (l.claimed === m) l.claimed = null; m.goal = null; };

  // Away from the cat: into an open letter if there is one on the way, else out of the picture.
  function flee(m, warn = true) {
    // The others see it run: they stop, look, and then hide too.
    if (warn && m.fear <= 0) for (const n of mice) if (n !== m && n.side === m.side && n.state === 'run' && n.fear <= 0 && !n.alert && Math.abs(n.x - m.x) < long * 1.5) n.alert = between(0.35, 0.8);
    m.alert = 0;
    const away = Math.sign(m.x - b.x) || 1; forget(m); m.fear = 2.5; m.state = 'run';
    const way = holes.filter((h) => (h - m.x) * away > 6 * size).sort((p, q) => Math.abs(p - m.x) - Math.abs(q - m.x));
    // In a panic some mice miss the first letter.
    const hole = way[way.length > 1 && Math.random() < 0.45 ? 1 : 0];
    m.goal = hole === undefined ? { x: away > 0 ? wide + 200 : -200, side: m.side, act: 'rest' } : { x: hole, side: m.side, act: 'dive' };
  }

function dive(m) { m.state = 'dive'; m.from = m.side; m.side = 1 - m.side; m.look = m.fear <= 0 && m.from === 1 ? lerp(1.5, 0.5, m.brave) : 0; m.hole = holes.reduce((p, h) => (Math.abs(h - m.x) < Math.abs(p - m.x) ? h : p)); }

  // A mouse walks where its nose points, so it takes every corner in a curve: also into a letter, and out of it.
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const swift = (m) => (m.fear > 0 ? 15 : 9);
  function steer(m, dx, dz, speed, dt) {
    let by = wrap(Math.atan2(dz, dx) - m.h); if (Math.abs(by) > 2.6 && Math.abs(Math.sin(m.h)) < 0.5) by = Math.abs(by) * m.dir; // it turns round towards us, so we see its face
    m.h = wrap(m.h + clamp(by, -swift(m) * dt, swift(m) * dt)); const go = speed * Math.max(0.3, Math.cos(by)) * dt;
    m.x += Math.cos(m.h) * go; m.d = clamp(m.d - (Math.sin(m.h) * go) / ground, 0.05, 1); m.way += go; m.dir = Math.cos(m.h) >= 0 ? 1 : -1; return go;
  }
  const face = (m, dir, dt) => { const by = wrap((dir > 0 ? 0 : Math.PI) - m.h); m.dir = dir; m.h = wrap(m.h + clamp(Math.abs(by) > 2.6 ? -Math.abs(by) * dir : by, -10 * dt, 10 * dt)); };

  const pile = () => mice.filter((m) => m.state === 'dead');
  // Two lie side by side, the third one on top of them.
  function lie(m, slot) { m.state = 'dead'; m.slot = slot; m.side = 0; m.goal = null; m.to = { x: place + [-21, 23, 2][slot % 3] * size, d: [0.27, 0.17, 0.2][slot % 3], up: slot % 3 === 2 ? 17 * size : 0, h: [0.25, 2.85, 0.45][slot % 3] }; }
  const take = (m, logo) => { m.logo = logo.logo; logos = logos.filter((l) => l !== logo); m.goal = null; m.pause = between(0.35, 1.3); };

  function moveMouse(m, dt) {
    const soft = (rate) => 1 - Math.exp(-rate * dt); const lies = ['dead', 'washed'].includes(m.state); const side = Math.cos(m.h) >= 0 ? 1 : -1;
    // hang: limp from a mouth. roll: from its feet onto its side.
    m.hang = lerp(m.hang, m.state === 'carried' ? 1 : 0, soft(m.state === 'carried' ? 14 : 9)); if (m.state !== 'washed') m.roll = lerp(m.roll, lies ? 0.85 * side : m.state === 'still' ? 0.6 * side : m.state === 'held' ? 0.32 * side : 0, soft(9));
    if (m.state === 'dead') { const t = soft(8); m.h += wrap(m.to.h - m.h) * t; m.x = lerp(m.x, m.to.x, t); m.d = lerp(m.d, m.to.d, t); m.up = lerp(m.up, m.to.up, t); m.tilt = lerp(m.tilt, 0, t); return true; }
    if (m.state === 'washed') { m.t += dt; m.x += 330 * size * Math.min(1, m.t * 2.5) * dt; m.up = (6 + 4 * Math.sin(m.t * 7)) * size; m.roll += 2.4 * dt; m.h += 0.7 * dt; m.tilt = 0.18 * Math.sin(m.t * 5 + m.slot); return m.x < wide + 90 * m.scale; }
    m.fear -= dt;
    // In the mouth of the cat it swings; when the cat shakes it, wildly.
    m.tilt = m.state === 'carried' ? lerp(m.tilt, b.state === 'kill' ? 0.75 * Math.sin(clock * 44) : m.dead ? 0.07 * Math.sin(clock * 5.2) : 0.22 * Math.sin(clock * 19), soft(b.state === 'kill' ? 40 : 14)) : lerp(m.tilt, m.state === 'toss' ? -0.42 : 0, soft(14));
    if (m.state === 'held' || m.state === 'carried') return true;
    if (m.state === 'still') {
      // It plays dead. When the cat has lost interest, it gets up and runs.
      m.t += dt; if (m.t > 2.5 && (Math.abs(m.x - b.x) > long * 0.75 || m.t > 9 || !seesCat(m))) { m.state = 'run'; m.pause = 0.5; m.up = 0; flee(m); m.fear = 1.5; }
      return true;
    }
    if (m.state === 'dive') {
      // It puts its nose out first. When the cat is there, it goes back.
      if (m.look > 0 && m.from === 1 && m.d < 0.7) {
        m.speed = 0; m.look -= dt; if (m.look > 0) return true;
        if (state.hunt && b.state !== 'nap' && !b.side && Math.abs(m.x - b.x) < long * lerp(1.5, 0.9, m.brave)) { m.from = 0; m.side = 1; m.goal = null; }
      }
      const dz = (m.d - LANE[m.side]) * ground; const dx = clamp(m.hole - m.x, -Math.abs(dz) * 0.7, Math.abs(dz) * 0.7); m.speed = Math.max(m.speed, m.pace * (m.fear > 0 ? 1.9 : 0.9)); steer(m, dx, dz, m.speed, dt);
      if (Math.abs(dz) < Math.max(5, m.speed * dt * 1.5)) { m.state = 'run'; if (m.fear > 0) { m.goal = null; m.pause = between(0.5, 1.1); m.fear = 0; } else if (m.goal?.act === 'dive') m.goal = null; }
      return true;
    }
    if (m.state === 'squabble') {
      m.t += dt / 0.95; m.speed = 0; face(m, m.dir, dt); const { rival, logo, wins } = m.fight; if (gone(rival)) m.t = 1;
      if (seesCat(m) && Math.abs(m.x - b.x) < long * 0.8) flee(m);
      else if (m.t >= 1) { m.state = 'run'; m.goal = null; if (wins && logos.includes(logo)) take(m, logo); else { const x = m.x - m.dir * between(70, 130) * size; m.goal = { x: clamp(x, 40 * m.scale, wide - 40 * m.scale), side: m.side, act: 'rest' }; } }
      return true;
    }
    if (m.state === 'toss') {
      m.t += dt / 0.55; m.speed = 0; face(m, m.dir, dt);
      if (m.logo && m.t > 0.5) { const at = m.goal.letter; flying.push({ logo: m.logo, letter: at, x0: m.x + m.dir * 24 * m.scale, y0: yOf(m.d) - 24 * m.scale, x1: at.middle, y1: floor + at.base - high * 0.35, d: m.d, high: 0.35, t: 0 }); m.logo = null; }
      if (m.t >= 1) { m.state = 'run'; m.goal = null; m.pause = between(0.3, 1); }
      return true;
    }
    // It stops for a moment to smell, but never in front of a cat.
    if (m.alert > 0) { m.speed = 0; if ((m.alert -= dt) <= 0) { m.alert = 0; if (seesCat(m)) flee(m, false); } return true; }
    m.slow -= dt;
    const gap = m.x - b.x; const close = seesCat(m) && Math.abs(gap) < long * lerp(1.15, 0.8, m.brave) && b.state !== 'carry';
    const quiet = b.state === 'nap' && state.hunt && m.side === b.side && Math.abs(gap) < long * 1.4; // on tiptoe past the sleeping cat
    if (close && m.fear <= 0 && (-gap * m.dir > 0 || Math.abs(gap) < long * 0.6)) { m.pause = 0; flee(m); m.fear = 0.8; }
    const beside = pointer && Math.hypot(m.x - pointer.x, yOf(m.d) - 8 - pointer.y) < 90 * size + 30;
    if (beside) m.pause = 0;
    if (!m.goal) { if (m.pause > 0) m.pause -= dt; else plan(m); }
    let want = 0; let aim = 0;
    if (m.goal) {
      if (m.goal.logo && !logos.includes(m.goal.logo)) { m.goal = null; return true; }
      // Another side: first to the letter that costs the shortest way.
      const cross = m.goal.side !== m.side; const x = cross ? holes.reduce((p, h) => (Math.abs(h - m.x) + Math.abs(h - m.goal.x) < Math.abs(p - m.x) + Math.abs(p - m.goal.x) ? h : p)) : m.goal.logo ? m.goal.logo.x : m.goal.x;
      const left = x - m.x;
      // It starts to turn into a letter a little before it.
      if (Math.abs(left) < Math.max(4, m.speed * dt * 1.5, cross || m.goal.act === 'dive' ? m.speed / swift(m) : 0)) {
        if (cross || m.goal.act === 'dive') { dive(m); return true; }
        const { act, logo } = m.goal;
        if (act === 'toss') { m.state = 'toss'; m.t = 0; return true; }
        if (act === 'take') { if (logo.h > 4) return true;
          const rival = mice.find((n) => n !== m && n.state === 'run' && n.goal?.logo === logo && n.side === m.side && Math.abs(n.x - m.x) < 130 * size);
          if (rival) { const wins = m.pace >= rival.pace; [[m, rival, wins], [rival, m, !wins]].forEach(([one, other, won]) => Object.assign(one, { state: 'squabble', t: 0, fight: { rival: other, logo, wins: won } })); m.dir = Math.sign(rival.x - m.x) || m.dir; rival.dir = -m.dir; return true; }
          take(m, logo); return true;
        }
        if (act === 'tease' && b.state === 'nap') { m.goal = null; m.pause = 1.3; if (Math.random() < 0.55) enter('blink', 1.1); return true; }
        m.goal = null; m.pause = between(0.35, 1.3);
      } else {
        aim = left;
        if (m.pause > 0) m.pause -= dt;
        else { want = m.pace * (m.slow > 0 ? 0.5 : m.fear > 0 ? 1.75 : beside ? 2.2 : quiet ? 0.38 : 1); if (m.fear <= 0 && !beside && (m.next -= dt) < 0) { m.next = between(1.6, 3.6); if (Math.abs(left) > 90 * size) m.pause = between(0.35, 0.95); } }
      }
    }
    m.speed += clamp(want - m.speed, -1500 * size * dt, 1100 * size * dt);
    const off = (m.d - LANE[m.side]) * ground; const step = m.speed < 1 ? 0 : steer(m, aim || m.dir, clamp(off, -Math.abs(aim || 9) * 0.5, Math.abs(aim || 9) * 0.5), m.speed, dt);
    if ((m.wet += step / (34 * m.scale)) >= 1) { m.wet %= 1; ring(m.x - m.dir * 8 * m.scale, m.d, (m.fear > 0 ? 15 : 9) * m.scale); if (m.speed > m.pace * 1.6 && !isBack(m.d)) splash(m.x - m.dir * 14 * m.scale, yOf(m.d), 1, WATER[+dark], 0.5); }
    return m.dir > 0 ? m.x < wide + 150 : m.x > -150;
  }

  // ---- Cat
  const POSES = {
    stroll: { tail: 0.3, curl: 0.1 }, trot: { tail: 0.55, curl: 0.15, headY: -4 },
    watch: { tail: 0.12, headY: -8, wag: 1.4 }, sit: { drop: 78, lean: -0.5, hindIn: 95, frontIn: -45, headY: -6, headX: -30, tail: 0.85, curl: 0.12, wag: 0.45 },
    pet: { headY: -26, headX: 6, head: -0.16, tail: 0.95, curl: 0.3, wag: 0.8, shut: 0.85, arch: 14 },
    notice: { headY: -18, headX: 8, tail: 0.05, wag: 0.3 },
    stalk: { drop: 92, lean: 0.03, headY: 52, headX: 36, head: 0.08, tail: -0.05, wag: 0.35 },
    crouch: { drop: 125, lean: 0.09, headY: 34, headX: 14, tail: -0.05, wag: 0.8, hindIn: 26, wiggle: 1 },
    chase: { drop: 12, headY: 26, headX: 16, tail: 0.28, wag: 0.6 }, guard: { drop: 96, lean: 0.05, headY: 62, headX: 34, head: 0.16, tail: -0.05, wag: 1.1 }, peek: { drop: 70, lean: 0.12, headY: 78, headX: 44, head: 0.2, tail: 0.6, wag: 1.6 },
    land: { drop: 78, lean: 0.1, headY: 46, headX: 22, head: 0.2, tail: 0.5, wag: 0.5 },
    hold: { drop: 42, lean: 0.07, headY: 62, headX: 34, head: 0.34, tail: 0.25, wag: 1.5 }, pin: { drop: 58, lean: 0.12, headY: 74, headX: 30, head: 0.4, tail: 0.3, wag: 1.8 },
    lift: { drop: 105, lean: 0.24, headY: 128, headX: 42, head: 0.5, tail: 0.35, wag: 0.8 }, carry: { headY: -10, head: -0.05, tail: 0.6, curl: 0.2, wag: 0.8 },
    swipe: { drop: 22, lean: -0.02, headY: 24, headX: 14, head: 0.14, tail: 0.35, wag: 1 }, proud: { headY: -14, tail: 0.75, curl: 0.25, wag: 1.2 },
    nap: { drop: 166, headY: 30, headX: -6, head: 0.14, frontIn: 70, hindIn: 70, tail: 0.3, curl: 0.2, wag: 0.15, shut: 1, deep: 1.7 }, blink: { drop: 166, headY: 10, headX: -6, head: 0.06, frontIn: 70, hindIn: 70, tail: 0.3, curl: 0.2, wag: 0.5, shut: 1, peep: 1 },
    stretch: { drop: 62, lean: 0.3, frontIn: 120, hindIn: -10, headY: -34, headX: 10, head: -0.12, tail: 0.7, curl: 0.25, shut: 1 }, wash: { drop: 78, lean: -0.5, hindIn: 95, frontIn: -45, headY: 40, headX: -20, head: 0.42, tail: 0.85, curl: 0.12, wag: 0.3, shut: 0.7 },
    shake: { shake: 1, wiggle: 2, shut: 1, headY: 10, tail: 0.3 }, let: { drop: 40, headY: 40, headX: 24, head: 0.12, tail: 0.4, wag: 1.8 }, kill: { shake: 1.2, drop: 36, headY: 26, headX: 18, head: 0.1, tail: 0.5, wag: 1.4 },
  };
  const BITE = [962, 332]; // the mouth, in the picture of the cat
  const CALM = ['stroll', 'watch', 'sit', 'proud'];
  let want = 0;
  const enter = (name, time = 1) => { b.state = name; b.t = 0; b.long = time; };
  const ahead = (x) => (x - b.x) * b.dir;
  const edge = () => (b.dir > 0 ? wide - b.x : b.x);
  const free = (m) => m && !gone(m) && !lying(m) && m.state !== 'dive' && m.side === b.side;
  const look = (x) => { if (b.arc) return false; const dir = Math.sign(x - b.x); if (dir && dir !== b.dir && !cat.turning && b.speed < long * 0.12) { b.dir = dir; cat.turn(dir); } return dir === b.dir && !cat.turning; };

  // Walks to a place on one of the two sides. The way to the other side is a half circle around the nearest end of the word. True when it is there.
  function go(x, side, pace) {
    if (b.arc) { want = Math.min(pace, 0.55 * long); return false; }
    if (cat.turning) return false;
    let to = clamp(x, long * 0.42, wide - long * 0.42);
    if (side !== b.side) {
      const start = [0, 1].map((i) => (i ? Math.min(word[1] + long * 0.42, wide - long * 0.25) - long * 0.45 : Math.max(word[0] - long * 0.42, long * 0.25) + long * 0.45));
      b.end ??= Math.abs(b.x - start[0]) + Math.abs(to - start[0]) < Math.abs(b.x - start[1]) + Math.abs(to - start[1]) ? 0 : 1;
      const out = b.end ? 1 : -1; to = start[b.end];
      if ((b.x - to) * out > -long * 0.04) {
        if (b.dir !== out) { look(b.x + out); return false; }
        const edge = b.end ? Math.min(wide - long * 0.25, Math.max(word[1] + long * 0.42, b.x + long * 0.35)) : Math.max(long * 0.25, Math.min(word[0] - long * 0.42, b.x - long * 0.35));
        // Close to the edge of the picture it comes out of the circle further inside than it went in.
        const free = Math.abs(edge - b.x); const round = Math.max(long * 0.35, free);
        b.arc = { x: b.x, wide: round, shift: 2 * (free - round) * out, out, d: b.d, to: side, t: 0, from: Math.round(cat.heading / Math.PI) * Math.PI, turn: (side ? -1 : 1) * out }; b.end = null; want = Math.min(pace, 0.55 * long); return false;
      }
      if (Math.sign(to - b.x) === b.dir) { want = Math.min(pace, 0.55 * long); return false; }
    } else b.end = null;
    const left = to - b.x; if (Math.abs(left) < long * 0.09) return b.speed < long * 0.15;
    if (Math.sign(left) !== b.dir) { look(to); return false; }
    want = Math.min(pace, Math.max(long * 0.22, Math.abs(left) * 1.7)); return false;
  }

  function findPrey() {
    if (b.rest > 0 || b.arc || b.energy < 0.35) return null;
    return mice.filter((m) => free(m) && m.x > 20 && m.x < wide - 20 && Math.abs(m.x - b.x) > long * 0.9 && Math.abs(m.x - b.x) < long * 3.6).sort((p, q) => Math.abs(p.x - b.x) - Math.abs(q.x - b.x))[0] ?? null;
  }

  // What the cat wants next, when nothing else happens.
  function choose() {
    b.goal = null; b.prey = null; b.toy = null;
    if (b.energy < 0.3) { enter('nap', between(13, 20)); return; }
    const toy = logos.find((l) => l.wet && !l.claimed && !l.h && (isBack(l.d) ? 1 : 0) === b.side && Math.abs(l.x - b.x) < long * 3 && l.x > long * 0.5 && l.x < wide - long * 0.5);
    if (toy && b.rest < 1 && Math.random() < 0.6) { toLogo(toy); return; }
    const r = Math.random();
    if (b.bored > 1 && r < 0.3) { b.bored = 0; enter('sit', between(3, 6)); } else if (r < 0.45 && b.state !== 'watch') enter('watch', between(1.2, 2.4));
    else { b.bored++; b.goal = { x: between(long * 0.5, wide - long * 0.5), side: Math.random() < 0.5 ? 1 - b.side : b.side }; enter('stroll'); }
  }
  // The place to stand for a logo is chosen once; else the cat would turn round it for ever.
  const toLogo = (l) => { b.toy = l; l.claimed = b; const dir = Math.abs(l.x - b.x) < long * 0.3 ? b.dir : Math.sign(l.x - b.x); const x = l.x - dir * long * 0.37; b.goal = { x: x < long * 0.45 || x > wide - long * 0.45 ? l.x + dir * long * 0.37 : x }; enter('toLogo'); };
  const release = (name) => { const m = b.prey; if (m && ['held', 'carried'].includes(m.state)) { m.t = 0; m.side = b.side; m.d = clamp(b.d, LANE[0], LANE[1]); if (m.dead) lie(m, pile().length); else m.state = name; } };

  // Hunting makes tired, sleep gives it back.
  const EFFORT = { chase: -0.13, leap: -0.13, stalk: -0.02, carry: -0.02, stroll: -0.012, come: -0.012, play: -0.02, sit: 0.012, wash: 0.012, nap: 0.05 };
  function think(dt) {
    b.energy = clamp(b.energy + (EFFORT[b.state] ?? 0) * dt, 0, 1);
    b.t += dt / b.long; b.rest -= dt; want = 0;
    let pose = POSES[b.state] ?? POSES.stroll; let air = null; let paw = null; let quick = 7; const rush = 5 * long; let m = b.prey;
    const reach = (o) => ahead(o.x) + o.dir * b.dir * o.speed * 0.44 - long * 0.27;
    const pounce = (o) => { b.leap = { speed: clamp(reach(o) / 0.44, long * 0.9, long * 3), high: long * 0.17, hit: Math.random() < (o.slow > -1 ? 0.8 : 0.62) }; if (b.leap.hit && o.state === 'run') o.alert = 0.6; enter('leap', 0.44); }; // a mouse that sees it too late freezes
    const lost = (rest = 2.5) => { b.prey = null; b.rest = rest; enter('watch', 1.1); };
    const near = pointer && clock - pointer.at < 3 && pointer.y > floor - high * 2.4 && pointer.y < floor + high * 0.7 ? pointer : null;
    if (CALM.includes(b.state) && !b.arc) {
      const prey = findPrey(); const middle = yOf(b.d) - long * 0.36;
      const touched = near && Math.abs(near.x - b.x) < long * 0.36 && Math.abs(near.y - middle) < long * 0.22;
      if (touched && !cat.turning) enter('pet', 1.2);
      else if (near && b.side === 0 && b.rest < 1.6 && Math.abs(near.x - b.x) > long * 0.2 && Math.abs(near.x - b.x) < long * 0.85 && near.y > floor - long * 0.4) enter('play', 1.5);
      else if (prey) { b.prey = m = prey; b.plays = 0; enter('notice', 0.45); }
    }
    if (b.state === 'stroll') { if (!b.goal || go(b.goal.x, b.goal.side, 0.4 * long)) choose(); }
    else if (b.state === 'come') { pose = b.speed > long * 0.6 ? POSES.trot : POSES.stroll; if (go(b.goal.x, 0, 0.95 * long)) enter('watch', 3); }
    else if (['watch', 'sit', 'proud'].includes(b.state)) { if (near && b.state !== 'proud' && Math.abs(near.x - b.x) > long * 0.3) look(near.x); if (cat.turning) pose = POSES.watch; if (b.t >= 1) choose(); }
    else if (b.state === 'pet') { if (near && Math.abs(near.x - b.x) < long * 0.42 && near.y < floor + 20) b.t = Math.min(b.t, 0.4); if (b.t >= 1) enter('watch', 1.2); }
    else if (b.state === 'play') {
      // The pointer is a toy: it looks at it, and pats it with a paw.
      pose = POSES.swipe; if (!near || b.t >= 1) { b.rest = Math.max(b.rest, 2.2); enter('watch', 1.6); }
      else if (look(near.x)) { const beat = (b.t * 3) % 1; if (beat > 0.35) paw = [clamp(ahead(near.x) / cat.unit, 150, 360), clamp((yOf(b.d) - near.y) / cat.unit, 25, 300) + 40 * Math.sin(beat * 12), -0.4]; }
    } else if (b.state === 'nap') { if (b.t >= 1 || b.energy >= 1) { b.energy = Math.max(b.energy, 0.75); enter('blink', 1.4); } }
    else if (b.state === 'blink') {
      if (b.t >= 1) { const bold = mice.filter((o) => free(o) && Math.abs(o.x - b.x) < long * 1.2)[0]; if (bold) { b.energy = Math.max(b.energy, 0.6); b.prey = bold; b.plays = 0; enter('notice', 0.3); } else enter('stretch', 1.9); }
    } else if (b.state === 'stretch') { quick = 4; if (b.t >= 1) enter('watch', 1.2); }
    else if (b.state === 'wash') { if (b.t > 0.12 && b.t < 0.92) paw = [300, 290 + 40 * Math.sin(clock * 8), -0.9]; if (b.t >= 1) enter('sit', 2.5); }
    else if (b.state === 'shake') { quick = 14; if (b.t < 0.75 && Math.random() < dt * 60) splash(b.x + between(-0.35, 0.4) * long * b.dir, yOf(b.d) - long * between(0.25, 0.5), 1, WATER[+dark], 0.9); if (b.t >= 1) enter('watch', 1.2); }
    else if (b.state === 'notice') { if (!free(m)) lost(1); else if (look(m.x) && b.t >= 1) enter('stalk', 2.4); }
    else if (b.state === 'stalk') {
      if (!free(m)) lost(1); else if (ahead(m.x) < 0) { if (Math.abs(m.x - b.x) > long * 0.5) look(m.x); else lost(1); } else { want = m.speed < 6 && m.dir !== b.dir ? 0 : 0.32 * long; if (b.t >= 1 || ahead(m.x) < long * 1.3) enter('crouch', 0.6); }
    } else if (b.state === 'crouch') { if (!free(m) || ahead(m.x) < 0) lost(1); else if (b.t >= 1 && ahead(m.x) < long * 1.45 && edge() - ahead(m.x) > long * 0.5) pounce(m); else if (b.t >= 1) { m.pause = 0.15; m.speed = 0; flee(m); enter('chase'); } }
    else if (b.state === 'chase') {
      want = 2.7 * long; if (b.speed > long) quick = 10; m.fear = Math.max(m.fear, 0.5);
      if (m.state === 'dive' || m.side !== b.side) { b.goal = { x: m.x, side: m.side }; enter('peek', 1.3); }
      else if (!free(m) || ahead(m.x) < 0 || edge() < long * 1.05) lost();
      else {
        if (b.speed > long * 0.9 && reach(m) < long * 1.35 && edge() - reach(m) > long * 0.55) pounce(m);
      }
    } else if (b.state === 'leap') {
      const t = Math.min(1, b.t); air = t; quick = 14;
      // A good jump follows the mouse in the air.
      if (b.leap.hit && free(m) && t < 0.88) b.leap.speed = lerp(b.leap.speed, clamp((ahead(m.x) - long * 0.3) / ((1 - t) * b.long), long * 0.6, long * 3.4), 1 - Math.exp(-14 * dt));
      b.speed = want = b.leap.speed; b.up = 4 * t * (1 - t) * b.leap.high;
      pose = t < 0.5 ? { lean: -0.24, long: 26, headY: 10, headX: 16, tail: 0.2, wag: 0.4 } : { lean: 0.15, long: 8, headY: 30, headX: 20, head: 0.2, tail: 0.7, wag: 0.4 };
      if (t > 0.55 && free(m) && m.logo) { const l = dropLogo(m.x + m.dir * 20 * m.scale, m.d, 12 * size, m.logo, m.dir * 90 * size); l.fall = -130 * size; l.wet = true; m.logo = null; }
      if (t >= 1) {
        b.up = 0; b.speed *= 0.35; ring(b.x + b.dir * long * 0.27, b.d, 34 * size, undefined, true); splash(b.x + b.dir * long * 0.3, yOf(b.d), 8, WATER[+dark], 0.8);
        const got = b.leap.hit && free(m) && Math.abs(ahead(m.x) - long * 0.3) < long * 0.26;
        if (got) { state.caught++; forget(m); m.state = 'held'; m.speed = 0; } else if (free(m)) { flee(m); m.speed = m.pace * 2.6; m.fear = 3; }
        enter('land', 0.34);
      }
    } else if (b.state === 'land') { quick = 16; if (b.t >= 1) { if (m?.state === 'held') enter('pin', 1.5); else { const l = logos.find((o) => !o.claimed && Math.abs(ahead(o.x) - long * 0.4) < long * 0.5); b.prey = null; if (l) toLogo(l); else lost(); } } }
    else if (b.state === 'pin') {
      if (b.t > 0.35 && b.t < 0.65) paw = [250, 55 + 25 * Math.sin(b.t * 60), 0.3];
      // It plays with the mouse: lets it go, looks, and jumps again. Sometimes the mouse gets away.
      if (b.t >= 1) { if (b.plays < 2 && edge() > long * 1.7 && Math.random() < 0.7) { b.plays++; m.state = 'run'; m.pause = 0; m.speed = 0; m.dir = b.dir; m.h = b.dir > 0 ? 0 : Math.PI; m.x += b.dir * long * 0.08; m.slow = 1.3; flee(m, false); enter('let', 0.75); } else enter('lift', 0.7); }
    } else if (b.state === 'let') { if (!free(m)) lost(); else if (b.t >= 1) { if (ahead(m.x) > 0) pounce(m); else enter('chase'); } }
    else if (b.state === 'lift') { if (b.t > 0.6 && m) m.state = 'carried'; if (b.t >= 1) enter('kill', 0.6); }
    else if (b.state === 'kill') { quick = 14; if (m && b.t > 0.75) m.dead = true; if (b.t >= 1) enter('carry'); }
    else if (b.state === 'carry') { if (go(place - long * 0.44, 0, 0.5 * long) && look(place)) enter('lay', 0.8); }
    else if (b.state === 'lay') { pose = POSES.lift; if (b.t > 0.7) release('still'); if (b.t >= 1) { b.prey = null; b.rest = 6; b.goal = { x: lerp(word[0], word[1], between(0.45, 0.8)), side: 0 }; enter('leave'); } }
    else if (b.state === 'leave') { if (go(b.goal.x, 0, 0.42 * long)) enter('wash', between(4, 6)); }
    else if (b.state === 'peek') {
      // The mouse is gone through a letter. The cat goes there and waits for it. Sometimes it then walks around the word.
      if (b.t >= 1) { b.prey = null; b.rest = 3; b.hole = b.goal.x; b.other = b.goal.side; enter('wait', between(3, 5)); }
    } else if (b.state === 'wait') {
      const there = Math.abs(b.hole - b.x) < long * 0.62; pose = there ? POSES.guard : POSES.stroll;
      if (!there) { b.t = 0; go(b.hole - b.dir * long * 0.5, b.side, 0.4 * long); if (b.x < long * 0.5 || b.x > wide - long * 0.5) b.t = 1; } else look(b.hole);
      if (b.t >= 1) { if (Math.random() < 0.5) { b.goal = { x: b.hole, side: b.other }; enter('stroll'); } else choose(); }
    } else if (b.state === 'toLogo') {
      if (!logos.includes(b.toy)) choose();
      else if (go(b.goal.x, b.side, 0.5 * long) && look(b.toy.x)) enter('hold', 0.95);
    } else if (b.state === 'hold') { if (b.t > 0.45 && b.t < 0.72) paw = [255 + 25 * Math.sin((b.t - 0.45) * 23), 62, 0.25]; if (b.t >= 1) enter('swipe', 0.62); }
    else if (b.state === 'swipe') {
      paw = b.t < 0.42 ? [205, 105, 0.7] : b.t < 0.8 ? [350, 175, -0.7] : null;
      if (b.toy && b.t > 0.5) {
        const l = b.toy; b.toy = null;
        if (logos.includes(l)) {
          logos = logos.filter((o) => o !== l); const some = letters.filter((o) => (o.middle - l.x) * b.dir > long * 0.35); const at = some.at(b.dir > 0 ? 0 : -1) ?? letters.reduce((p, o) => (Math.abs(o.middle - l.x) < Math.abs(p.middle - l.x) ? o : p));
          flying.push({ logo: l.logo, letter: at, x0: l.x, y0: yOf(l.d) - 13 * size, x1: at.middle, y1: floor + at.base - high * 0.35, d: l.d, high: 0.6, t: 0 }); splash(l.x, yOf(b.d), 5, WATER[+dark], 0.7);
        }
      }
      if (b.t >= 1) { b.rest = 3; enter('proud', 1.5); }
    }
    if (cat.turning) { want = 0; if (b.state !== 'chase' && b.state !== 'leap') pose = { ...pose, drop: Math.min(pose.drop ?? 0, 60), lean: 0, hindIn: 0, frontIn: 0, headX: 0 }; }
    // The eyes follow the pointer, or the mouse.
    const at = m && ['notice', 'stalk', 'peek'].includes(b.state) ? { x: m.x, y: yOf(m.d) - 10 } : near && [...CALM, 'play', 'come'].includes(b.state) ? near : null;
    if (at && ahead(at.x) > -long * 0.1) { const eye = cat.onHead([930, 260]); pose = { ...pose, head: (pose.head ?? 0) + clamp(Math.atan2(at.y - (yOf(b.d) + eye.y), Math.max(long * 0.35, ahead(at.x) - eye.x * b.dir)) * 0.6, -0.38, 0.34) }; }

    if (b.state !== 'leap') b.speed += clamp(want - b.speed, -(b.state === 'land' ? 2 : b.state === 'peek' ? 1.1 : 1) * rush * dt, (b.state === 'chase' ? 1 : 0.24) * rush * dt);
    if (cat.turning) { b.speed = 0; b.tilt = 0; }
    const moved = b.arc ? b.speed * dt : Math.min(b.speed * dt, Math.max(0, edge() - long * 0.3)); const s = sizeOf(b.d); const room = 1150 * cat.unit; let heading = null; // room: the floor between front and back
    if (b.arc) {
      const a = b.arc; const along = () => a.wide * Math.cos(a.t) + (a.out * a.shift * Math.sin(a.t)) / 2; const way = Math.hypot(along(), (room / 2) * Math.sin(a.t)); a.t = Math.min(Math.PI, a.t + moved / Math.max(way, 1));
      heading = a.from + a.turn * Math.atan2((room / 2) * Math.sin(a.t), along()); b.x = a.x + a.out * a.wide * Math.sin(a.t) + (a.shift * (1 - Math.cos(a.t))) / 2; b.d = lerp(a.d, a.to, (1 - Math.cos(a.t)) / 2); b.dir = Math.cos(heading) >= 0 ? 1 : -1;
      if (a.t >= Math.PI) { heading = a.from + a.turn * Math.PI; b.side = a.to; b.dir = -a.out; b.arc = null; b.tilt = 0; }
    } else if (moved > 0) {
      // A little nearer or further: it walks there at a small angle.
      const deep = b.side ? 1 : ['chase', 'leap', 'land', 'pin', 'hold', 'toLogo', 'swipe'].includes(b.state) ? 0.14 : 0;
      b.tilt = lerp(b.tilt, clamp(((b.d - deep) * room) / (long * 0.5), -0.12, 0.12), 1 - Math.exp(-5 * dt)); heading = Math.round(cat.heading / Math.PI) * Math.PI + b.dir * b.tilt;
      b.x += b.dir * moved * Math.cos(b.tilt); b.d = clamp(b.d - (Math.sin(b.tilt) * moved) / room, 0, 1);
    }
    for (const step of cat.update(dt, { moved: moved / s, heading, target: pose, air, paw, quick })) {
      const hard = clamp(b.speed / long, 0, 2); ring(b.x + step.x * s, b.d - step.z / room, (10 + hard * 9) * size);
      if (hard > 1) splash(b.x + step.x, yOf(b.d), 2, WATER[+dark], 0.5);
    }
    if (m?.state === 'carried') { const mouth = cat.onHead(BITE); m.d = b.d; m.side = b.side; m.dir = b.dir; m.h = wrap(cat.heading + (b.dir > 0 ? 0.3 : -0.3)); m.x = b.x + mouth.x * s; m.up = -mouth.y * s; } else if (m?.state === 'held') { m.x = lerp(m.x, b.x + b.dir * long * 0.31, 1 - Math.exp(-20 * dt)); m.d = lerp(m.d, b.d + 0.03, 1 - Math.exp(-9 * dt)); }
  }

  // ---- Rain water washes the floor beside the word when three dead mice lie there, and the cat is not in its way.
  function wash(dt) {
    if (!wave) {
      full = pile().length > 2 ? full + dt : 0; const away = !state.hunt || b.x < place - long * 1.1;
      if (full > 2.5 && away && !b.arc && !['carry', 'lay'].includes(b.state)) { wave = { from: word[1] + 4 * size, x: word[1] + 4 * size, t: 0 }; for (let i = 0; i < 4; i++) ring(wave.x + i * 9 * size, between(0, 0.6), 50 * size, undefined, true); }
      return;
    }
    wave.t += dt; wave.x += 330 * size * Math.min(1, wave.t * 1.6) * dt;
    if (wave.x < wide && Math.random() < dt * 50) splash(wave.x + 16 * size, yOf(between(0, 0.4)) - 12 * size, 1, WATER[1], 0.7);
    for (const m of mice) if (m.x < wave.x && m.x > wave.from) {
      if (m.state === 'dead') { m.state = 'washed'; m.t = 0; splash(m.x, yOf(0.2), 6, WATER[1], 0.8); } else if (m.state === 'run' && !m.side && wave.x < wide && m.fear < 1) { forget(m); m.pause = 0; m.alert = 0; m.fear = 1.5; m.goal = { x: wide + 200, side: 0, act: 'rest' }; }
    }
    for (const l of logos) if (!isBack(l.d) && l.x > wave.from && Math.abs(l.x - wave.x) < 14 * size) l.push = 240 * size;
    if (wave.x > wide + 260 * size) wave = null;
  }

  function drawWave(c) {
    if (!wave) return;
    const { x, from } = wave; const low = yOf(0) + 9 * size; const top = yOf(0.6); const up = 62 * size * Math.min(1, wave.t * 1.8); const w = Math.min(105 * size, (x - from) / 1.5); const run = Math.min(330 * size, (x - from) / 1.5); const blue = dark ? [96, 134, 186] : [125, 165, 214]; const leave = clamp((wide + 260 * size - x) / (260 * size), 0, 1);
    c.save(); c.beginPath(); c.rect(from, 0, wide, tall); c.clip();
    // Behind the crest a thin film of water runs out.
    c.save(); c.translate(x - run * 0.5, (low + top) / 2); c.scale(run + 1, (low - top) * 0.75);
    const film = c.createRadialGradient(0, 0, 0, 0, 0, 1); film.addColorStop(0, css(blue, 0.6 * leave)); film.addColorStop(0.6, css(blue, 0.35 * leave)); film.addColorStop(1, css(blue, 0)); c.fillStyle = film; c.fillRect(-1, -1, 2, 2); c.restore();
    const body = c.createLinearGradient(0, low - up, 0, low); body.addColorStop(0, css([226, 238, 252], 0.85)); body.addColorStop(0.35, css(blue, 0.62)); body.addColorStop(1, css(blue, 0.3)); c.fillStyle = body;
    c.beginPath(); c.moveTo(x - w * 1.5, low); c.bezierCurveTo(x - w * 0.8, low - up * 0.25, x - w * 0.5, low - up, x, low - up); c.bezierCurveTo(x + w * 0.24, low - up, x + w * 0.3, low - up * 0.55, x + w * 0.12, low - up * 0.45); c.bezierCurveTo(x + w * 0.16, low - up * 0.2, x + w * 0.3, low, x + w * 0.5, low); c.fill();
    c.strokeStyle = css([255, 255, 255], 0.8); c.lineWidth = 2.2 * size; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - w * 0.42, low - up * 0.88); c.bezierCurveTo(x - w * 0.2, low - up * 1.04, x + w * 0.2, low - up * 1.02, x + w * 0.2, low - up * 0.58); c.stroke();
    c.restore();
  }

  // ---- One frame
  function step(dt) {
    clock += dt;
    if ((wait -= dt) < 0) { wait = between(1.2, 2.6); if (mice.filter((m) => !m.dead).length < (wide < 600 ? 2 : 3)) addMouse(); }
    if ((rainOf -= dt) < 0) { rainOf = between(4, 8); if (logos.length < 2) dropLogo(between(word[0], word[1]), LANE[Math.random() < 0.7 ? 0 : 1], floor + 20); }
    if (state.hunt) think(dt);
    wash(dt);
    mice = mice.filter((m) => moveMouse(m, dt) || (forget(m), false)); for (const m of mice) if (m.state === 'still') m.up = lerp(m.up, 0, 1 - Math.exp(-12 * dt));
    for (const l of logos) moveLogo(l, dt);
    flying = flying.filter((f) => { f.t += dt / 0.55; f.x = lerp(f.x0, f.x1, f.t); f.y = lerp(f.y0, f.y1, f.t) - Math.sin(Math.min(1, f.t) * Math.PI) * high * f.high; if (f.t >= 1) fill(f.letter, f.x1, f.logo); return f.t < 1; });
    sparks = sparks.filter((s) => { s.vy += 680 * dt; s.x += s.vx * dt; s.y += s.vy * dt; return (s.life -= dt) > 0; });
    rings = rings.filter((r) => (r.life -= dt * 1.4) > 0);
    glows = glows.filter((g) => (g.life -= dt * 1.4) > 0);
  }

  function shadow(c, x, y, w, h, a) {
    c.save(); c.translate(x, y); c.scale(w, h); const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    const rgb = dark ? '0 0 0' : '30 38 60'; g.addColorStop(0, `rgb(${rgb} / ${a})`); g.addColorStop(0.5, `rgb(${rgb} / ${a * 0.55})`); g.addColorStop(1, `rgb(${rgb} / 0)`);
    c.fillStyle = g; c.fillRect(-1, -1, 2, 2); c.restore();
  }

  const badge = (c, logo, x, y, r, turn = 0) => { c.save(); c.translate(x, y); c.rotate(turn); drawBadge(c, logo, r, dark); c.restore(); };

  // Puts every mouse into its field of the shared picture, before anything is copied from there.
  function pose(m) {
    const { cellH, footYFrac, aspect } = m.kind; const lies = ['dead', 'washed'].includes(m.state); const w = 80 * m.scale; m.q = w / 340; const at = (m.way / (w * 0.62)) * 4;
    const limp = lies || (m.dead && m.state === 'carried'); const stands = lying(m) || ['toss', 'squabble'].includes(m.state) || m.speed < 6; const one = limp ? 4 : m.state === 'carried' ? 2 : stands ? 0 : Math.floor(at) % 4;
    // Sniffing: the nose goes up and down fast. Running: a small rock between the four pictures makes them flow.
    const sniff = m.state === 'held' ? Math.sin(clock * 34) * 0.07 : m.state === 'squabble' ? -0.16 + 0.08 * Math.sin(clock * 27) : (m.state === 'run' && stands && m.pause > 0) || (m.look > 0 && m.state === 'dive' && !m.speed) ? Math.sin(clock * 30) * 0.018 : stands ? 0 : Math.sin((at * Math.PI) / 2) * 0.025;
    m.one = one; m.hop = stands ? 0 : Math.abs(Math.sin((at * Math.PI) / 4)) * 1.6 * m.scale;
    // Its pivot goes from the feet to the scruff, and to the middle of the body when it lies.
    const foot = footYFrac * cellH; const grip = [218, 48]; const flat = Math.min(1, Math.abs(m.roll) / 0.85); const pivot = [lerp(211, grip[0], m.hang), lerp(lerp(foot, 78, flat), grip[1], m.hang)]; m.lift = flat * (1 - m.hang) * 33; m.pivot = pivot;
    const bend = Math.max(m.hang, 0.001); const light = dark ? [0.84, 0.87, 0.97] : [1, 1, 1];
    m.put = herd?.draw({ kind: m.kind, frame: one, pivot, heading: m.h, roll: m.roll * (1 - m.hang), tilt: m.tilt + sniff, droop: [0.013 * bend + (limp ? 0.003 : 0), 0.012 * bend + (limp ? 0.002 : 0), 0.4 + 0.6 * bend, 0.4 + 0.9 * bend], light: m.dead ? light.map((v) => v * 0.94) : light });
  }

  function mouse(c, m) {
    if (!m.put) return;
    const badgeAt = () => {
      if (!m.logo) return; const { noseXFrac, noseYFrac } = m.kind.frames[m.one % 4]; const r = Math.max(8.5, 11.5 * m.scale); const far = (noseXFrac * 340 - m.pivot[0]) * m.q + r * 0.5;
      c.save(); c.translate(far * Math.cos(m.h), (noseYFrac * m.kind.cellH - m.pivot[1]) * m.q + far * Math.sin(m.h) * 0.1 + 2 * m.scale); badge(c, m.logo, 0, 0, r); c.restore();
    };
    const away = Math.sin(m.h) < -0.4; if (away) badgeAt();
    c.save(); if (m.state === 'squabble') c.translate(Math.sin(clock * 38) * 2.4 * m.scale, 0); c.translate(0, -m.lift * m.q - m.hop); c.scale(m.q, m.q * (m.state === 'held' ? 0.8 : 1)); m.put(c); c.restore();
    if (!away) badgeAt();
  }

  function drawCat(c) {
    const y = yOf(b.d); const s = sizeOf(b.d); const up = b.up; const thin = 1 - clamp(up / (long * 0.25), 0, 0.7);
    c.save(); c.translate(b.x, y); c.scale(s, s);
    c.globalAlpha = (dark ? 0.24 : 0.17) * thin; c.save(); c.scale(1, 0.5); cat.draw(c, 0, up, -1); c.restore(); c.globalAlpha = 1;
    shadow(c, 0, -3 * size, long * (0.26 + 0.16 * Math.abs(Math.cos(cat.heading))), 9 * size, (dark ? 0.5 : 0.26) * thin);
    for (const paw of cat.paws()) shadow(c, paw.x, paw.z * 0.1 - 2 * size, 15 * size, 3.6 * size, (dark ? 0.75 : 0.5) * clamp(1 - (paw.y + up) / (24 * size), 0, 1));
    cat.draw(c, 0, -up); c.restore();
  }

  function drawMouse(c, m) {
    const y = yOf(m.d); const s = sizeOf(m.d) / sizeOf(LANE[0]); const thin = 1 - clamp(m.up / (60 * size), 0, 0.8);
    if (!m.up) { c.save(); c.translate(m.x, y + 1); c.scale(s, -0.44 * s); c.globalAlpha = dark ? 0.26 : 0.2; mouse(c, m); c.restore(); }
    if (m.state !== 'carried') shadow(c, m.x, y, (14 + 20 * Math.abs(Math.cos(m.h))) * m.scale * s, 4.5 * m.scale, (dark ? 0.7 : 0.42) * thin);
    c.save(); c.translate(m.x, y - m.up); c.scale(s, s); mouse(c, m); c.restore();
    // The upper lip of the cat closes over it.
    if (m.state === 'carried' && Math.abs(Math.sin(cat.heading)) < 0.3) {
      const lip = cat.onHead([966, 312]); const k = sizeOf(b.d); c.save(); c.translate(b.x, y); c.scale(k, k); c.beginPath(); c.ellipse(lip.x, lip.y, 40 * cat.unit, 21 * cat.unit, 0, 0, 7); c.clip(); cat.draw(c, 0, 0); c.restore();
    }
  }

  function drawLogo(c, l) {
    const y = yOf(l.d); const r = Math.max(9.5, 14 * size) * sizeOf(l.d); const up = l.h + r * Math.max(1, 1.28 * Math.sin(l.turn + Math.PI / 4)); // on its corner it stands higher
    if (l.h < r) { c.save(); c.globalAlpha = 0.24 * (1 - l.h / r); c.translate(l.x, y); c.scale(1, -0.7); badge(c, l.logo, 0, -up, r, l.turn); c.restore(); }
    shadow(c, l.x, y, r * 1.2, r * 0.35, 0.5 * clamp(1 - l.h / (90 * size), 0, 1)); badge(c, l.logo, l.x, y - up, r, l.turn);
  }

  function cutLetters(c) {
    const k = high / 190; c.save(); c.globalCompositeOperation = 'destination-out'; c.lineWidth = 35; c.miterLimit = 10;
    for (const [i, { path }] of shapes.entries()) { c.save(); c.translate(letters[i].x, floor + letters[i].base - high); c.scale(k, k); c.stroke(path); c.restore(); }
    c.restore();
  }

  function render() {
    behind.clearRect(0, 0, wide, tall);
    back.clearRect(0, 0, wide, tall); front.clearRect(0, 0, wide, tall); const c = front;
    for (const g of glows) {
      const go = 1 - g.life; const y = g.y - go * high * 0.55; const r = Math.max(g.w * 0.95, 30) * (0.75 + go * 0.55);
      const light = c.createRadialGradient(g.x, y, 2, g.x, y, r); light.addColorStop(0, css(g.rgb, 0.5 * g.life)); light.addColorStop(1, css(g.rgb, 0)); c.fillStyle = light; c.fillRect(g.x - r, y - r, r * 2, r * 2);
    }
    for (const r of rings) { const c = isBack(r.d) ? back : front; const w = 3 + (1 - r.life) * r.r; c.strokeStyle = css(r.rgb, (r.strong ? 0.5 : 0.24) * r.life); c.lineWidth = r.strong ? 1.5 : 1; c.beginPath(); c.ellipse(r.x, r.y, w, Math.max(1, w * 0.22), 0, 0, 7); c.stroke(); }
    if (state.hunt) cat.paint(dark ? [0.8, 0.83, 0.95] : [1.04, 1.04, 1.06]);
    herd?.begin(); for (const m of mice) pose(m);
    // Far things first. What lies under the cat or hangs from its mouth goes with the cat.
    const all = [...logos.map((one) => ({ d: one.d, draw: (p) => drawLogo(p, one) })), ...mice.map((one) => ({ d: one.d + (one.state === 'held' ? 0.02 : one.state === 'carried' ? (Math.sin(cat.heading) < -0.2 ? 0.01 : -0.01) : 0), draw: (p) => drawMouse(p, one) }))];
    if (state.hunt) all.push({ d: b.d, draw: drawCat });
    for (const one of all.sort((p, q) => q.d - p.d)) if (isBack(one.d)) { one.draw(back); one.draw(behind); }
    cutLetters(behind); front.globalAlpha = 0.95; front.drawImage(behind.canvas, 0, 0, wide, tall); front.globalAlpha = 1;
    for (const one of all) if (!isBack(one.d)) one.draw(front);
    drawWave(front);
    for (const f of flying) badge(f.t < 0.5 && isBack(f.d) ? back : front, f.logo, f.x, f.y, Math.max(9.5, 14 * size), f.t * 7);
    for (const s of sparks) { c.fillStyle = css(s.rgb, clamp(s.life / s.all, 0, 1) * 0.85); c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill(); }
  }

  let asked = 0;
  const frame = (now) => {
    asked = 0; const dt = Math.min(0.05, (now - (before || now)) / 1000); before = now;
    if (!state.paused) step(dt);
    render(); wake();
  };
  // Nothing runs while the picture stands still or nobody can see it.
  const wake = () => { if (!asked && shown && !state.paused) asked = requestAnimationFrame(frame); else if (!asked) before = 0; };
  const redraw = () => { state.paused = still(); layout(); render(); wake(); };

  const off = new AbortController(); const { signal } = off;
  addEventListener('pointermove', (event) => { const r = rain.getBoundingClientRect(); pointer = { x: event.clientX - r.left, y: event.clientY - r.top, at: clock }; }, { passive: true, signal });
  document.documentElement.addEventListener('pointerleave', () => { pointer = null; }, { signal });
  // A short click on the floor calls the cat.
  let pressed = 0; box.addEventListener('pointerdown', () => { pressed = performance.now(); }, { signal });
  box.addEventListener('click', (event) => {
    if (performance.now() - pressed > 350 || event.target.closest('a, button') || !state.hunt || state.paused || !['pet', 'play', 'come', 'nap', 'wash', 'stretch', ...CALM].includes(b.state)) return;
    const r = rain.getBoundingClientRect(); const x = event.clientX - r.left; const y = event.clientY - r.top;
    if (b.state === 'nap') { if (y > floor - high * 1.1) { b.energy = Math.max(b.energy, 0.5); enter('blink', 1.1); } return; }
    if (y < floor - high * 1.1 || Math.abs(x - b.x) < long * 0.45) return;
    b.goal = { x: x - Math.sign(x - b.x) * long * 0.4 }; b.rest = 3; enter('come');
  }, { signal });
  box.addEventListener('row', () => { layout(); render(); }, { signal });
  const eyes = [new MutationObserver(redraw), new ResizeObserver(redraw), new IntersectionObserver(([entry]) => { shown = entry.isIntersecting; wake(); })];
  eyes[0].observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme'] }); eyes[0].observe(box, { attributes: true, attributeFilter: ['class'] });
  eyes[1].observe(box); eyes[2].observe(box);
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', redraw, { signal });
  // The rain stays when the reader goes to another page, the cat and the mice do not.
  stop = () => { delete box.scene; off.abort(); for (const eye of eyes) eye.disconnect(); cancelAnimationFrame(asked); shown = false; for (const pen of [back, front]) pen.canvas.remove(); };

  rain.after(back.canvas, front.canvas);
  layout();
  // When nothing moves, the cat sits beside the word.
  if (state.paused && cat) for (let i = 0; i < 90; i++) cat.update(1 / 60, { moved: 0, target: POSES.sit });
  redraw();
  box.scene = { state, brain: b, addMouse, step, render, enter, view: () => ({ mice, wave, place, logos, flying, floor, wide, high, long, word, cat }) }; // for tests
}
