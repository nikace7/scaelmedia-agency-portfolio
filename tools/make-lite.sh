#!/bin/bash
# Usage (from the repo root): bash tools/make-lite.sh [clips]   — default: the hero loop.
# Writes a lighter "-lite" copy of each loop the site plays as video, desktop and phone, next to the originals in
# assets/video/ (which stay untouched). CRF 30 keeps it visually the same (SSIM 0.99) at about a third of the size.
set -e
cd assets/video
for src in ${1:-clip1-hero-loop-pingpong.mp4}; do
  for dir in . mobile; do
    ffmpeg -v error -y -i "$dir/$src" -an -c:v libx264 -preset slower -crf 30 -tune film -pix_fmt yuv420p \
      -colorspace smpte170m -color_primaries bt709 -color_trc iec61966-2-1 -color_range tv \
      -movflags +faststart "$dir/${src%.mp4}-lite.mp4"
    echo "$dir/${src%.mp4}-lite.mp4: $(( $(stat -c %s "$dir/${src%.mp4}-lite.mp4") / 1024 )) KB"
  done
done
