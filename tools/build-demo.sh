#!/bin/bash
# Usage (from the repo root): bash tools/build-demo.sh && npx wrangler deploy
# Assembles dist/ for the live demo: the prototype as index.html plus only the loops and frame sequences it plays
# (desktop and 9:16). Frames come from tools/make-frames.sh.
set -e
rm -rf dist
mkdir -p dist/assets/brand dist/assets/video/mobile dist/assets/frames/mobile
cp scroll-test.html dist/index.html
cp assets/brand/shopify-partners-white.svg dist/assets/brand/
cp -r assets/emails dist/assets/
# Everything the page references, read from the page itself so these lists never drift.
clips=$(grep -o 'clip[0-9a-z-]*\.mp4' scroll-test.html | sort -u)
for c in $clips; do
  cp "assets/video/$c" dist/assets/video/
  cp "assets/video/mobile/$c" dist/assets/video/mobile/
done
frames=$(grep -o 'assets/frames/clip[0-9a-z-]*' scroll-test.html | sed 's|assets/frames/||' | sort -u)
for f in $frames; do
  cp -r "assets/frames/$f" dist/assets/frames/
  cp -r "assets/frames/mobile/$f" dist/assets/frames/mobile/
done
# Assets never change under the same name (re-encode under a new name), so browsers and Cloudflare can cache them for a year.
printf '/assets/*\n  Cache-Control: public, max-age=31536000, immutable\n' > dist/_headers
echo "dist ready: $(echo "$clips" | wc -l) loops + $(echo "$frames" | wc -l) frame sequences x 2 sizes, $(find dist -type f | wc -l) files, $(du -sh dist | cut -f1)"
