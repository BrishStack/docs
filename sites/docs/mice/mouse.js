// The mice: flat pictures of a run, made round, so that a mouse can turn, hang from a mouth, or lie on its side.
// One canvas holds all of them, each in its own field; scene.js copies the fields. Numbers are pixels of the art (340 for one step of the run).
const CELL = [460, 390]; const LOW = 140; const ACROSS = 4; const DOWN = 5; const STEP = 10; const LIMP = 4; // LIMP: the fifth picture, stretched out and with closed eyes
const EYES = { house: [282, 57], harvest: [287, 60], striped: [291, 54], fancy: [286, 60], albino: [294, 54] };
const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// The sheet with one more picture: the third step of the run, with the eye shut.
function sheetOf(kind, img) {
  const { cellW: w, cellH: h } = kind; const c = document.createElement('canvas'); c.width = w * 5; c.height = h; const pen = c.getContext('2d', { willReadFrequently: true });
  pen.drawImage(img, 0, 0); pen.drawImage(img, w * 2, 0, w, h, w * LIMP, 0, w, h);
  const [ex, ey] = EYES[kind.id]; const x = w * LIMP + ex; const { data } = pen.getImageData(x - 19, ey - 3, 7, 7); const fur = [0, 1, 2].map((i) => { let sum = 0; for (let p = i; p < data.length; p += 4) sum += data[p]; return sum / 49; });
  const lid = pen.createRadialGradient(x, ey, 5, x, ey, 11); lid.addColorStop(0, `rgb(${fur.join(' ')})`); lid.addColorStop(1, `rgb(${fur.join(' ')} / 0)`); pen.fillStyle = lid; pen.fillRect(x - 11, ey - 11, 22, 22);
  pen.strokeStyle = `rgb(${fur.map((v) => v * 0.35).join(' ')} / .9)`; pen.lineWidth = 1.8; pen.lineCap = 'round'; pen.beginPath(); pen.arc(x, ey - 4, 7.5, 0.5, Math.PI - 0.5); pen.stroke();
  return c;
}

// How far each point stands out of the picture: round at the outline, full in the middle.
function reliefOf(kind, sheet) {
  const { cellW: w, cellH: h } = kind; const { data } = sheet.getContext('2d').getImageData(0, 0, w * 5, h); const wide = w * 5; const deep = new Float32Array(wide * h);
  const at = (x, y) => (x < 0 || y < 0 || x >= wide || y >= h ? 0 : deep[y * wide + x]);
  for (let i = 0; i < deep.length; i++) deep[i] = data[i * 4 + 3] > 110 ? 1e4 : 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < wide; x++) deep[y * wide + x] = Math.min(deep[y * wide + x], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.4, at(x + 1, y - 1) + 1.4);
  for (let y = h - 1; y >= 0; y--) for (let x = wide - 1; x >= 0; x--) deep[y * wide + x] = Math.min(deep[y * wide + x], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.4, at(x - 1, y + 1) + 1.4);
  const rest = []; const uv = []; const index = []; const nx = w / STEP; const ny = Math.ceil(h / STEP); const foot = kind.footYFrac * h;
  for (let f = 0; f < 5; f++) for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    let x = Math.min(w - 1, i * STEP); let y = Math.min(h - 1, (j / ny) * h);
    // A point just outside goes to the outline, where both sides of the mouse meet.
    if (!at(f * w + Math.round(x), Math.round(y))) { let near = 12; const [ox, oy] = [x, y]; for (let v = -12; v <= 12; v += 2) for (let u = -12; u <= 12; u += 2) { const d = Math.hypot(u, v); const px = Math.round(ox + u); if (d < near && px >= 0 && px < w && at(f * w + px, Math.round(oy + v))) { near = d; x = ox + u; y = oy + v; } } }
    const most = 33; const d = Math.min(most, Math.max(0, at(f * w + Math.round(x), Math.round(y)) - 1)); const legs = x > 90 ? 15 * smooth(foot * 0.68, foot * 0.86, y) : 0;
    rest.push(x, y, x > 105 ? Math.sqrt(d * (2 * most - d)) - 7 + legs : 2); uv.push((f * w + x) / wide, y / h);
    if (i < nx && j < ny) { const a = f * (nx + 1) * (ny + 1) + j * (nx + 1) + i; const b = a + nx + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  return { rest: new Float32Array(rest), uv: new Float32Array(uv), index: new Uint16Array(index), each: nx * ny * 6 };
}

