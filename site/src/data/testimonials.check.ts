// Run: node src/data/testimonials.check.ts. Fails if a live build could show a sample or an unsourced quote.
import assert from 'node:assert/strict';
import { liveTestimonials, testimonials } from './testimonials.ts';

const live = liveTestimonials(false);
assert.ok(live.every(t => !t.sample && t.source), 'a sample or unsourced quote would go live');
assert.equal(liveTestimonials(true).length, testimonials.filter(t => t.sample || t.source).length);
console.log(`testimonials ok: ${live.length} live, ${testimonials.length - live.length} kept off the live site`);
