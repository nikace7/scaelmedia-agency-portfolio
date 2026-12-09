// Copies the rendered 3D scenes the site uses from ../assets (git-ignored, too heavy for the repo) into public/scenes.
// Runs before dev and build. Add a scene here when a section starts using it.
import { cpSync, existsSync } from 'node:fs';

const FRAMES = ['clip2-envelope-opens', 'clip3-sheet-to-flows', 'clip4-flows-to-cards', 'clip5-cards-to-chart'];
const LOOPS = ['clip1-hero-loop-pingpong.mp4', 'clip8-ambient-loop-pingpong.mp4'];

const src = new URL('../../assets/', import.meta.url);
const out = new URL('../public/scenes/', import.meta.url);
const jobs = [
  ...FRAMES.flatMap(f => [[`frames/${f}`, f], [`frames/mobile/${f}`, `mobile/${f}`]]),
  ...LOOPS.flatMap(v => [[`video/${v}`, v], [`video/mobile/${v}`, `mobile/${v}`]]),
];

const missing = jobs.filter(([from]) => !existsSync(new URL(from, src)));
if (missing.length) {
  console.error(`Scene files missing from assets/: ${missing.map(([from]) => from).join(', ')}`);
  process.exit(1);
}
for (const [from, to] of jobs) cpSync(new URL(from, src), new URL(to, out), { recursive: true });
console.log(`Scenes copied: ${FRAMES.length} frame sequences, ${LOOPS.length} loops (desktop and portrait).`);
