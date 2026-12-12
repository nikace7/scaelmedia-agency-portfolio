// Finds the lit phone screens in a rendered frame and prints each one's four corners, left to right, as JSON.
// Used for site/src/data/phone-screens.ts. Run: node tools/find-screens.mjs <frame.webp> [debug.png]
// A screen is a blob of warm, bright pixels. Its corners are rounded, so instead of taking extreme pixels, each edge
// gets a straight line fitted to its middle part, and the corners are where neighbouring lines meet.
// With a second argument, writes the frame with the found outlines drawn in red, to check them by eye.
import { execFileSync } from 'node:child_process';

const [file, debug] = process.argv.slice(2);
const [w, h] = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', file]).toString().trim().split(',').map(Number);
const px = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', file, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1e8 });

const RB_MIN = 35; // red minus blue: the screens glow amber, the bezels are silver
const LUM_MIN = 80;
const EDGE_SPAN = [0.2, 0.8]; // the part of each edge used for its line, clear of the rounded corners

const on = new Uint8Array(w * h);
for (let i = 0; i < w * h; i++) {
  const r = px[i * 3], g = px[i * 3 + 1], b = px[i * 3 + 2];
  if (r - b > RB_MIN && (r + g + b) / 3 > LUM_MIN) on[i] = 1;
}

// Connected blobs (4-neighbour), keeping the big ones.
const lab = new Int32Array(w * h);
const blobs = [];
for (let s = 0, n = 0; s < w * h; s++) {
  if (!on[s] || lab[s]) continue;
  n++;
  const stack = [s], pixels = [];
  lab[s] = n;
  while (stack.length) {
    const i = stack.pop();
    pixels.push(i);
    const x = i % w;
    for (const j of [x > 0 ? i - 1 : -1, x < w - 1 ? i + 1 : -1, i - w, i + w]) {
      if (j >= 0 && j < w * h && on[j] && !lab[j]) { lab[j] = n; stack.push(j); }
    }
  }
  if (pixels.length > w * h * 0.004) blobs.push(pixels);
}

// Least-squares line v = a·u + b through points [u, v].
const fit = pts => {
  const n = pts.length, su = pts.reduce((s, p) => s + p[0], 0), sv = pts.reduce((s, p) => s + p[1], 0);
  const suu = pts.reduce((s, p) => s + p[0] * p[0], 0), suv = pts.reduce((s, p) => s + p[0] * p[1], 0);
  const a = (n * suv - su * sv) / (n * suu - su * su);
  return { a, b: (sv - a * su) / n };
};

const screens = blobs.map(pixels => {
  const rows = new Map(), cols = new Map();
  for (const i of pixels) {
    const x = i % w, y = (i / w) | 0;
    const r = rows.get(y) ?? [x, x]; rows.set(y, [Math.min(r[0], x), Math.max(r[1], x)]);
    const c = cols.get(x) ?? [y, y]; cols.set(x, [Math.min(c[0], y), Math.max(c[1], y)]);
  }
  const middle = map => {
    const keys = [...map.keys()].sort((p, q) => p - q);
    const [lo, hi] = EDGE_SPAN.map(f => keys[0] + f * (keys.at(-1) - keys[0]));
    return keys.filter(k => k >= lo && k <= hi);
  };
  const ys = middle(rows), xs = middle(cols);
  // Left and right edges as x = a·y + b; top and bottom as y = a·x + b. Pixel edges sit half a pixel out.
  const left = fit(ys.map(y => [y, rows.get(y)[0] - 0.5]));
  const right = fit(ys.map(y => [y, rows.get(y)[1] + 0.5]));
  const top = fit(xs.map(x => [x, cols.get(x)[0] - 0.5]));
  const bottom = fit(xs.map(x => [x, cols.get(x)[1] + 0.5]));
  // Corner of a vertical edge x = a·y + b and a horizontal edge y = c·x + d.
  const meet = (v, hz) => {
    const y = (hz.a * v.b + hz.b) / (1 - hz.a * v.a);
    return [+(v.a * y + v.b).toFixed(1), +y.toFixed(1)];
  };
  return [meet(left, top), meet(right, top), meet(right, bottom), meet(left, bottom)];
}).sort((p, q) => p[0][0] - q[0][0]);

console.log(JSON.stringify({ width: w, height: h, quads: screens }));

if (debug) {
  const out = Buffer.from(px);
  const dot = (x, y) => {
    const i = (Math.round(y) * w + Math.round(x)) * 3;
    if (x >= 0 && y >= 0 && x < w && y < h) { out[i] = 255; out[i + 1] = 0; out[i + 2] = 0; }
  };
  for (const q of screens) {
    q.forEach((p, k) => {
      const r = q[(k + 1) % 4];
      for (let t = 0; t <= 1; t += 0.001) dot(p[0] + (r[0] - p[0]) * t, p[1] + (r[1] - p[1]) * t);
    });
  }
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${w}x${h}`, '-i', '-', debug], { input: out });
}
