// Rasterises the icons make-logo.py draws: apple-touch-icon.png (180) and favicon.ico (16 + 32, PNG-in-ICO).
// Run from site/ after make-logo.py:  node scripts/make-icons.mjs
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const png = async (svg, size) => sharp(Buffer.from(svg), { density: 72 * (size / 32) * 4 }).resize(size, size).png().toBuffer();

const fav = await readFile('public/favicon.svg', 'utf8');
await writeFile('public/apple-touch-icon.png', await png(await readFile('public/brand/app-icon.svg', 'utf8'), 180));

// ICO container holding PNG images (supported by every current browser).
const imgs = await Promise.all([16, 32].map(s => png(fav, s)));
const head = Buffer.alloc(6 + 16 * imgs.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(imgs.length, 4);
let offset = head.length;
imgs.forEach((img, i) => {
  const size = [16, 32][i], e = 6 + 16 * i;
  head.writeUInt8(size, e); head.writeUInt8(size, e + 1); head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(img.length, e + 8); head.writeUInt32LE(offset, e + 12);
  offset += img.length;
});
await writeFile('public/favicon.ico', Buffer.concat([head, ...imgs]));
console.log('apple-touch-icon.png and favicon.ico written');