const VERTEX = `#version 300 es
in vec3 rest; in vec2 uv; uniform vec2 pivot; uniform float flank, heading, roll, tilt; uniform vec4 droop; uniform vec4 field; out vec2 v;
void main() {
  v = uv; vec3 p = vec3(rest.xy - pivot, rest.z * flank);
  // droop: how fast the front and the rear bend down from the pivot, and how far.
  float way = p.x < 0. ? -1. : 1.; float bend = p.x < 0. ? droop.y : droop.x; float most = p.x < 0. ? droop.w : droop.z; float far = abs(p.x);
  if (bend > 0.) { float a = min(far * bend, most); float left = max(0., far - most / bend); vec2 q = vec2(sin(a) / bend + left * cos(a), (1. - cos(a)) / bend + left * sin(a)); p.xy = vec2(way * (q.x - sin(a) * p.y), q.y + cos(a) * p.y); }
  p.yz = vec2(p.y * cos(roll) - p.z * sin(roll), p.y * sin(roll) + p.z * cos(roll));
  p.xy = vec2(p.x * cos(tilt) - p.y * sin(tilt), p.x * sin(tilt) + p.y * cos(tilt));
  p.xz = vec2(p.x * cos(heading) - p.z * sin(heading), p.x * sin(heading) + p.z * cos(heading)); p.y += p.z * .1;
  gl_Position = vec4(p.x * field.x + field.z, -p.y * field.y + field.w, p.z / -600., 1);
}`;
const FRAGMENT = `#version 300 es
precision mediump float; in vec2 v; uniform sampler2D sheet; uniform vec3 light; out vec4 colour;
void main() { vec4 c = texture(sheet, v); if (c.a < .3) discard; colour = vec4(c.rgb / c.a * light, 1.) * smoothstep(.3, .6, c.a); }`;

export const MICE = ACROSS * DOWN;
/** pictures: a map from each kind to its loaded image. */
export function createMice(pictures) {
  const canvas = document.createElement('canvas'); const gl = canvas.getContext('webgl2', { alpha: true, depth: true, premultipliedAlpha: true, antialias: true }); if (!gl) return null;
  const kinds = new Map(); const names = {}; let unit = 1; let used = 0;
  for (const [kind, img] of pictures) { const sheet = sheetOf(kind, img); kinds.set(kind, { sheet, ...reliefOf(kind, sheet) }); }
  const start = () => {
    const program = gl.createProgram(); for (const [type, text] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); }
    gl.bindAttribLocation(program, 0, 'rest'); gl.bindAttribLocation(program, 1, 'uv'); gl.linkProgram(program); gl.useProgram(program);
    for (const name of ['pivot', 'flank', 'heading', 'roll', 'tilt', 'droop', 'field', 'light']) names[name] = gl.getUniformLocation(program, name);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    for (const one of kinds.values()) {
      one.texture = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, one.texture); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, one.sheet); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      one.vao = gl.createVertexArray(); gl.bindVertexArray(one.vao);
      for (const [i, size, data] of [[0, 3, one.rest], [1, 2, one.uv]]) { gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, size, gl.FLOAT, false, 0, 0); }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, one.index, gl.STATIC_DRAW);
    }
    for (const what of [gl.DEPTH_TEST, gl.BLEND, gl.SAMPLE_ALPHA_TO_COVERAGE]) gl.enable(what); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  };
  start(); canvas.addEventListener('webglcontextlost', (event) => event.preventDefault()); canvas.addEventListener('webglcontextrestored', start);
  return {
    canvas,
    // How many real pixels one pixel of the art gets.
    resize(to) { unit = to; canvas.width = Math.ceil(CELL[0] * ACROSS * to); canvas.height = Math.ceil(CELL[1] * DOWN * to); },
    begin() { used = 0; gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); },
    /** Draws a mouse into the next field. Its pivot, a point of the art, comes to the middle of the field at LOW from the top. Gives a function that copies it to (0, 0). */
    draw({ kind, frame = 0, pivot, heading = 0, roll = 0, tilt = 0, droop = [0, 0, 1, 1], light = [1, 1, 1] }) {
      if (used >= ACROSS * DOWN) return () => {};
      const one = kinds.get(kind); const col = used % ACROSS; const row = Math.floor(used / ACROSS); used++;
      gl.bindVertexArray(one.vao); gl.bindTexture(gl.TEXTURE_2D, one.texture); gl.uniform2f(names.pivot, ...pivot); gl.uniform1f(names.heading, heading); gl.uniform1f(names.roll, roll); gl.uniform1f(names.tilt, tilt); gl.uniform4f(names.droop, ...droop);
      gl.uniform4f(names.field, 2 / (CELL[0] * ACROSS), 2 / (CELL[1] * DOWN), ((col + 0.5) / ACROSS) * 2 - 1, 1 - ((row * CELL[1] + LOW) / (CELL[1] * DOWN)) * 2);
      for (const flank of [1, -1]) { gl.uniform1f(names.flank, flank); gl.uniform3f(names.light, ...light); gl.drawElements(gl.TRIANGLES, one.each, gl.UNSIGNED_SHORT, frame * one.each * 2); }
      const [w, h] = [CELL[0] * unit, CELL[1] * unit];
      return (c) => c.drawImage(canvas, col * w, row * h, w, h, -CELL[0] / 2, -LOW, CELL[0], CELL[1]);
    },
  };
}
