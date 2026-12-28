// A logo in a small glass drop: the shape of the raindrops, the shine of the dock, a little water like in the letters.
const SHEET = 80; const ROW = 12; const R = 34; const SIDE = R * 3; // R: radius of a finished drop in pixels, drawn smaller on the page
const sheet = new Image();
const made = new Map(); let night = null;

// On dark glass, ink has to be light. Everything else keeps the colour of its company.
function lightInk() {
  const canvas = document.createElement('canvas'); canvas.width = sheet.naturalWidth; canvas.height = sheet.naturalHeight; const pen = canvas.getContext('2d', { willReadFrequently: true }); pen.drawImage(sheet, 0, 0);
  const all = pen.getImageData(0, 0, canvas.width, canvas.height); const { data } = all;
  for (let i = 0; i < data.length; i += 4) {
    const top = Math.max(data[i], data[i + 1], data[i + 2]); const seen = 0.21 * data[i] + 0.72 * data[i + 1] + 0.07 * data[i + 2];
    const k = Math.max(Math.min(1, Math.max(0, (115 - top) / 30)), Math.max(0, (105 - seen) / 105) * 0.6); // deep blue and purple get a little lighter too
    [241, 245, 252].forEach((v, j) => { data[i + j] += (v - data[i + j]) * k; });
  }
  pen.putImageData(all, 0, 0); return canvas;
}

// The outline: round, with one sharp corner at the bottom right.
function drop(c, r) { c.beginPath(); c.moveTo(0, r); c.arc(0, 0, r, Math.PI / 2, Math.PI * 2); c.lineTo(r, r * 0.72); c.quadraticCurveTo(r, r, r * 0.72, r); c.closePath(); }

function make({ at, color }, dark) {
  const canvas = document.createElement('canvas'); canvas.width = canvas.height = SIDE; const c = canvas.getContext('2d'); c.translate(SIDE / 2, SIDE / 2);
  const tint = (a) => `rgb(${[1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)).join(' ')} / ${a})`; const white = (a) => `rgb(255 255 255 / ${a})`;
  const fade = (x0, y0, x1, y1, ...stops) => { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach((s, i) => g.addColorStop(i / (stops.length - 1), s)); return g; };
  // Its glow, below it.
  c.save(); c.shadowColor = tint(dark ? 0.75 : 0.5); c.shadowBlur = R * 0.4; c.shadowOffsetY = R * 0.14; c.fillStyle = dark ? '#141a26' : '#fff'; drop(c, R * 0.96); c.fill(); c.restore();
  // The glass is clear: the glow stays outside.
  c.save(); drop(c, R); c.clip(); c.clearRect(-R, -R, R * 2, R * 2);
  c.fillStyle = dark ? fade(-R, -R, R, R, 'rgb(52 60 82 / .9)', 'rgb(17 22 34 / .86)') : fade(-R, -R, R, R, white(0.96), 'rgb(240 245 253 / .84)'); c.fillRect(-R, -R, R * 2, R * 2);
  // The water in it.
  c.beginPath(); c.moveTo(-R, R * 0.36); c.bezierCurveTo(-R * 0.4, R * 0.12, R * 0.3, R * 0.6, R, R * 0.28); c.lineTo(R, R); c.lineTo(-R, R); c.closePath(); c.fillStyle = fade(0, R * 0.2, 0, R, tint(dark ? 0.34 : 0.2), tint(dark ? 0.72 : 0.5)); c.fill();
  const size = R * 1.34; c.drawImage(dark ? (night ??= lightInk()) : sheet, (at % ROW) * SHEET, Math.floor(at / ROW) * SHEET, SHEET, SHEET, -size / 2, -size / 2, size, size);
  // Light from above.
  c.beginPath(); c.ellipse(-R * 0.08, -R * 0.74, R * 0.66, R * 0.3, -0.1, 0, 7); c.fillStyle = fade(0, -R, 0, -R * 0.44, white(dark ? 0.42 : 0.95), white(0)); c.fill(); c.restore();
  // The rim.
  drop(c, R * 0.97); c.lineWidth = R * 0.075; c.strokeStyle = dark ? fade(-R, -R, R, R, white(0.8), tint(0.9)) : fade(-R, -R, R, R, white(1), tint(0.85)); c.stroke();
  if (!dark) { drop(c, R); c.lineWidth = R * 0.03; c.strokeStyle = 'rgb(15 23 42 / .28)'; c.stroke(); }
  return canvas;
}

export function drawBadge(c, logo, r, dark) {
  if (!sheet.src) sheet.src = '/assets/mice/logos.webp'; // only when the first one is needed
  if (!sheet.complete || !sheet.naturalWidth) return;
  const key = `${logo.id}${dark}`; if (!made.has(key)) made.set(key, make(logo, dark));
  const side = (SIDE * r) / R; c.drawImage(made.get(key), -side / 2, -side / 2, side, side);
}
