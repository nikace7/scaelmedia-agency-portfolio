// Run: node --experimental-strip-types src/lib/validate.check.ts
import assert from 'node:assert/strict';
import { looksLikeSite, looksLikeEmail } from './validate.ts';

for (const ok of ['yourstore.com', 'www.yourstore.co.uk', 'https://shop.brand.com/collections', 'HTTP://Brand.Store'])
  assert.ok(looksLikeSite(ok), ok);
for (const bad of ['', 'yourstore', 'name@yourstore.com', 'your store.com', 'yourstore.c0m', '.com', 'https://'])
  assert.ok(!looksLikeSite(bad), bad);
for (const ok of ['name@yourstore.com', 'first.last+tag@brand.co.uk'])
  assert.ok(looksLikeEmail(ok), ok);
for (const bad of ['', 'name@shop', 'name@@shop.com', 'name shop@x.com', '@shop.com', 'name@shop.c'])
  assert.ok(!looksLikeEmail(bad), bad);
console.log('validate ok');
