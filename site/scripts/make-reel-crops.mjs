// Phone-sized stills for the email reel on touch screens: the top of each email, cut to the 3D screens' shape
// (600 × 1368, see EmailReel's BOX_W/BOX_H) and halved. A phone shows each screen about 75 px wide, so the
// full-length 600 px emails (up to 6,206 px tall) only cost memory and make the slides stutter there.
// Run from site/: node scripts/make-reel-crops.mjs
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';

const SRC = 'public/emails';
const OUT = `${SRC}/reel`;
await mkdir(OUT, { recursive: true });
for (const file of (await readdir(SRC)).filter(f => f.endsWith('.webp'))) {
  await sharp(`${SRC}/${file}`)
    .extract({ left: 0, top: 0, width: 600, height: 1368 })
    .resize(300, 684)
    .webp({ quality: 82 })
    .toFile(`${OUT}/${file}`);
}
console.log('Reel crops written to', OUT);
