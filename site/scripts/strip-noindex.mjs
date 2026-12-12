// Live deploys only: drops the pre-launch noindex block from the built _headers, so scaelmedia.com can be indexed
// while the workers.dev preview stays out of search. Fails loudly if the block is missing, so a silent no-op can't ship.
import { readFileSync, writeFileSync } from 'node:fs';

const file = 'dist/_headers';
const block = /\n# Pre-launch:[^\n]*\n\/\*\n  X-Robots-Tag: noindex\n?/;
const text = readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
if (!block.test(text)) throw new Error(`${file}: pre-launch noindex block not found; check public/_headers`);
writeFileSync(file, text.replace(block, '\n'));
console.log('noindex removed from dist/_headers for the live deploy');
