#!/bin/bash
# Usage (from the repo root): bash tools/make-emails.sh "<folder with the email design PNGs>"   (requires ffmpeg with libwebp)
# Turns the client email designs into 600 px WebP for the site: site/public/emails/<name>.webp.
# 600 px is the width emails are designed at (the larger files are 2-3x exports); full length, so they scroll inside a phone.
set -e
src=${1:?Give the folder that holds the email design PNGs}
out=site/public/emails
mkdir -p "$out"
# source file = name on the site. The first eight are on the landing page; the rest are in the /work gallery (docs/content-analysis.md, section 3c).
# Left out: Email.png (still has lorem ipsum), Best_Seller.png (overlaps Social_Proof).
while read -r file name; do
  ffmpeg -nostdin -v error -y -i "$src/$file" -vf "scale=600:-2:flags=lanczos" -c:v libwebp -quality 80 -compression_level 6 "$out/$name.webp"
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
XX-1.png lamborghini-wine-launch
Concept.png real-noni-welcome
Sample_Email-1.png sanzo-flavours
image_31.png health-ade-sale
image_5_1.png kurk-intro
Group_2.png copper-cow-black-friday
XX.png in-good-taste-fathers-day
XX-2.png highline-best-sellers
EOF
