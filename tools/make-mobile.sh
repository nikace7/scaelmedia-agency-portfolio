#!/bin/bash
# Usage (from the repo root): bash tools/make-mobile.sh [dir] [clips]   — reads graded clips in assets/video/, writes
# assets/video/mobile/. [clips] limits it to some clips, e.g. bash tools/make-mobile.sh assets/video "clip8*.mp4"
# 9:16 versions: keep a centred slice of each 16:9 clip, scale it to 1080 wide, sit it as a band in a 1080x1920 frame
# and feather the band's top/bottom into black. Slice width per clip comes from where its content lives.
set -e
cd "${1:-assets/video}"; mkdir -p mobile masks
band() { # $1 = crop width in source px, $2 = band height (even), $3 = top offset (even)
  local m="masks/m$2.png" L=$(( $2 / 4 ))
  [ -f "$m" ] || ffmpeg -v error -y -f lavfi -i "color=black:s=1080x1920:d=1" -frames:v 1 \
    -vf "format=gray,geq=lum='255*(st(0,clip(min((Y-$3)/$L,($3+$2-Y)/$L),0,1))*ld(0)*(3-2*ld(0)))'" "$m"
  echo "crop=$1:1080:(1920-$1)/2:0,scale=1080:$2,pad=1080:1920:0:$3:black|$m"
}
for src in ${2:-clip*.mp4}; do
  case "$src" in
    clip3*) spec=$(band 1248 936 492);;   # envelope sits left of centre, flows run off the right edge
    clip4*|clip5*) spec=$(band 1344 868 526);;   # wide row of cards / chart
    clip6*) spec=$(band 960 1216 352);;   # fly-through: taller band
    *) spec=$(band 1080 1080 420);;       # subject fits a centred square
  esac
  vf="${spec%%|*}"; mask="${spec##*|}"
  gop=""; case "$src" in *-scrub.mp4) gop="-g 1";; esac
  ffmpeg -v error -y -i "$src" -loop 1 -i "$mask" -filter_complex \
    "[0:v]$vf,format=gbrp[v];[1:v]format=gbrp[m];[v][m]blend=all_mode=multiply:shortest=1,format=yuv420p" \
    -an -c:v libx264 -preset slow -crf 20 $gop -pix_fmt yuv420p \
    -colorspace smpte170m -color_primaries bt709 -color_trc iec61966-2-1 -color_range tv \
    -movflags +faststart "mobile/$src"
  echo "done mobile/$src"
done
