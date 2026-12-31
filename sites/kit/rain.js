// The rain at the end of each front page. The others have it too, but hidden: the footer stays when the page changes without a reload.
// The name stands on a wet floor, its letters are glasses, and the logos are the clouds.
// From back to front: a wash of colour, far rain, the reflection, soft shadows, rain that fills the letters, the letters, near rain out of focus.
const box = document.querySelector('.rain');
const canvas = box?.querySelector('canvas');
const pen = canvas?.getContext('2d');
/** The home page of the docs. */
const home = () => document.querySelector('.front-docs-minimal');
if (pen) start();
themes();
fromExample();

/** Links of a live example have addresses that only the example knows. In a new tab they end at the page that is not there. */
function fromExample() {
  const heading = document.querySelector('main h1');
  const from = document.referrer;
  if (heading?.textContent !== 'Page not found' || !from.startsWith(`${location.origin}/`) || from === location.href) return;
  const text = document.createElement('p');
  text.textContent = 'Was it a link of a live example? Its pages are only inside that example. ';
  const back = document.createElement('a');
  back.href = from;
  back.textContent = 'Back to the example';
  text.append(back);
  heading.nextElementSibling.after(text);
}

/** The menu for light, dark or device in the header. press reads the choice on the next page, and keeps it there too. */
function themes() {
  const menu = document.querySelector('header .theme');
  const { classList, dataset } = document.documentElement;
  const picks = [...menu?.querySelectorAll('[data-theme-pick]') ?? []];
  const mark = () => picks.forEach((pick) => pick.setAttribute('aria-pressed', String(pick.dataset.themePick === dataset.theme)));
  for (const pick of picks) pick.addEventListener('click', () => {
    const theme = pick.dataset.themePick;
    classList.remove('light', 'dark', 'device'); classList.add(theme); dataset.theme = theme;
    try { localStorage.setItem('press-theme', theme); } catch {}
    menu.open = false; menu.querySelector('summary').focus();
  });
  new MutationObserver(mark).observe(document.documentElement, { attributeFilter: ['data-theme'] });
  mark();
}

