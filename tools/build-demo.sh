#!/bin/bash
# Usage (from the repo root): bash tools/build-demo.sh && npx wrangler pages deploy dist --project-name scaelmedia-demo --branch main
# Assembles dist/ for the live demo: the prototype as index.html plus only the clips it plays (desktop and 9:16).
set -e
rm -rf dist
mkdir -p dist/assets/brand dist/assets/video/mobile
cp scroll-test.html dist/index.html
cp assets/brand/shopify-partners-white.svg dist/assets/brand/
# Every clip the page references, read from the page itself so this list never drifts.
clips=$(grep -o 'clip[0-9a-z-]*\.mp4' scroll-test.html | sort -u)
for c in $clips; do
  cp "assets/video/$c" dist/assets/video/
  cp "assets/video/mobile/$c" dist/assets/video/mobile/
done
# Clips never change under the same name, so browsers and Cloudflare can cache them for a year.
printf '/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n' > dist/_headers
echo "dist ready: $(echo "$clips" | wc -l) clips x 2 sizes, $(du -sh dist | cut -f1)"
