#!/bin/bash
# Usage (from the repo root): bash tools/make-emails.sh "<folder with the email design PNGs>"   (requires ffmpeg with libwebp)
# Turns the client email designs into 600 px WebP for the site: site/public/emails/<name>.webp.
# 600 px is the width emails are designed at (the larger files are 2-3x exports); full length, so they scroll inside a phone.
set -e
src=${1:?Give the folder that holds the email design PNGs}
out=site/public/emails
mkdir -p "$out"
# source file = name on the site. The eight picked for the landing page (docs/content-analysis.md, section 3c).
while read -r file name; do
  ffmpeg -v error -y -i "$src/$file" -vf "scale=600:-2:flags=lanczos" -c:v libwebp -quality 80 -compression_level 6 "$out/$name.webp"
  echo "$name.webp $(du -k "$out/$name.webp" | cut -f1) KB"
done <<'EOF'
niy.png jot-black-friday
image_33.png beam-launch
Sample_Email-2.png pawly-waitlist
Social_Proof.png shan-toad-reviews
gLeamin.png gleamin-offer
image_64.png love-wellness-referral
just_date.png just-date-welcome
Sample_Email.png iqbar-education
EOF
