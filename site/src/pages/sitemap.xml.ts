// The site's public pages, for search engines. Add a page here when one is added to the site.
import type { APIRoute } from 'astro';

// Only indexable pages: /book/ and the draft privacy and terms pages are noindex.
const pages = ['/', '/work/'];

export const GET: APIRoute = ({ site }) => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
    pages.map(p => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n')}\n</urlset>\n`,
  { headers: { 'Content-Type': 'application/xml' } },
);
