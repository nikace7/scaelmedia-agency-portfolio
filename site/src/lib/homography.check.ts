// Self-check: every corner of the box must land on its quad corner. Run: node src/lib/homography.check.ts
import assert from 'node:assert/strict';
import { quadMatrix, type Point } from './homography.ts';

const quad: Point[] = [[465, 321], [629, 321], [626, 727], [469, 732]];
const [w, h] = [600, 1500];
const m = quadMatrix(w, h, quad).slice(9, -1).split(',').map(Number);
const apply = (x: number, y: number) => {
  const W = m[3] * x + m[7] * y + m[15];
  return [(m[0] * x + m[4] * y + m[12]) / W, (m[1] * x + m[5] * y + m[13]) / W];
};
([[0, 0], [w, 0], [w, h], [0, h]] as const).forEach(([x, y], i) => {
  const [px, py] = apply(x, y);
  assert.ok(Math.abs(px - quad[i][0]) < 0.05 && Math.abs(py - quad[i][1]) < 0.05, `corner ${i}: ${px},${py}`);
});
console.log('homography ok');
