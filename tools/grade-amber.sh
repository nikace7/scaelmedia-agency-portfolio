#!/bin/bash
# Usage (from the repo root): bash tools/grade-amber.sh   — reads assets/video/original-violet/, writes graded clips to assets/video/
# Bake the approved amber grade (same matrix as CSS hue-rotate(150deg) saturate(.85)) into every clip.
set -e
cd "${1:-assets/video}"
MIX="rr=-0.45684:rg=0.93740:rb=0.51944:gr=0.43058:gg=0.56465:gb=0.00476:br=0.03533:bg=1.54515:bb=-0.58048"
for src in original-violet/*.mp4; do
  out="$(basename "$src")"
  gop=""; case "$out" in *-scrub.mp4) gop="-g 1";; esac
  ffmpeg -v error -y -i "$src" -vf "format=gbrp,colorchannelmixer=$MIX,format=yuv420p" \
    -an -c:v libx264 -preset slow -crf 20 $gop -pix_fmt yuv420p \
    -colorspace smpte170m -color_primaries bt709 -color_trc iec61966-2-1 -color_range tv \
    -movflags +faststart "$out"
  echo "done $out"
done
