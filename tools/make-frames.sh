#!/bin/bash
# Usage (from the repo root): bash tools/make-frames.sh   (requires ffmpeg with libwebp)
# Turns every scroll clip into a WebP image sequence: assets/frames/<clip>/000.webp… and assets/frames/mobile/<clip>/…
# The page draws the frame for the scroll position on a canvas, so it can start before everything has downloaded.
# 1600 px desktop / 720 px phone at quality 70 scored SSIM ~0.99 against the clips at about half their size.
set -e
cd assets/video
for src in clip*-scrub.mp4; do
  name=${src%-scrub.mp4}
  for set in desktop mobile; do
    if [ "$set" = desktop ]; then in="$src"; out="../frames/$name"; w=1600
    else in="mobile/$src"; out="../frames/mobile/$name"; w=720; fi
    mkdir -p "$out"
    ffmpeg -v error -y -i "$in" -vf "scale=$w:-2:flags=lanczos" -c:v libwebp -quality 70 -compression_level 4 \
      -start_number 0 "$out/%03d.webp"
    echo "$out: $(ls "$out" | wc -l) frames, $(du -sh "$out" | cut -f1)"
  done
done
