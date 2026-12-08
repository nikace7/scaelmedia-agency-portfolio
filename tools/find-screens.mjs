// Finds the lit phone screens in a rendered frame (warm, bright pixels) and prints each one's four corners, left to right.
// Used for site/src/data/phone-screens.ts. Run: node tools/find-screens.mjs <frame.webp> <width> <height>
import { execFileSync } from 'node:child_process';
const [file, W, H, rbMin = '35', lumMin = '80'] = process.argv.slice(2);
const w = +W, h = +H;
const px = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', file, '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], { maxBuffer: 1e8 });
const on = new Uint8Array(w * h);
for (let i = 0; i < w * h; i++) {
  const r = px[i * 3], g = px[i * 3 + 1], b = px[i * 3 + 2];
  if (r - b > +rbMin && (r + g + b) / 3 > +lumMin) on[i] = 1;
}
const lab = new Int32Array(w * h); let n = 0; const comps = [];
for (let s = 0; s < w * h; s++) {
  if (!on[s] || lab[s]) continue;
  n++; const st = [s]; lab[s] = n; const c = { n: 0, tl: [1e9, 0, 0], br: [-1e9, 0, 0], tr: [-1e9, 0, 0], bl: [1e9, 0, 0], minx: w, maxx: 0, miny: h, maxy: 0 };
  while (st.length) {
    const i = st.pop(); const x = i % w, y = (i / w) | 0; c.n++;
    c.minx = Math.min(c.minx, x); c.maxx = Math.max(c.maxx, x); c.miny = Math.min(c.miny, y); c.maxy = Math.max(c.maxy, y);
    if (x + y < c.tl[0]) c.tl = [x + y, x, y]; if (x + y > c.br[0]) c.br = [x + y, x, y];
    if (x - y > c.tr[0]) c.tr = [x - y, x, y]; if (x - y < c.bl[0]) c.bl = [x - y, x, y];
    for (const j of [i - 1, i + 1, i - w, i + w]) if (j >= 0 && j < w * h && on[j] && !lab[j] && Math.abs((j % w) - x) <= 1) { lab[j] = n; st.push(j); }
  }
  if (c.n > w * h * 0.004) comps.push(c);
}
comps.sort((a, b) => a.minx - b.minx);
for (const c of comps) console.log(JSON.stringify({ n: c.n, box: [c.minx, c.miny, c.maxx, c.maxy], tl: c.tl.slice(1), tr: c.tr.slice(1), br: c.br.slice(1), bl: c.bl.slice(1) }));
