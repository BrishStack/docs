// The cat: one picture, bent by bones. All numbers are pixels of the picture that art/cat-layers.webp was cut from, where the cat looks to the right.
// The paws lead: each one stays on its spot of the floor until it lifts, and the legs are solved from there.
const REACH = { left: -220, top: -60, wide: 1520, high: 880 }; // what the canvas shows
const SHEET = [1152, 1070]; const SCALE = 0.6; const MID = 540; const FLOOR = 776;
const TALL = 680;

const clamp = (v, low, high) => Math.max(low, Math.min(high, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const turn = ([x, y], a) => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
const angle = (a, b) => Math.atan2(b[1] - a[1], b[0] - a[0]);
const far = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
// A bone moves its rest point to a new place, turned by an angle.
const bone = (rest, to, a) => { const [x, y] = turn(rest, a); return [Math.cos(a), Math.sin(a), to[0] - x, to[1] - y]; };
const move = ([c, s, x, y], p) => [p[0] * c - p[1] * s + x, p[0] * s + p[1] * c + y];

const FRONT = { joints: [[750, 450], [700, 595], [748, 715], [768, FLOOR]], bend: 1, soft: [46, 30] };
const HIND = { joints: [[400, 470], [450, 590], [335, 655], [355, 745], [372, FLOOR]], bend: -1, soft: [46, 30, 18] };
const TAIL = [[345, 400], [306, 510], [245, 595], [160, 620], [70, 588]];
const PELVIS = [420, 470]; const WIDE = 40; // from the middle of the cat to its legs
const FACE = 0.7; // the face is painted looking this far towards us
const CHEST = [730, 470]; const NECK = [815, 360];

// How much each bone of a chain pulls at a point: it changes softly around every joint.
function chain(joints, soft, p) {
  const out = []; let left = 1;
  for (let i = 1; i < joints.length - 1; i++) {
    const a = angle(joints[i - 1], joints[i]); const b = angle(joints[i], joints[i + 1]);
    const n = [Math.cos(a) + Math.cos(b), Math.sin(a) + Math.sin(b)]; const long = Math.hypot(...n);
    const t = smooth(-soft[i - 1], soft[i - 1], ((p[0] - joints[i][0]) * n[0] + (p[1] - joints[i][1]) * n[1]) / long);
    out.push(left * (1 - t)); left *= t;
  }
  return [...out, left];
}

// How thick the cat is at each point of the sheet: round at the outline, full in the middle.
function thickness(sheet) {
  const k = 4; const wide = Math.ceil(SHEET[0] / k); const high = Math.ceil(SHEET[1] / k);
  const c = document.createElement('canvas'); c.width = wide; c.height = high;
  const pen = c.getContext('2d', { willReadFrequently: true }); pen.drawImage(sheet, 0, 0, wide, high);
  const { data } = pen.getImageData(0, 0, wide, high); const deep = new Float32Array(wide * high);
  const at = (x, y) => (x < 0 || y < 0 || x >= wide || y >= high ? 0 : deep[y * wide + x]);
  for (let i = 0; i < deep.length; i++) deep[i] = data[i * 4 + 3] > 90 ? 1e4 : 0;
  for (let y = 0; y < high; y++) for (let x = 0; x < wide; x++) deep[y * wide + x] = Math.min(deep[y * wide + x], at(x - 1, y) + k, at(x, y - 1) + k, at(x - 1, y - 1) + k * 1.4, at(x + 1, y - 1) + k * 1.4);
  for (let y = high - 1; y >= 0; y--) for (let x = wide - 1; x >= 0; x--) deep[y * wide + x] = Math.min(deep[y * wide + x], at(x + 1, y) + k, at(x, y + 1) + k, at(x + 1, y + 1) + k * 1.4, at(x - 1, y + 1) + k * 1.4);
  const inside = (x, y) => at(Math.round(x / k), Math.round(y / k));
  const deepAt = (x, y, most) => { const d = clamp(inside(x, y) - k, 0, most); return Math.sqrt(d * (2 * most - d)); };
  // The nearest place on the outline for a point just outside of it. There both halves of the cat meet without a gap.
  deepAt.snap = (x, y) => {
    if (inside(x, y) > 0) return [x, y];
    let best = null; let close = 24;
    for (let v = -24; v <= 24; v += k) for (let u = -24; u <= 24; u += k) { const d = Math.hypot(u, v); if (d < close && inside(x + u, y + v) > 0) { close = d; best = [x + u, y + v]; } }
    return best ?? [x, y];
  };
  return deepAt;
}

function grid(x0, y0, wide, high, sheetX, sheetY, weigh, thick) {
  const step = 16; const nx = Math.ceil(wide / step); const ny = Math.ceil(high / step);
  const rest = []; const deep = []; const uv = []; const weights = []; const index = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
    let x = (i / nx) * wide; let y = (j / ny) * high; if (thick.snap) { const [u, v] = thick.snap(sheetX + x, sheetY + y); x = u - sheetX; y = v - sheetY; }
    rest.push([x0 + x, y0 + y]); deep.push(thick(sheetX + x, sheetY + y, x0 + x)); uv.push((sheetX + x) / SHEET[0], (sheetY + y) / SHEET[1]); weights.push(weigh([x0 + x, y0 + y]));
    if (i < nx && j < ny) { const a = j * (nx + 1) + i; const b = a + nx + 1; index.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  return { rest, deep, weights, uv: new Float32Array(uv), index: new Uint16Array(index), at: new Float32Array(rest.length * 3) };
}

// The halves reach 14 past the middle, so that their soft edges lie on fur and not on air.
// Bones of the body: pelvis, chest, head, then the four of the tail.
const body = (deep) => grid(0, 0, 1152, 690, 0, 0, (p) => {
  const [x, y] = p;
  const edge = y < 505 ? lerp(366, 327, clamp((y - 380) / 125, 0, 1)) : lerp(327, 303, clamp((y - 505) / 95, 0, 1));
  const tail = clamp((edge + 8 - x) / 26, 0, 1) * smooth(380, 440, y);
  const chest = smooth(430, 690, x); const head = smooth(-48, 40, (x - 830) * 0.52 - (y - 355) * 0.854);
  const rest = (1 - tail);
  return [rest * (1 - chest), rest * chest * (1 - head), rest * chest * head, ...chain(TAIL, [34, 34, 34], p).map((w) => w * tail)];
}, Object.assign((x, y) => deep(x, y, x < 330 ? 22 : x > 760 && y < 400 ? lerp(105, 76, smooth(280, 380, y)) : 88) - (x < 330 ? 5 : 14), { snap: deep.snap }));
const limb = (kind, x, wide, sheetX) => grid(x, 420, wide, 380, sheetX, 690, (p) => chain(kind.joints, kind.soft, p), () => 0);

function painter(sheet, canvas) {
  const gl = canvas.getContext('webgl2', { alpha: true, depth: true, premultipliedAlpha: true, antialias: true });
  if (!gl) return null;
  const deep = thickness(sheet);
  const meshes = { body: body(deep), front: limb(FRONT, 640, 200, 300), hind: limb(HIND, 280, 260, 0), ear: grid(795, 96, 90, 134, 695, 706, () => [0, 0, 1], () => 0) };
  let place; let shade; let hard; let away;
  const start = () => {
    const program = gl.createProgram();
    for (const [type, text] of [
      [gl.VERTEX_SHADER, `#version 300 es
        in vec3 at; in vec2 uv; uniform vec4 place; out vec2 v;
        void main() { v = uv; vec2 p = (at.xy - place.xy) / place.zw * 2. - 1.; gl_Position = vec4(p.x, -p.y, at.z / -900., 1); }`],
      [gl.FRAGMENT_SHADER, `#version 300 es
        precision mediump float; in vec2 v; uniform sampler2D sheet; uniform vec3 shade; uniform float hard; uniform float away; out vec4 colour;
        void main() { vec4 c = texture(sheet, v); vec2 p = v * vec2(1152., 1070.); if (away > 0. && p.x > 741. && p.x < 1059. && p.y > 91. && p.y < 399.) c = mix(c, texture(sheet, (p + vec2(-100., 610.)) / vec2(1152., 1070.)), away); if (hard > 0.) { if (c.a < hard) discard; c = vec4(c.rgb / c.a, 1.) * smoothstep(hard, hard + 0.35, c.a); } colour = vec4(c.rgb * shade, c.a); }`],
    ]) { const s = gl.createShader(type); gl.shaderSource(s, text); gl.compileShader(s); gl.attachShader(program, s); }
    gl.bindAttribLocation(program, 0, 'at'); gl.bindAttribLocation(program, 1, 'uv');
    gl.linkProgram(program); gl.useProgram(program);
    place = gl.getUniformLocation(program, 'place'); shade = gl.getUniformLocation(program, 'shade'); hard = gl.getUniformLocation(program, 'hard'); away = gl.getUniformLocation(program, 'away');
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    for (const mesh of Object.values(meshes)) {
      mesh.vao = gl.createVertexArray(); gl.bindVertexArray(mesh.vao);
      mesh.moving = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, mesh.moving); gl.bufferData(gl.ARRAY_BUFFER, mesh.at.byteLength, gl.DYNAMIC_DRAW);
      gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, mesh.uv, gl.STATIC_DRAW);
      gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.index, gl.STATIC_DRAW);
    }
  };
  start();
  // After sleep the browser can take the graphics card away and give it back.
  canvas.addEventListener('webglcontextlost', (event) => event.preventDefault());
  canvas.addEventListener('webglcontextrestored', start);
  return {
    // turning: parts can be in front of each other in any order, so the graphics card has to compare them.
    clear(turning, from) {
      gl.viewport(0, 0, canvas.width, canvas.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.uniform4f(place, REACH.left, REACH.top, REACH.wide, REACH.high); gl.uniform1f(hard, turning ? 0.35 : 0); gl.uniform1f(away, from);
      for (const what of [gl.DEPTH_TEST, gl.SAMPLE_ALPHA_TO_COVERAGE]) gl[turning ? 'enable' : 'disable'](what);
    },
    // put: where a bent point goes in the picture, as [x, y, towards us]. flank: 1 or -1, the side of the cat.
    draw(name, bones, light, put, flank, bent) {
      const mesh = meshes[name];
      mesh.rest.forEach((p, v) => {
        const from = bent ? bent(p) : p; const weights = mesh.weights[v]; let x = 0; let y = 0;
        weights.forEach((w, b) => { if (w) { const q = move(bones[b], from); x += q[0] * w; y += q[1] * w; } });
        const to = put(x, y, mesh.deep[v] * flank, weights); mesh.at[v * 3] = to[0]; mesh.at[v * 3 + 1] = to[1]; mesh.at[v * 3 + 2] = to[2];
      });
      gl.bindVertexArray(mesh.vao); gl.bindBuffer(gl.ARRAY_BUFFER, mesh.moving); gl.bufferSubData(gl.ARRAY_BUFFER, 0, mesh.at);
      gl.uniform3f(shade, ...light); gl.drawElements(gl.TRIANGLES, mesh.index.length, gl.UNSIGNED_SHORT, 0);
    },
  };
}

// The middle joint of two bones that must reach from a to b.
function knee(a, b, one, two, bend) {
  const long = clamp(far(a, b), Math.abs(one - two) + 1, one + two - 0.5); const way = angle(a, b);
  const open = Math.acos(clamp((one * one + long * long - two * two) / (2 * one * long), -1, 1)) * bend;
  return { mid: [a[0] + Math.cos(way + open) * one, a[1] + Math.sin(way + open) * one], end: [a[0] + Math.cos(way) * long, a[1] + Math.sin(way) * long] };
}

function bonesOf(joints, now) {
  return now.slice(0, -1).map((p, i) => bone(joints[i], p, angle(p, now[i + 1]) - angle(joints[i], joints[i + 1])));
}

// What a pose can change. Every value glides to its target, so no pose ever jumps.
const REST = { drop: 0, lean: 0, arch: 0, long: 0, headX: 0, headY: 0, head: 0, tail: 0, curl: 0, wag: 1, hindIn: 0, frontIn: 0, shut: 0, peep: 0, shake: 0, deep: 1, wiggle: 0 };

export function createCat(sheet) {
  const glass = document.createElement('canvas'); const paint = painter(sheet, glass);
  if (!paint) return null;
  const canvas = document.createElement('canvas'); const pen = canvas.getContext('2d'); const ghost = document.createElement('canvas');
  const pose = { ...REST };
  // Walking order: hind, front of the same side, then the other side. In a run both hind legs push nearly together.
  const feet = [
    { kind: HIND, name: 'hind', near: false, walk: 0.5, run: 0.1 }, { kind: FRONT, name: 'front', near: false, walk: 0.75, run: 0.56 },
    { kind: HIND, name: 'hind', near: true, walk: 0, run: 0 }, { kind: FRONT, name: 'front', near: true, walk: 0.25, run: 0.43 },
  ].map((foot) => ({ ...foot, home: foot.kind.joints.at(-1)[0] - MID, x: 0, y: 0, down: true, from: 0, fromY: 0, step: 0, tilt: 0, missed: 0, face: 0, wx: 0, wz: 0, fromX: 0, fromZ: 0, side: foot.near ? 1 : -1 }));
  // wx, wz: where a paw is on the floor. px, pz: where the cat is. All in pixels of the picture; z comes towards us.
  let unit = 0.2; let px = 0; let pz = 0; let phase = 0; let clock = Math.random() * 9; let run = 0; let gait = 0; let blink = 2; let bones = null;
  // The direction of the cat. 0: to the right, half a turn: to the left, a quarter: towards us, minus a quarter: away from us.
  let h = 0; let spin = 0; let swing = 0; let swung = 0; let striding = false; let shown = ''; let fade = 0; let age = 0; let before = 0; let turning = null;
  const sideNow = () => (Math.cos(h) >= 0 ? 1 : -1);

  // The head goes first into a turn, but never past its end: there it would show its back for a moment.
  const lookOf = (was) => { if (h === was) return h; const low = (h > was ? Math.floor(was / Math.PI + 1e-6) : Math.ceil(was / Math.PI - 1e-6) - 1) * Math.PI; return clamp(h + clamp(spin * 0.14, -0.9, 0.9), Math.min(low, h), Math.max(low + Math.PI, h)); };
  const spot = (along, side, a = h) => [px + along * Math.cos(a) - side * Math.sin(a), pz + along * Math.sin(a) + side * Math.cos(a)];
  const place = (foot, along) => { [foot.wx, foot.wz] = spot(along, foot.side * WIDE); foot.along = along; };
  const plant = (foot, steps) => { foot.down = true; foot.y = 0; foot.step = 0; steps.push({ x: (foot.wx - px) * unit, z: (foot.wz - pz) * unit }); };
  const lift = (foot) => { foot.down = false; foot.fromX = foot.wx; foot.fromZ = foot.wz; foot.fromFace = foot.face; foot.fromY = foot.y; };
  // One step: from where the paw was to a place under the cat, looking the way the cat will look.
  const stepTo = (foot, along, t, a, high) => { const go = smooth(0, 1, t); const [x, z] = spot(along, foot.side * WIDE, a); foot.wx = lerp(foot.fromX, x, go); foot.wz = lerp(foot.fromZ, z, go); foot.face = lerp(foot.fromFace, a, go); foot.y = foot.fromY * (1 - go) + Math.sin(t * Math.PI) * high; };

  // The spine as a curve on the floor. Gives the place of a point: across the picture, down, and towards us.
  const spine = (centre, bent) => (x, y, z) => {
    const curve = Math.abs(bent) < 1e-6 ? 0 : bent; // a smaller one is lost in rounding, and the body with it
    const s = x - MID; const a = centre + curve * s; const sin = Math.sin(a); const cos = Math.cos(a);
    const across = curve ? (sin - Math.sin(centre)) / curve : s * cos; const near = (curve ? (Math.cos(centre) - cos) / curve : s * sin) + z * cos;
    return [MID + across - z * sin, y + near * 0.1, near];
  };
  // The head goes first. When it comes towards us, the painted face looks straight at us halfway, and the mirrored one takes over.
  const putBody = (body, neck) => {
    const at = body(neck[0], neck[1], 0); const look = Math.atan2(Math.sin(bones.look), Math.cos(bones.look)); let a = look;
    if (look > 0) { const t = lerp(FACE, Math.PI - FACE, look / Math.PI); a = t < Math.PI / 2 ? t - FACE : t + FACE; }
    const shown = Math.cos(a) > 0 ? 1 : -1; const sin = Math.sin(a); const cos = Math.cos(a);
    return (x, y, z, w) => {
      const p = body(x, y, z); const head = w[2]; if (!head) return p;
      const base = neck[1] - 150; if (look < 0 && y < base) y = lerp(y, base, 0.85 * smooth(0.35, 0.75, -sin)); // the painted ears fold down, see paint()
      // Only one side of the head has a face to show. The other one hides behind it. From behind, both sides are fur.
      const s = x - neck[0]; if (look >= 0 && z * shown < 0) return [lerp(p[0], at[0] + s * cos, head), lerp(p[1], y + at[1] - neck[1], head), p[2] - 160 * head];
      const q = [at[0] + s * cos - z * sin, y + at[1] - neck[1] + (s * sin) * 0.1, at[2] + s * sin + z * cos + 4];
      return [lerp(p[0], q[0], head), lerp(p[1], q[1], head), lerp(p[2], q[2], head)];
    };
  };

  return {
    canvas, feet,
    get heading() { return h; },
    get turning() { return Boolean(turning); },
    // Turns round on the spot, towards us. dir: 1 to the right, -1 to the left.
    turn(dir, time = 1.1) { if (!turning && dir !== sideNow()) turning = { from: h, to: Math.round((h + Math.PI * sideNow()) / Math.PI) * Math.PI, t: 0, time }; },
    get unit() { return unit; },
    resize(tall, dpr) {
      unit = tall / TALL;
      canvas.width = glass.width = Math.ceil(REACH.wide * unit * dpr); canvas.height = glass.height = Math.ceil(REACH.high * unit * dpr);
    },
    // Puts all paws under the body, for a cat that appears at a new place.
    reset(dir = 1) { h = dir > 0 ? 0 : Math.PI; spin = 0; turning = null; phase = 0; run = 0; Object.assign(pose, REST); for (const foot of feet) { place(foot, foot.home); Object.assign(foot, { y: 0, down: true, step: 0, face: h }); } },

    // moved: pixels forward in this frame. heading: the direction, for walking in a curve. air: 0..1 in a jump, else null. paw: where the near front paw goes, or null.
    // Gives back the paws that touched the floor in this frame.
    update(dt, { moved, heading = null, target = {}, air = null, paw = null, quick = 7 }) {
      const steps = []; clock += dt; age += dt; fade = Math.max(0, fade - dt / lerp(0.13, 0.045, Math.min(1, Math.abs(spin) / 4)));
      const was = h;
      if (turning) { turning.t += dt / turning.time; h = lerp(turning.from, turning.to, smooth(0, 1, turning.t)); if (turning.t >= 1) { h = turning.to; turning = null; } } else if (heading !== null) h = heading;
      spin = lerp(spin, dt ? (h - was) / dt : 0, 1 - Math.exp(-22 * dt));
      const ahead = moved / unit; px += ahead * Math.cos(h); pz += ahead * Math.sin(h); const speed = dt ? ahead / dt : 0;
      run = lerp(run, smooth(700, 1500, speed), 1 - Math.exp(-9 * dt));
      for (const key in REST) pose[key] = lerp(pose[key], target[key] ?? REST[key], 1 - Math.exp(-quick * dt));

      const pace = clamp(speed / 370, 0.45, 1); const sweep = lerp(205 * pace, 250, run); const duty = lerp(0.62, 0.3, run);
      const going = speed > 25; const walking = (going || Math.abs(spin) > 0.5 || turning) && air === null;
      // Turning needs steps too, also on the spot. A paw lands a little further round than the body is.
      const rate = Math.max(going ? (speed * duty) / sweep : 0, Math.abs(spin) * 0.75); if (walking) phase = (phase + rate * dt) % 1;
      const lead = clamp((spin * duty) / Math.max(rate, 0.6) / 2, -0.7, 0.7); const reach = going ? sweep / 2 : 0; if (walking && !striding) { phase = feet.find((foot) => foot.near && foot.name === 'hind').walk + duty - 0.02; } striding = walking;
      const toFace = Math.round(h / Math.PI) * Math.PI; const straight = Math.abs(Math.sin(h)) < 0.3 ? h : toFace;
      for (const foot of feet) {
        const front = foot.kind === FRONT; const closer = foot.side === sideNow(); const home = foot.home + (front ? 12 : 18) * (going ? 1 : 0) + (front ? pose.frontIn : pose.hindIn);
        const along = (foot.wx - px) * Math.cos(h) + (foot.wz - pz) * Math.sin(h); let tilt = 0;
        if (paw && front && closer && !turning) {
          if (foot.down) lift(foot);
          const t = 1 - Math.exp(-26 * dt); place(foot, lerp(along, paw[0], t)); foot.y = lerp(foot.y, paw[1], t); tilt = paw[2]; foot.step = 0; foot.face = h;
        } else if (air !== null) {
          // Stretch out in the first half, bring the hind legs forward for the landing.
          const [x, y] = front ? [foot.home + lerp(150, 62, air), lerp(150, 0, smooth(0.35, 1, air))] : [foot.home + lerp(-170, 95, smooth(0.3, 0.95, air)), lerp(40, 60, Math.sin(air * Math.PI)) * (1 - smooth(0.8, 1, air))];
          if (foot.down) lift(foot);
          const t = 1 - Math.exp(-20 * dt); place(foot, lerp(along + ahead, x + (closer ? 0 : 26), t)); foot.y = lerp(foot.y, y, t); foot.step = 0; foot.face = h;
          tilt = front ? -0.5 * (1 - air) : 0.9 * (1 - air);
        } else if (walking) {
          const u = (((phase - lerp(foot.walk, foot.run, run)) % 1) + 1) % 1; foot.step = 0;
          if (u < duty) { if (!foot.down) plant(foot, steps); } else {
            if (foot.down) lift(foot);
            const s = (u - duty) / (1 - duty); stepTo(foot, home + reach, s, h + lead, lerp(front ? 46 : 36, 105, run) * clamp(pace, 0.5, 1));
            tilt = Math.sin(Math.min(1, s * 1.25) * Math.PI) * (front ? 1.05 : 0.75) * (going ? 1 : 0.5);
          }
        } else if (!foot.down || foot.step || (!feet.some((other) => other.step) && (Math.abs(along - home) > 26 || Math.abs(foot.face - straight) > 0.2))) {
          // Standing: paws that are not under the body come back, one after the other.
          if (!foot.step) { lift(foot); foot.step = 0.0001; }
          foot.step = Math.min(1, foot.step + dt / 0.24); stepTo(foot, home, foot.step, straight, 20); tilt = Math.sin(foot.step * Math.PI) * 0.5;
          if (foot.step >= 1) plant(foot, steps);
        }
        foot.tilt = lerp(foot.tilt, tilt, 1 - Math.exp(-28 * dt));
        foot.along = (foot.wx - px) * Math.cos(h) + (foot.wz - pz) * Math.sin(h);
      }

      gait = lerp(gait, walking ? (going ? 1 : 0.5) : 0, 1 - Math.exp(-8 * dt)); const beat = phase * Math.PI * 2; const go = (1 - run) * gait; const breath = Math.sin(clock * 2.1) * pose.deep;
      const lean = pose.lean - 0.075 * run * Math.sin(beat); const long = pose.long - run * 20 * Math.cos(beat);
      const arch = pose.arch + run * 26 * Math.max(-0.35, Math.cos(beat)) + breath * 1.2;
      const drop = pose.drop + go * (15 + 3.5 * Math.cos(beat * 2)) + run * (26 + 12 * Math.cos(beat * 2 + 0.6));
      const middle = [(PELVIS[0] + CHEST[0]) / 2, 470]; const torso = bone(middle, [middle[0] + pose.wiggle * Math.sin(clock * 21) * 4, middle[1] + drop], lean);
      const at = (p, x) => { const q = move(torso, p); return [q[0] + x, q[1]]; };
      const pelvis = bone(PELVIS, at(PELVIS, -long), lean - arch * 0.0025 + go * 0.018 * Math.sin(beat * 2 + 1));
      const chest = bone(CHEST, at(CHEST, long), lean + arch * 0.0025 + go * 0.014 * Math.sin(beat * 2));
      // A cat keeps its head still while the body moves.
      const neck = move(chest, NECK); const calm = lerp(NECK[1] + pose.drop, neck[1], 0.45 + 0.4 * Math.min(1, Math.abs(pose.lean) * 6));
      const head = bone(NECK, [neck[0] + pose.headX, calm + pose.headY + breath * 1.5], pose.head + 0.012 * Math.sin(clock * 0.9) + pose.shake * 0.3 * Math.sin(clock * 48));
      let bend = lean + pose.tail; let joint = move(pelvis, TAIL[0]);
      const tail = TAIL.slice(0, -1).map((p, i) => {
        bend += pose.curl * (i ? 0.33 : 0) + pose.wag * (0.05 + i * 0.055) * Math.sin(clock * lerp(1.7, 6, run) - i * 0.85);
        const made = bone(p, joint, bend); joint = move(made, TAIL[i + 1]); return made;
      });

      const axes = [];
      const legs = feet.map((foot) => {
        const front = foot.kind === FRONT; const rest = foot.kind.joints; const off = foot.along - foot.home;
        const sole = [foot.along + MID, FLOOR - foot.y - 10 * (1 - Math.cos(h) * foot.side)];
        let now;
        if (front) {
          const heel = foot.tilt + (foot.down ? clamp((-off - 50) / 190, 0, 0.5) : 0);
          const root = move(chest, rest[0]); root[0] += clamp(off, -120, 120) * 0.16;
          const [x, y] = turn([rest[3][0] - rest[2][0], rest[3][1] - rest[2][1]], heel); const goal = [sole[0] - x, sole[1] - y];
          const { mid, end } = knee(root, goal, far(rest[0], rest[1]), far(rest[1], rest[2]), foot.kind.bend);
          foot.missed = far(end, goal); now = [root, mid, end, [end[0] + x, end[1] + y]];
        } else {
          const heel = foot.tilt + (foot.down ? clamp((-off - 60) / 260, 0, 0.45) : 0); const shin = clamp(-off / 330, -0.35, 0.6) + foot.tilt * 0.5 + (pose.drop > 40 ? -pose.drop / 420 : 0);
          const root = move(pelvis, rest[0]);
          const p = turn([rest[4][0] - rest[3][0], rest[4][1] - rest[3][1]], heel); const ankle = [sole[0] - p[0], sole[1] - p[1]];
          const m = turn([rest[3][0] - rest[2][0], rest[3][1] - rest[2][1]], shin); const goal = [ankle[0] - m[0], ankle[1] - m[1]];
          const { mid, end } = knee(root, goal, far(rest[0], rest[1]), far(rest[1], rest[2]), foot.kind.bend);
          foot.missed = far(end, goal); const down = [end[0] + m[0], end[1] + m[1]]; now = [root, mid, end, down, [down[0] + p[0], down[1] + p[1]]];
        }
        axes.push(now); return bonesOf(rest, now);
      });
      bones = { body: [pelvis, chest, head, ...tail], legs, axes, arch, breath, neck: [neck[0] + pose.headX, calm + pose.headY], look: lookOf(was), curve: clamp(spin * 0.00045, -0.0026, 0.0026) };
      bones.put = spine(h, bones.curve);
      // The drop on the collar hangs from its ring and swings when the cat speeds up or brakes.
      if (dt) { const pull = clamp((speed - before) / dt / 9000, -1, 1) * -sideNow(); before = speed; swung += (-90 * (swing + pull * 0.7) - 5 * swung) * dt; swing = clamp(swing + swung * dt, -1, 1); }
      if ((blink -= dt) < -0.16) blink = 2 + Math.random() * 4;
      return steps;
    },

    paint(light) {
      const put = putBody(bones.put, bones.neck); const loose = Math.abs(Math.sin(h)) > 0.13 || Math.abs(Math.sin(bones.look)) > 0.13; const from = Math.sin(bones.look); paint.clear(loose, loose ? smooth(0.12, 0.75, -from) : 0);
      // The side of the cat that we see, and which legs are the near ones, change while it turns.
      const legs = feet.map((foot, i) => {
        const fx = Math.cos(foot.face); const fz = Math.sin(foot.face); const z = foot.side * WIDE; const near = Math.cos(h) * foot.side; const b = bones.legs[i];
        // A leg is round: from every side it is about as wide. So only its middle line turns, and its width stays.
        const line = bones.axes[i]; const c = Math.cos(lerp(h, foot.face, 0.5)); const width = (y) => (c < 0 ? -1 : 1) * Math.max(lerp(0.12, 0.7, smooth(540, 690, y)), Math.abs(c));
        const middle = (y) => { const n = Math.max(0, line.findIndex((p, j) => j === line.length - 2 || y < line[j + 1][1])); return lerp(line[n][0], line[n + 1][0], clamp((y - line[n][1]) / (line[n + 1][1] - line[n][1] || 1), 0, 1)); };
        const onFloor = [foot.wx - px + MID, foot.wz - pz]; const sole = foot.along + MID;
        const put = (x, y) => {
          if (!loose) return bones.put(x, y, z);
          const m = middle(y); const low = smooth(560, 720, y); const p = bones.put(m, y, z); const near = onFloor[1] + (m - sole) * fz; const q = [onFloor[0] + (m - sole) * fx, y + near * 0.1, near];
          return [lerp(p[0], q[0], low) + (x - m) * width(y), lerp(p[1], q[1], low), lerp(p[2], q[2], low)];
        };
        return { near, draw: () => paint.draw(foot.name, b, light.map((v) => v * lerp(0.7, 1, clamp((near + 1) / 2, 0, 1))), put, 1) };
      }).sort((a, b) => a.near - b.near);
      const bent = ([x, y]) => [x, y - bones.arch * Math.sin(clamp((x - 360) / 420, 0, 1) * Math.PI) + (y > 440 ? bones.breath * 0.02 * (y - 440) * smooth(420, 600, x) * (1 - smooth(780, 900, x)) : 0)];
      legs.slice(0, 2).forEach((leg) => leg.draw());
      (loose ? [1, -1] : [1]).forEach((flank) => paint.draw('body', bones.body, light, put, flank, bent));
      legs.slice(2).forEach((leg) => leg.draw());
      // From behind both ears are seen, one on each side. The painted ones fold into the middle there.
      if (from < 0 && loose) for (const flank of [1, -1]) { const base = bones.neck[1] - 150; const wide = 0.95 * smooth(0.25, 0.7, -from); paint.draw('ear', bones.body, light, (x, y) => { const y0 = y - bones.neck[1] + NECK[1]; const p = put(838, base, flank * 46, [0, 0, 1]); return [p[0] + (x - 838) * wide * lerp(0.3, 1, smooth(100, 205, y0)) * flank, p[1] + (y - base) * 0.62 * smooth(0.35, 0.75, -from), p[2] - 40]; }, 1); }
      const k = canvas.width / REACH.wide;
      pen.setTransform(1, 0, 0, 1, 0, 0); 
      // When the other side of the face takes over, or the way of drawing changes, the old picture fades into the new one.
      const now = `${loose}${from >= 0 && Math.cos(bones.look) >= 0}`; if (now !== shown) { if (age < 0.1 && ghost.width === canvas.width) fade = 0.8; shown = now; } age = 0;
      pen.clearRect(0, 0, canvas.width, canvas.height); if (fade) { pen.globalAlpha = fade; pen.drawImage(ghost, 0, 0); pen.globalCompositeOperation = 'lighter'; pen.globalAlpha = 1 - fade; } pen.drawImage(glass, 0, 0); pen.globalAlpha = 1; pen.globalCompositeOperation = 'source-over';
      if (!fade) { ghost.width = canvas.width; ghost.height = canvas.height; ghost.getContext('2d').drawImage(canvas, 0, 0); } // without the drop, that one is drawn on top
      const lids = Math.max(pose.shut, blink > 0 ? 0 : Math.sin((-blink / 0.16) * Math.PI)); const eyes = [lids, pose.peep ? lids * (1 - pose.peep) : lids];
      if (from < -0.25 || pose.head > 0.36) return;
      const ringAt = move(bones.body[1], [891, 398]); const ring = putBody(bones.put, bones.neck)(ringAt[0], ringAt[1], 0, [0, 1, 0]);
      pen.setTransform(k, 0, 0, k, (ring[0] - REACH.left) * k, (ring[1] - REACH.top) * k); pen.rotate(swing);
      pen.drawImage(sheet, 560 * SCALE, 700 * SCALE, 34 * SCALE, 54 * SCALE, -17, 2, 34, 54); pen.setTransform(1, 0, 0, 1, 0, 0);
      if (loose || lids < 0.05) return;
      const [c, s, x, y] = bones.body[2];
      if (sideNow() < 0) { pen.translate(canvas.width, 0); pen.scale(-1, 1); pen.translate((REACH.wide - 2 * (MID - REACH.left)) * -k, 0); }
      pen.transform(c * k, s * k, -s * k, c * k, (x - REACH.left) * k, (y - REACH.top) * k);
      pen.fillStyle = `rgb(${light.map((v) => 132 * v).join(' ')})`;
      for (const [ex, ey, w, tall, shut] of [[915, 255, 24, 22, eyes[1]], [986, 253, 11, 20, eyes[0]]]) {
        pen.save(); pen.beginPath(); pen.rect(ex - 40, ey - tall - 2, 80, shut * (tall * 2 + 4)); pen.clip();
        pen.beginPath(); pen.ellipse(ex, ey, w, tall, 0, 0, 7); pen.fill(); pen.restore();
        if (shut > 0.9) { pen.strokeStyle = 'rgb(38 40 48 / .75)'; pen.lineWidth = 3.5; pen.beginPath(); pen.ellipse(ex, ey + 3, w * 0.92, tall * 0.42, 0, 0.1, Math.PI - 0.1); pen.stroke(); }
      }
    },

    // Where the paws are, in pixels from the middle of the cat.
    paws: () => feet.map((foot) => ({ x: (foot.wx - px) * unit, z: (foot.wz - pz) * unit, y: foot.y * unit, down: foot.down })),

    // A point of the head in pixels from the paws, such as the mouth.
    onHead(point) { const q = move(bones.body[2], point); const p = putBody(bones.put, bones.neck)(q[0], q[1], 0, [0, 0, 1]); return { x: (p[0] - MID) * unit, y: (p[1] - FLOOR) * unit }; },

    // Draws the cat with its paws on (x, y). flip: upside down, for the wet floor.
    draw(c, x, y, flip = 1) {
      c.save(); c.translate(x, y); c.scale(unit, flip * unit);
      c.drawImage(canvas, REACH.left - MID, REACH.top - FLOOR, REACH.wide, REACH.high); c.restore();
    },
  };
}
