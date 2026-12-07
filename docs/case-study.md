# Case study: one envelope, one continuous scroll

How the 3D story for the Scael Media site was planned, generated, graded and made to play smoothly on scroll.

![The full journey, clip by clip](media/journey.jpg)

## The brief

Scael Media is an email and SMS retention agency for DTC brands. The site had to feel more immersive than
typical agency pages, using fluid 3D motion, without turning into a slow, heavy experience.

The idea: **one object carries the whole page.** A chrome envelope opens; its glass sheet becomes branching
"flows"; the flows bloom into email cards; the cards become a revenue chart; the camera flies through
Day 1 → 7 → 30 ring portals; and the envelope seals in front of an inbox portal for the final call to action.
Each section of the page is one leg of that journey.

## 1. Planning before rendering

- Split the story into 10 clips: 6 scroll-driven scenes and 4 idle loops (loader, hero, final CTA, ambient).
- Wrote one shared style prompt and one negative prompt so every clip looks like it belongs to the same film.
  See [prompts.md](prompts.md).
- Every clip leaves empty space where its headline will sit, and contains no text or logos. AI video garbles
  letters, so all words are real HTML on top.

## 2. Generating clips that join up

Clips were made in Google Flow (Veo 3.1, Quality mode) using **frames-to-video**: each clip is given a start and
an end image. A clip's end frame is the next clip's start frame, so scenes hand over on the same picture.

The joins were measured rather than eyeballed, with SSIM (a 0–1 similarity score between the last frame of one
clip and the first frame of the next):

| Join | SSIM |
|---|---|
| Envelope opens → sheet to flows | 0.974 |
| Sheet to flows → flows to cards | 0.976 |
| Flows to cards → cards to chart | 0.941 |
| Ring journey → finale | 0.993 |
| Finale → portal loop | 0.935 |

The lower joins are covered by short crossfades in the page.

**What went wrong, and the fix**

- Asking for a "letter" made the model draw an actual alphabet glyph on the glass. Re-wording it as a
  "thin rectangular sheet of frosted glass", plus an explicit "no alphabet characters", fixed it.
- The first sheet-to-flows render looked like a circuit board and used a cross-dissolve. The re-render asked for
  organic, thread-like growth and "no cross-dissolves", and the threads now grow naturally out of the envelope.
- The hero loop jumped visibly at its seam (SSIM 0.90). Playing it forward then backward ("ping-pong") made the
  seam invisible (0.994).

## 3. Smooth on scroll, not stuck to the scrollbar

A naive scrub sets `video.currentTime` from scroll position, which makes every wheel tick a visible jump.

- **All-intra encoding** (`-g 1`): every frame is a keyframe, so any frame can be shown instantly.
- **In-memory clips:** each scroll clip is fetched whole and played from a blob URL, so seeking never waits on the network.
- **Eased playhead:** the scroll only sets a target. Every animation frame the visuals move part of the way there
  (`smooth += (target - smooth) * (1 - e^(-dt/τ))`, τ = 0.35 s). A big scroll jump now eases in over about a second
  instead of cutting. `?tau=0` restores 1:1 for comparison.
- **One seek at a time:** a new seek is only issued once the decoder has finished the last one, which removes the
  stutter caused by queued seeks.
- **Scenes swap in place:** the first version gave each scene a sticky box, so between scenes one box scrolled away
  while the next slid in, leaving a black gap and a hard edge. Every scene is now pinned to the screen, and the next
  one fades in over the previous clip's last frame. Because the clips are chained frame to frame, the hand-over is invisible.
- **Loops get a longer crossfade:** the ambient loop shares no frame with its neighbours, so those two joins fade over a
  full screen of scroll with both clips still moving, and the text hands over at the midpoint so two headings never overlap.

## 4. A colour grade that doesn't read as "AI"

The first renders used an electric violet glow on black, which is the default look of a lot of AI-generated work.
The glow was shifted to molten amber, which turns the chrome a warm champagne.

- The look was previewed live with a CSS filter (`hue-rotate(150deg) saturate(.85)`), costing no render credits.
- Once approved, it was baked into all 20 files with an ffmpeg colour matrix computed from the same maths as the
  CSS filter. Baked frames differ from the preview by about 1/255 on average.
- The ungraded originals are kept, so any future change is a re-grade rather than a re-render.

Type: **Zodiak** (an editorial serif) for headlines with italic emphasis instead of coloured words, and
**Switzer** for body text. One accent colour, used sparingly.

![Prototype hero](media/prototype-hero.jpg)

## 5. Phones without re-rendering

A straight 9:16 crop of a 16:9 frame keeps only about a third of its width, which cut off most subjects.
Instead:

1. For each clip, an image of every pixel's brightest value across all frames showed where content lives.
2. Each clip keeps a slice wide enough for its subject (a square for most, wider for the cards and chart,
   taller for the ring fly-through), scaled to 1080 px wide.
3. That slice sits as a band in a 1080×1920 frame, feathered into black top and bottom.

The phone set uses the same frames as desktop, and the files are about a quarter smaller.
Neighbouring clips can be cut at different zooms, so near each join the page zooms the wider cut in to match its
neighbour. Both sides of every join show the same picture, and zoom only ever goes in, so no cut edge is revealed.

![Phone versions](media/mobile.jpg)

## 6. Brand compliance

The Shopify Partners logo follows Shopify's partner kit. The kit's "Shopify Expert" and "Certified App" badges
are only for members of those programmes, so they are not used.

## What's next

- Convert scroll clips to compressed image sequences for faster loading on mobile data.
- Build the production site with the confirmed content, served from a CDN.
- Still images instead of motion for visitors who turn on reduced motion.

![Timeline scene](media/prototype-timeline.jpg)
