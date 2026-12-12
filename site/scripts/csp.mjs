// After the build: allow exactly the inline scripts this build produced (by SHA-256 hash) and nothing else, and
// write the Content-Security-Policy into dist/_headers for every page. Runs on every build, so the hashes always match
// the scripts that ship. Cal.com is the only third party: its embed script, and the booking calendar in a frame.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

const DIST = 'dist';
const CAL = 'https://app.cal.com https://cal.com';

const pages = readdirSync(DIST, { recursive: true }).filter(f => String(f).endsWith('.html')).map(f => join(DIST, String(f)));
const hashes = new Set();
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  for (const [, attrs, body] of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    if (/type="application\/ld\+json"/.test(attrs)) continue; // data, not code: CSP does not run it
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  if (/\son[a-z]+="/i.test(html)) throw new Error(`${page}: inline event handler (on...="") would be blocked by the CSP`);
}

const policy = [
  "default-src 'self'",
  `script-src 'self' ${[...hashes].join(' ')} https://app.cal.com`,
  // ponytail: inline style attributes drive the scroll scenes (--length, --p) and Cal.com injects its pop-up styles,
  // so styles keep 'unsafe-inline'. Styles cannot run code; scripts stay hash-locked.
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "media-src 'self'",
  `connect-src 'self' ${CAL}`,
  `frame-src ${CAL}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const file = join(DIST, '_headers');
writeFileSync(file, `${readFileSync(file, 'utf8').trimEnd()}\n\n# Added by scripts/csp.mjs at build time.\n/*\n  Content-Security-Policy: ${policy}\n`);
console.log(`CSP written: ${hashes.size} inline scripts allowed by hash across ${pages.length} pages`);
