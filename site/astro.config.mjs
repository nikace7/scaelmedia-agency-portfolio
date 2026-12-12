import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

// Static output: every page is plain HTML; React only hydrates the interactive islands (tabs, dialogs, forms).
export default defineConfig({
  site: 'https://scaelmedia.com', // ponytail: placeholder until the domain is confirmed
  integrations: [react()],
  // Every asset ships as its own file, never inlined as a data: URL, so the CSP (scripts/csp.mjs) can stay 'self'.
  vite: { build: { assetsInlineLimit: 0 } },
});
