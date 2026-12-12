// Copies the rendered 3D scenes the site uses from ../assets (git-ignored, too heavy for the repo) into public/scenes.
// Runs before dev and build. Add a scene here when a section starts using it.
import { cpSync, existsSync } from 'node:fs';

const FRAMES = ['clip2-envelope-opens', 'clip3-sheet-to-flows', 'clip4-flows-to-cards'];
// The hero loop ships as its -lite copy (tools/make-lite.sh): a third of the size, same look.
const LOOPS = ['clip1-hero-loop-pingpong-lite.mp4'];

const src = new URL('../../assets/', import.meta.url);
const out = new URL('../public/scenes/', import.meta.url);
const jobs = [
  ...FRAMES.flatMap(f => [[`frames/${f}`, f], [`frames/mobile/${f}`, `mobile/${f}`]]),
  ...LOOPS.flatMap(v => [[`video/${v}`, v], [`video/mobile/${v}`, `mobile/${v}`]]),
];

// CI has no assets/ (they are not in git): SKIP_SCENES=1 builds and checks everything else, without the 3D scenes.
if (process.env.SKIP_SCENES) {
  console.log('SKIP_SCENES set: building without the 3D scenes.');
  process.exit(0);
}
const missing = jobs.filter(([from]) => !existsSync(new URL(from, src)));
if (missing.length) {
  console.error(`Scene files missing from assets/: ${missing.map(([from]) => from).join(', ')}`);
  process.exit(1);
}
for (const [from, to] of jobs) cpSync(new URL(from, src), new URL(to, out), { recursive: true });
console.log(`Scenes copied: ${FRAMES.length} frame sequences, ${LOOPS.length} loops (desktop and portrait).`);