function start() {
  const { row, colours } = JSON.parse(box.dataset.rain);
  // In the order of the rainbow, so that neighbours blend well.
  const names = Object.keys(colours); const last = names.length - 1;
  const rgb = Object.fromEntries(names.map((name) => [name, colours[name].map((hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)))]));
  const css = (c, a = 1) => `rgb(${c[0] | 0} ${c[1] | 0} ${c[2] | 0} / ${a})`;
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
  const rand = (size) => (Math.random() - 0.5) * size;
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const toggle = box.querySelector('[data-rain-toggle]');
  const HIGH = 190; const LINE = 34; const PART = 0.035;
  const layer = () => { const c = document.createElement('canvas'); return [c, c.getContext('2d')]; };
  const [word, wordPen] = layer(); const [mirror, mirrorPen] = layer(); const [soft, softPen] = layer();
  // Kept in normal memory: from the graphics card, Safari draws broken spots into it.
  const wash = document.createElement('canvas'); const washPen = wash.getContext('2d', { willReadFrequently: true });
  const sprites = new Map();

  let glasses = []; let drops = []; let sparks = []; let rings = [];
  let wide = 0; let tall = 0; let scale = 1; let k = 1; let high = 0; let floor = 0; let top = 0; let ink = ''; let dark = false;
  let raining = !calm.matches; let seen = false; let running = false; let before = 0; let clock = 0; let risen = calm.matches ? 9 : -1; let sharp = 2; let slow = 0;
  let pick = names[0]; let hold = null; let cloud = null; let at = null; let wind = 0;
  let grade = 0; let tint = rgb[pick][1]; const eye = { x: 0, y: 0 }; const owed = { far: 0, mid: 0, near: 0 };

  // Which ends of a letter's lines are free. There the outline has to close.
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.style.cssText = 'position:absolute;width:0;height:0'; svg.setAttribute('stroke-width', LINE); svg.setAttribute('fill', 'none'); box.append(svg);
  const letters = row.all.map(({ d, x }, i) => {
    const parts = d.split(/(?=M)/).map((part) => { const path = document.createElementNS(svg.namespaceURI, 'path'); path.setAttribute('d', part); svg.append(path); return path; });
    const lines = parts.map((path, j) => {
      const part = path.getAttribute('d'); const long = path.getTotalLength();
      return { path: new Path2D(part), long, free: part.includes('Z') ? null : [0, long].map((where) => !parts.some((other, o) => o !== j && other.isPointInStroke(path.getPointAtLength(where)))) };
    });
    return { path: new Path2D(d), lines, x, w: (row.all[i + 1]?.x ?? row.wide + 24) - 24 - x };
  });
  svg.remove();

  /** A picture of one letter, with room around it for the soft edges. */
  function sprite(letter, paint) {
    const [c, p] = layer(); const m = MARGIN();
    c.width = Math.ceil((letter.w * k + 2 * m) * scale); c.height = Math.ceil((high + 2 * m) * scale);
    p.setTransform(k * scale, 0, 0, k * scale, m * scale, m * scale); p.lineWidth = LINE; p.miterLimit = 10; paint(p, c); return c;
  }
  const MARGIN = () => Math.max(8, high * 0.08);
  /** The drop of the logos: round, with one square corner. */
  function dropSprite(color, blur) {
    const key = `${color}|${blur}`; if (sprites.has(key)) return sprites.get(key);
    const [c, p] = layer(); c.width = c.height = 96; p.translate(48, 48);
    if (blur) { const g = p.createRadialGradient(0, 0, 0, 0, 0, 46); g.addColorStop(0, css(color, 0.5)); g.addColorStop(0.7, css(color, 0.6)); g.addColorStop(0.84, css(color, 0.5)); g.addColorStop(1, css(color, 0)); p.fillStyle = g; p.fillRect(-48, -48, 96, 96); }
    else {
      p.rotate(-Math.PI / 4); const g = p.createLinearGradient(-20, 24, 24, -24); g.addColorStop(0, css(mix(color, [255, 255, 255], 0.45))); g.addColorStop(0.6, css(color)); g.addColorStop(1, css(mix(color, [255, 255, 255], 0.2)));
      p.fillStyle = g; p.beginPath(); p.moveTo(0, -30); p.lineTo(30, -30); p.lineTo(30, 0); p.arc(0, 0, 30, 0, Math.PI * 1.5); p.fill();
      p.fillStyle = 'rgb(255 255 255 / .55)'; p.beginPath(); p.ellipse(-12, 8, 5, 9, 0.2, 0, 7); p.fill();
    }
    sprites.set(key, c); return c;
  }

  function lay() {
    const size = canvas.getBoundingClientRect(); if (!size.width) return;
    wide = size.width; tall = size.height; scale = Math.min(devicePixelRatio || 1, wide > 1600 ? 1.5 : 2, sharp);
    ink = getComputedStyle(canvas).color; dark = Number(/[\d.]+/.exec(ink.replace('oklch(', ''))[0]) > (ink.startsWith('rgb') ? 128 : ink.includes('%') ? 50 : 0.5);
    // On the home page of the docs a cat walks around the word: free floor on both sides, and two lines on a high, narrow page.
    const front = home(); const two = front && tall > wide * 0.85 && wide < 1200; const flat = front && tall < 400; const dock = flat ? 58 : 84;
    const lines = two ? [[0, 5], [5, 10]] : [[0, 10]]; const widths = lines.map(([a, b]) => letters[b - 1].x + letters[b - 1].w - letters[a].x);
    const room = wide - 2 * (!front ? clamp(wide * 0.035, 16, 64) : two ? clamp(wide * 0.15, 42, 190) : clamp(wide * 0.125, 60, 230));
    k = Math.min(room / Math.max(...widths), front ? ((tall - dock) * (two ? 0.21 : flat ? 0.4 : 0.32)) / HIGH : Infinity); high = HIGH * k; floor = Math.round(tall - high * (flat ? 0.22 : 0.5) - dock - (front ? clamp((tall - 560) * 0.14, 0, 96) : 0)); // On a high window the word comes up a little, and home.css brings the clouds down.
    const line = two ? high * 1.2 : 0; top = Math.floor(floor - high * 1.75 - line);
    // Where each letter stands. `base` is above the floor for the upper line. The cat needs this too.
    const place = letters.map((letter, i) => { const at = lines.findIndex(([, b]) => i < b); return { x: (wide - widths[at] * k) / 2 + (letter.x - letters[lines[at][0]].x) * k, w: letter.w * k, base: at < lines.length - 1 ? -line : 0 }; });
    box.row = { high, floor, letters: place };
    canvas.width = Math.round(wide * scale); canvas.height = Math.round(tall * scale);
    word.width = canvas.width; word.height = Math.round((floor - top) * scale); mirror.width = canvas.width; mirror.height = Math.round(high * 0.62 * scale);
    soft.width = Math.max(64, Math.round(wide / (high * 0.1))); soft.height = Math.max(8, Math.round((floor - top + high * 0.4) / (high * 0.1))); wash.width = 96; wash.height = 48;
    const edge = clamp(2.7, 1.3 / k, 9); const old = glasses; const m = MARGIN();
    glasses = letters.map((letter, i) => {
      const lineOut = (p, color) => {
        p.strokeStyle = color; p.stroke(letter.path); p.globalCompositeOperation = 'destination-out'; p.lineWidth = LINE - 2 * edge; p.strokeStyle = '#000';
        for (const { path, long, free } of letter.lines) { if (free) { const [a, b] = free.map((yes) => (yes ? edge : 0)); p.setLineDash([0, a, long - a - b, 9999]); } p.stroke(path); p.setLineDash([]); }
        p.globalCompositeOperation = 'source-over'; p.lineWidth = LINE;
      };
      const mask = sprite(letter, (p) => { p.strokeStyle = '#000'; p.stroke(letter.path); });
      // All but the letter. To cut this away is much faster in Safari than to keep what is inside.
      const outside = sprite(letter, (p, c) => { p.save(); p.setTransform(1, 0, 0, 1, 0, 0); p.fillRect(0, 0, c.width, c.height); p.globalCompositeOperation = 'destination-out'; p.drawImage(mask, 0, 0); p.restore(); });
      const rim = sprite(letter, (p) => { const g = p.createLinearGradient(0, 0, letter.w * 0.6, HIGH); g.addColorStop(0, dark ? '#fff' : '#2b2f36'); g.addColorStop(0.5, dark ? '#b9c2cf' : '#0c0c0c'); g.addColorStop(1, dark ? '#fff' : '#3a4049'); lineOut(p, g); });
      // The glass itself: a little milk, light from the upper left, and shade at the lower right, all within the letter.
      const body = sprite(letter, (p) => { const g = p.createLinearGradient(0, 0, 0, HIGH); g.addColorStop(0, dark ? 'rgb(255 255 255 / .16)' : 'rgb(255 255 255 / .92)'); g.addColorStop(1, dark ? 'rgb(255 255 255 / .05)' : 'rgb(255 255 255 / .5)'); p.strokeStyle = g; p.stroke(letter.path); });
      const shine = sprite(letter, (p, c) => {
        const far = 9999; const px = k * scale;
        for (const [x, y, blur, color] of [[-4, -6, 14, dark ? 'rgb(0 0 0 / .5)' : 'rgb(20 28 70 / .2)'], [3.5, 4, 3, dark ? 'rgb(255 255 255 / .55)' : 'rgb(255 255 255 / .95)']]) { p.save(); p.setTransform(px, 0, 0, px, m * scale - far, m * scale); p.shadowColor = color; p.shadowBlur = blur * px; p.shadowOffsetX = far + x * px; p.shadowOffsetY = y * px; const [o, q] = layer(); o.width = c.width; o.height = c.height; q.setTransform(px, 0, 0, px, m * scale, m * scale); q.lineWidth = LINE; q.miterLimit = 10; lineOut(q, '#000'); p.setTransform(1, 0, 0, 1, 0, 0); p.drawImage(o, -far, 0); p.restore(); }
        p.save(); p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'destination-in'; p.drawImage(mask, 0, 0); p.restore();
      });
      const w = letter.w * k; const count = Math.max(8, Math.round(w / 6)); const t = (letter.x + letter.w / 2) / row.wide;
      // Read from a copy: a browser moves a picture that was read out of the graphics card.
      const [probe, probePen] = layer(); probe.width = mask.width; probe.height = 1; probePen.drawImage(mask, 0, -Math.round((m + high - 2) * scale)); const bottom = probePen.getImageData(0, 0, mask.width, 1).data; const feet = [];
      for (let p = Math.round(m * scale); p < mask.width; p += 4) if (bottom[p * 4 + 3] > 200) feet.push(p / scale - m);
      const near = clamp(t * last, 0, last); const low = Math.floor(near);
      // Each letter has its own canvas for its water. One for all has to be copied ten times a frame, which is very slow in Safari.
      const [pot, potPen] = layer(); pot.width = mask.width; pot.height = mask.height;
      return { pot, potPen, x: place[i].x, w, outside, rim, body, shine, feet, t, i, base: place[i].base, up: new Float32Array(count), speed: new Float32Array(count), drip: 0,
        off: old[i]?.off ?? (risen > 0 ? 0 : high * 1.4), offSpeed: 0, tilt: 0, tiltSpeed: 0,
        layers: old[i]?.layers ?? [{ name: names[Math.min(last, low + 1)], part: 0.24 + ((i * 7) % 5) * 0.035 }, { name: names[low], part: 0.24 + ((i * 3) % 4) * 0.05 }] };
    });
    draw(); box.dispatchEvent(new Event('row'));
  }

  const level = (g) => g.layers.reduce((sum, { part }) => sum + part, 0);
  const headY = (g) => floor + g.base - high + g.off;
  const surface = (g, x) => headY(g) + high * (1 - level(g)) - g.up[clamp(Math.round(((x - g.x) / g.w) * (g.up.length - 1)), 0, g.up.length - 1)];
  const push = (g, x, force) => { const c = ((x - g.x) / g.w) * (g.up.length - 1); for (let i = 0; i < g.up.length; i++) g.speed[i] += force * Math.exp(-((i - c) ** 2) / 5); };
  const rock = (g, force) => { for (let i = 0; i < g.up.length; i++) g.speed[i] += force * (i / (g.up.length - 1) - 0.5); };
  const fill = (g, name, part) => {
    // A colour that is near the top gets more, so that mixed rain makes no thin stripes.
    const same = g.layers.slice(-3).findLast((each) => each.name === name); const more = Math.min(part, Math.max(0, 1 - level(g)));
    if (same) same.part += more; else if (more) g.layers.push({ name, part: more });
    g.drip += part - more; if (g.layers.length > 6) g.layers[0].part -= 0.012;
  };
  const splash = (x, y, color, n, power = 1) => { for (let i = 0; i < n && sparks.length < 200; i++) sparks.push({ x, y, vx: rand(190) * power, vy: (-70 - Math.random() * 150) * power, color, life: 0.5, r: 1 + Math.random() * 1.7 }); };
  const ring = (x, y, color, size) => { if (rings.length < 46) rings.push({ x, y, color, size, life: 1 }); };
  /** `z` is the depth: below 1 behind the letters, 1 at the letters, above 1 between them and the visitor. */
  function add(x, y, z, name, vy, vx = 0) {
    if (drops.length > 460) return null;
    const color = rgb[name][Math.random() < 0.3 ? 0 : Math.random() < 0.75 ? 1 : 2];
    const d = { x, y, z, name, color, r: clamp(wide * 0.0042, 2.6, 7) * (0.75 + Math.random() * 0.5) * z, vx, vy, past: new Set(), end: z === 1 ? floor + high * (0.03 + Math.random() * 0.3) : z < 1 ? floor - high * 0.03 + high * 0.1 * z : tall + 60 };
    drops.push(d); return d;
  }
  const nameAt = (x) => (grade > 0.35 && Math.random() < 0.8 ? pick : names[clamp(Math.round((x / wide) * last + Math.sin(clock * 0.2) * 0.9 + rand(1.1)), 0, last)]);

  function step(time) {
    clock += time; const soften = (rate) => 1 - Math.exp(-rate * time); const size = wide / 1440;
    if (risen >= 0 && risen < 9) risen += time;
    // The eye follows the pointer slowly; everything takes its own share of that.
    const gx = at ? at.x / wide - 0.5 : 0; const gy = at ? at.y / tall - 0.5 : 0; eye.x += (gx - eye.x) * soften(4); eye.y += (gy - eye.y) * soften(4); wind *= Math.exp(-1.6 * time);
    grade += ((cloud || hold ? 1 : 0) - grade) * soften(3); tint = mix(tint, rgb[pick][1], soften(5));

    owed.far += time * (raining ? 26 * size + 8 : 0) * (1 + grade); owed.mid += time * (hold ? 95 : cloud ? 60 : raining ? 7 * size + 3 : 0); owed.near += time * (raining ? 1.6 * size + 0.5 : 0) * (1 + grade);
    for (; owed.far >= 1; owed.far--) { const x = Math.random() * wide * 1.1; add(x, -20, 0.3 + Math.random() * 0.4, nameAt(x), 120); }
    for (; owed.near >= 1; owed.near--) { const x = Math.random() * wide; add(x, -60, 2.6 + Math.random() * 2.6, nameAt(x), 500); }
    for (; owed.mid >= 1; owed.mid--) {
      if (hold) add(hold.x + rand(high * 0.4), hold.y, 1, pick, 40, rand(70));
      else if (cloud) { const a = cloud.getBoundingClientRect(); const b = canvas.getBoundingClientRect(); add(a.left + a.width / 2 - b.left + rand(a.width * 0.9), a.bottom - b.top - 28, 1, pick, 60, rand(60)); }
      else { const x = Math.random() * wide; add(x, -12, 1, nameAt(x), 160); }
    }
    drops = drops.filter((d) => {
      d.vy += (d.z < 1 ? 500 * d.z + 150 : 1250) * time; d.vx += wind * d.z * time * 3; d.x += d.vx * time; d.y += d.vy * time;
      if (d.z !== 1) { if (d.z < 1 && d.y > d.end) { if (Math.random() < 0.3) ring(d.x, d.end, d.color, 9 * d.z); return false; } return d.y < d.end; }
      for (const g of glasses) {
        const y = headY(g); if (d.past.has(g) || d.x < g.x || d.x > g.x + g.w || d.y < y) continue;
        if (d.y > floor + g.base) { d.past.add(g); continue; }
        if (d.y >= surface(g, d.x)) { fill(g, d.name, PART); push(g, d.x, -Math.min(130, 40 + d.vy * 0.08)); g.offSpeed += 7; splash(d.x, d.y - 2, d.color, 2); return false; }
      }
      if (d.y > d.end) { ring(d.x, d.end, d.color, 26 * Math.sqrt(size) + 8); splash(d.x, d.end, d.color, 2, 0.5); return false; }
      return true;
    });
    sparks = sparks.filter((s) => { s.life -= time; s.vy += 850 * time; s.x += s.vx * time; s.y += s.vy * time; return s.life > 0; });
    rings = rings.filter((r) => { r.life -= time * 1.15; return r.life > 0; });

    // Every glass is full: they jump, one after the other, and throw up what they hold.
    if (glasses.every((g) => level(g) > 0.8)) for (const g of glasses) {
      for (let i = 0; i < 26; i++) { const x = g.x + Math.random() * g.w; add(x, surface(g, x), 1, g.layers[i % g.layers.length].name, -tall * (0.6 + Math.random() * 1.1), rand(wide * 0.4))?.past.add(g); }
      for (const each of g.layers) each.part *= 0.3; g.offSpeed = -high * (3 + Math.random() * 1.5); g.tiltSpeed += rand(3);
    }
    for (const g of glasses) {
      // A letter rises out of the water, one after the other. Near the pointer it lifts and leans.
      const ready = risen > 0.15 + g.i * 0.075; const dx = at && at.y > top - high * 0.6 ? (at.x - g.x - g.w / 2) / (high * 0.8) : 9; const near = Math.exp(-dx * dx);
      const goal = !ready ? high * 1.4 : calm.matches ? 0 : -high * 0.13 * near + (raining ? Math.sin(clock * 1.1 + g.i * 0.7) * high * 0.008 : 0); const lean = ready && !calm.matches ? clamp(dx, -1.4, 1.4) * near * 0.09 : 0;
      const oldTilt = g.tilt; g.offSpeed += ((goal - g.off) * 85 - g.offSpeed * 9.5) * time; g.off += g.offSpeed * time; g.tiltSpeed += ((lean - g.tilt) * 80 - g.tiltSpeed * 8) * time; g.tilt += g.tiltSpeed * time;
      rock(g, (g.tilt - oldTilt) * high * 9);
      g.drip = raining || hold || cloud ? Math.min(g.drip, 0.5) : 0;
      if (raining || hold || cloud) {
        const lost = level(g) * 0.055 * time; const low = g.layers[0]; if (low) { low.part -= lost; g.drip += lost; if (low.part <= 0.002 && g.layers.length > 1) g.layers.shift(); }
        if (g.drip >= PART && !g.base && g.feet.length && g.off < 4) { g.drip -= PART; ring(g.x + g.feet[Math.floor(Math.random() * g.feet.length)], floor + 2 + Math.random() * high * 0.05, rgb[low?.name ?? pick][1], high * 0.22); }
      }
      const { up, speed } = g; const n = up.length;
      for (let turn = 0; turn < 2; turn++) {
        for (let i = 0; i < n; i++) speed[i] += ((-38 * up[i] + 430 * (up[Math.max(0, i - 1)] + up[Math.min(n - 1, i + 1)] - 2 * up[i])) * time) / 2;
        let mean = 0; const damp = 1 - (raining ? 1.5 : 4) * time * 0.5; for (let i = 0; i < n; i++) { speed[i] *= damp; up[i] += (speed[i] * time) / 2; mean += up[i] / n; }
        for (let i = 0; i < n; i++) up[i] = clamp(up[i] - mean, -high * 0.16, high * 0.16);
      }
    }
  }

  /** The water in one glass: one smooth run of colour through all its layers. */
  function water(g) {
    const m = MARGIN(); const p = g.potPen; const full = level(g); const y = high * (1 - full); const n = g.up.length;
    p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'source-over'; p.clearRect(0, 0, g.pot.width, g.pot.height); p.setTransform(scale, 0, 0, scale, m * scale, m * scale);
    const paint = p.createLinearGradient(0, y - high * 0.02, 0, high); let sum = 0;
    for (let l = g.layers.length - 1; l >= 0; l--) {
      const { name, part } = g.layers[l]; const [light, middle, deep] = rgb[name]; const from = sum / full; sum += part; const to = sum / full; const at = (t) => clamp(from + (to - from) * t, 0, 1);
      if (l === g.layers.length - 1) paint.addColorStop(0, css(mix(light, [255, 255, 255], 0.25))); paint.addColorStop(at(0.32), css(mix(middle, light, 0.25))); paint.addColorStop(at(0.68), css(middle)); if (!l) paint.addColorStop(1, css(mix(middle, deep, 0.8)));
    }
    const line = (lift, slow) => { for (let i = 0; i < n; i++) p.lineTo((g.w * i) / (n - 1), y - g.up[i] * slow - Math.sin(clock * 1.8 * slow + i * 0.4 + g.i) * high * 0.009 - lift); };
    const area = () => { p.lineTo(g.w + m, high + m); p.lineTo(-m, high + m); p.closePath(); p.fill(); };
    // A second, paler wave behind the first gives the water depth.
    p.fillStyle = css(rgb[g.layers.at(-1)?.name ?? pick][0], 0.55); p.beginPath(); line(high * 0.028, -0.7); area(); p.fillStyle = paint; p.beginPath(); line(0, 1); area();
    p.beginPath(); line(0, 1); p.strokeStyle = 'rgb(255 255 255 / .75)'; p.lineWidth = Math.max(1, high * 0.011); p.stroke();
    p.setTransform(1, 0, 0, 1, 0, 0); p.globalCompositeOperation = 'destination-out'; p.drawImage(g.outside, 0, 0);
  }

  function drawDrops(from, to, shift) {
    for (const d of drops) {
      if (d.z < from || d.z >= to) continue; const blur = d.z > 1; const speed = Math.hypot(d.vx, d.vy); const long = blur ? 1.12 : 1 + Math.min(0.9, speed * 0.0006); const size = (d.r * 96) / 60;
      pen.save(); pen.translate(d.x - eye.x * shift * d.z, d.y - eye.y * shift * 0.4 * d.z); pen.rotate(Math.atan2(d.vy, d.vx) - Math.PI / 2); pen.scale(1 / Math.sqrt(long), long); pen.globalAlpha = clamp(d.y / 90, 0, 1) * (blur ? 0.24 : d.z < 1 ? 0.2 + d.z * 0.5 : 1);
      pen.drawImage(dropSprite(d.color, blur), -size, -size, size * 2, size * 2); pen.restore();
    }
    pen.globalAlpha = 1;
  }

  function draw() {
    const inPage = () => pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.setTransform(1, 0, 0, 1, 0, 0); pen.clearRect(0, 0, canvas.width, canvas.height); inPage(); 

    // The wash: a few large lights, drawn very small and then enlarged, which makes them soft.
    washPen.clearRect(0, 0, 96, 48);
    for (let i = 0; i <= last; i++) {
      const x = 96 * (i / last) - eye.x * 22 + Math.sin(clock * 0.23 + i * 1.9) * 5; const y = (floor / tall) * 48 - 3 + Math.cos(clock * 0.19 + i) * 4 - eye.y * 6; const color = mix(rgb[names[i]][1], tint, grade * 0.85);
      const g = washPen.createRadialGradient(x, y, 0, x, y, 21); g.addColorStop(0, css(color, dark ? 0.42 : 0.34)); g.addColorStop(1, css(color, 0)); washPen.fillStyle = g; washPen.fillRect(0, 0, 96, 48);
    }
    washPen.globalCompositeOperation = 'destination-out'; const fade = washPen.createLinearGradient(0, 0, 0, 48); fade.addColorStop(0, '#000'); fade.addColorStop(0.18, '#000'); fade.addColorStop(0.62, '#0000'); washPen.fillStyle = fade; washPen.fillRect(0, 0, 96, 48); washPen.globalCompositeOperation = 'source-over';
    pen.drawImage(wash, 0, 0, wide, tall);
    drawDrops(0, 1, 26);

    // The word, by itself.
    const m = MARGIN(); const move = -eye.x * 14;
    wordPen.setTransform(1, 0, 0, 1, 0, 0); wordPen.clearRect(0, 0, word.width, word.height); softPen.clearRect(0, 0, soft.width, soft.height);
    for (const g of glasses) {
      if (g.off > high * 1.2) continue; water(g); wordPen.save(); wordPen.setTransform(1, 0, 0, 1, 0, 0); wordPen.beginPath(); wordPen.rect(0, 0, word.width, (floor + g.base - top) * scale); wordPen.clip(); const a = Math.cos(g.tilt) * scale; const b = Math.sin(g.tilt) * scale; const cx = (g.x + g.w / 2 + move) * scale; const cy = (floor + g.base + g.off - top) * scale;
      wordPen.setTransform(a / scale, b / scale, -b / scale, a / scale, cx, cy); const x = (-g.w / 2 - m) * scale; const y = (-high - m) * scale;
      const sx = soft.width / wide; const sy = soft.height / (floor - top + high * 0.4); softPen.globalAlpha = clamp(1 - g.off / (high * 0.5), 0, 1); softPen.drawImage(g.pot, (g.x + move - m) * sx, (floor + g.base + g.off - high - m - top) * sy, (g.pot.width / scale) * sx, (g.pot.height / scale) * sy);
      wordPen.drawImage(g.body, x, y); wordPen.drawImage(g.pot, x, y); wordPen.drawImage(g.shine, x, y); wordPen.drawImage(g.rim, x, y); wordPen.restore();
    }

    // Its reflection in the wet floor, broken by the waves.
    const deep = mirror.height / scale; mirrorPen.setTransform(1, 0, 0, 1, 0, 0); mirrorPen.globalCompositeOperation = 'source-over'; mirrorPen.clearRect(0, 0, mirror.width, mirror.height);
    mirrorPen.setTransform(1, 0, 0, -1, 0, mirror.height); const reach = deep / 0.72; mirrorPen.drawImage(word, 0, word.height - reach * scale, word.width, reach * scale, 0, 0, mirror.width, mirror.height);
    mirrorPen.setTransform(1, 0, 0, 1, 0, 0); mirrorPen.globalCompositeOperation = 'destination-out'; const away = mirrorPen.createLinearGradient(0, 0, 0, mirror.height); away.addColorStop(0, 'rgb(0 0 0 / .4)'); away.addColorStop(0.5, 'rgb(0 0 0 / .78)'); away.addColorStop(1, '#000'); mirrorPen.fillStyle = away; mirrorPen.fillRect(0, 0, mirror.width, mirror.height);
    pen.setTransform(1, 0, 0, 1, 0, 0); const sea = Math.round(floor * scale); const strip = 2;
    for (let y = 0; y < mirror.height; y += strip) { const far = y / scale; const x = (Math.sin(far * 0.16 - clock * 2.1) + Math.sin(far * 0.07 + clock * 1.3)) * (0.5 + (far / deep) * 4) * scale; pen.drawImage(mirror, 0, y, mirror.width, strip, Math.round(x), sea + y, mirror.width, strip); }
    inPage();
    for (const r of rings) { const size = r.size * (1.15 - r.life); pen.globalAlpha = r.life * 0.6; pen.strokeStyle = css(r.color); pen.lineWidth = 1.4; pen.beginPath(); pen.ellipse(r.x + move, r.y, size, size * 0.27, 0, 0, 7); pen.stroke(); } pen.globalAlpha = 1;

    // Soft shadows: the water of the word, made tiny and enlarged, in its own colours; and a dark one where each letter stands.
    pen.globalAlpha = dark ? 0.26 : 0.21; for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) pen.drawImage(soft, x * high * 0.035, top + high * (0.09 + y * 0.035) - eye.y * 14, wide, floor - top + high * 0.4); pen.globalAlpha = 1;
    for (const g of glasses) { const up = clamp(-g.off / high, 0, 1); if (g.off > high * 0.9 || g.base) continue; const size = g.w * (0.62 + up * 0.5); pen.save(); pen.translate(g.x + g.w / 2 + move, floor + high * 0.02); pen.scale(1, 0.1); const s = pen.createRadialGradient(0, 0, 0, 0, 0, size); s.addColorStop(0, `rgb(8 12 32 / ${(dark ? 0.75 : 0.34) * (1 - up * 0.8)})`); s.addColorStop(1, 'rgb(8 12 32 / 0)'); pen.fillStyle = s; pen.fillRect(-size, -size, size * 2, size * 2); pen.restore(); }

    drawDrops(1, 1.01, 14); pen.drawImage(word, 0, top, wide, floor - top);
    for (const s of sparks) { pen.globalAlpha = Math.min(1, s.life * 3); pen.fillStyle = css(s.color); pen.beginPath(); pen.arc(s.x + move, s.y, s.r, 0, 7); pen.fill(); } pen.globalAlpha = 1;
    drawDrops(1.01, 9, 26);
  }

  // The small drops below the word: how full each letter is, up to where they burst.
  const small = [...box.querySelectorAll('.drops li')]; let turn = 0;
  const tell = () => {
    glasses.forEach((g, i) => { const full = Math.min(1, level(g) / 0.8); small[i].style.setProperty('--full', full === 1 ? '100%' : `${Math.round(14 + 72 * full ** 1.6)}%`); small[i].classList.toggle('full', full === 1); });
    box.style.setProperty('--tint', grade > 0.02 ? css(mix(rgb.primitives[1], tint, grade)) : css(rgb.primitives[1]));
  };
  const still = () => !raining && !hold && !cloud && !drops.length && !sparks.length && !rings.length && (risen < 0 || risen > 2) && glasses.every((g) => Math.abs(g.offSpeed) < 2 && Math.abs(g.tiltSpeed) < 0.02 && g.speed.every((v) => Math.abs(v) < 3));
  function frame(now) {
    if (!seen || document.hidden || still()) { running = false; return; }
    // A machine that cannot keep up draws fewer dots.
    slow = Math.max(0, slow + Math.min(60, now - before) - 22); if (slow > 700 && sharp > 0.75) { slow = 0; sharp = scale > 1.5 ? 1.5 : scale > 1 ? 1 : 0.75; lay(); }
    // The time of the first frame can lie before the start.
    step(clamp((now - before) / 1000, 0, 0.033)); before = now; draw();
    box.style.setProperty('--eye-x', eye.x.toFixed(4)); box.style.setProperty('--eye-y', eye.y.toFixed(4)); if (!(turn++ % 6)) tell(); requestAnimationFrame(frame);
  }
  const wake = () => { if (running || !seen) return; running = true; before = performance.now(); requestAnimationFrame(frame); };

  const place = (event) => { const size = canvas.getBoundingClientRect(); return { x: event.clientX - size.left, y: event.clientY - size.top }; };
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button) return; hold = place(event); if (event.pointerType === 'mouse') canvas.setPointerCapture(event.pointerId);
    pick = names[clamp(Math.round((hold.x / wide) * last), 0, last)];
    // A letter that is pressed jumps.
    if (!calm.matches) for (const g of glasses) if (hold.x > g.x && hold.x < g.x + g.w && hold.y > headY(g) && hold.y < floor + g.base) { g.offSpeed = -high * 3.4; g.tiltSpeed += rand(2.4); push(g, hold.x, -120); }
    wake();
  });
  box.addEventListener('pointermove', (event) => {
    if (calm.matches && !hold) return; const now = place(event); if (hold) hold = now;
    if (at) { const dx = now.x - at.x; wind = clamp(wind + dx * 0.9, -260, 260); for (const g of glasses) if (now.x > g.x && now.x < g.x + g.w && now.y > headY(g) && now.y < floor + g.base) push(g, now.x, clamp((at.y - now.y) * 5 + Math.abs(dx) * 2.4, -90, 90)); }
    at = now; wake();
  });
  for (const end of ['pointerup', 'pointercancel']) addEventListener(end, () => { hold = null; });
  box.addEventListener('pointerleave', () => { at = null; wake(); });
  for (const link of box.querySelectorAll('[data-cloud]')) {
    const over = () => { cloud = link; pick = link.dataset.cloud; wake(); }; const off = () => { if (cloud === link) cloud = null; };
    link.addEventListener('pointerenter', (event) => event.pointerType === 'mouse' && over()); link.addEventListener('pointerleave', off);
    link.addEventListener('focus', () => link.matches(':focus-visible') && over()); link.addEventListener('blur', off);
  }
  const say = () => { const bn = document.documentElement.lang === 'bn'; toggle.ariaLabel = toggle.title = raining ? (bn ? 'বৃষ্টি থামান' : 'Stop the rain') : bn ? 'বৃষ্টি নামান' : 'Let it rain'; box.classList.toggle('dryer', !raining); };
  toggle.hidden = false; say(); toggle.addEventListener('click', () => { raining = !raining; say(); wake(); });
  calm.addEventListener('change', () => { raining = !calm.matches; risen = 9; say(); wake(); });
  document.addEventListener('visibilitychange', wake);
  const look = () => { say(); if (getComputedStyle(canvas).color !== ink) lay(); };
  new MutationObserver(look).observe(document.documentElement, { attributes: true }); matchMedia('(prefers-color-scheme: dark)').addEventListener('change', look);
  new ResizeObserver(lay).observe(canvas); lay(); tell(); box.classList.add('ready');
  // Several reports can come at once. The last one is true.
  new IntersectionObserver((all) => { const entry = all.at(-1); seen = entry.isIntersecting; if (entry.intersectionRatio > 0.45 && risen < 0) risen = 0; wake(); }, { threshold: [0, 0.2, 0.46, 0.7] }).observe(canvas);
}

// The home page of the docs has a dock and a cat. When a reader comes to it from another page, without a reload, their scripts come here.
(globalThis.__pressNav ??= []).push({
  mount() {
    const main = home()?.closest('main'); if (!main) return;
    // Its styles come along with it, so nothing shows before they are there.
    main.style.opacity = '0';
    const styles = [...main.querySelectorAll('link[rel=stylesheet]')].map((link) => link.sheet || new Promise((done) => { link.onload = link.onerror = done; }));
    Promise.all(styles).then(() => { main.style.opacity = ''; });
    for (const file of ['dock.js', 'mice/scene.js']) import(`/assets/${file}`);
  },
});
