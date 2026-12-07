# Scael Media: a scroll-driven 3D agency site

**[▶ Live demo](https://scaelmedia-demo.scaelmedia-agency-portfolio.workers.dev)** · best viewed on desktop; phones get the 9:16 version

![Prototype hero](docs/media/prototype-hero.jpg)

An immersive site for Scael Media, an email and SMS retention agency for DTC brands.
A single chrome envelope carries the whole page: it opens, its glass sheet becomes branching flows, the flows
bloom into email cards, the cards become a revenue chart, the camera flies through Day 1 → 7 → 30 ring portals,
and the envelope seals in front of an inbox portal for the final call to action.

![The journey, clip by clip](docs/media/journey.jpg)

**Status:** pre-production. The 3D clips, colour grade, phone versions and a working scroll prototype are done.
The production site is built once the content plan is confirmed.

## Highlights

- **10 AI-generated clips that join on the same frame.** Each clip was rendered from the previous clip's end
  frame, and every join was measured (SSIM 0.93–0.99) rather than eyeballed.
- **Smooth, eased scroll playback.** Scroll sets a target and the playhead glides toward it each frame,
  on all-intra video kept in memory, so wheel ticks become one continuous motion.
- **A colour grade baked to match its preview.** The look was approved as a live CSS filter, then baked into
  all 20 files with an ffmpeg colour matrix using the same maths (about 1/255 average difference).
- **Phone versions without re-rendering.** Each clip was analysed for where its content lives, then reframed
  into 1080×1920 with a feathered band, keeping every scene join intact.

The full story, including what went wrong and how it was fixed: **[case study](docs/case-study.md)**.
Every prompt used: **[prompts](docs/prompts.md)**.

## Tech

HTML, CSS and vanilla JavaScript for the prototype · Google Flow (Veo 3.1, Nano Banana) for generation ·
ffmpeg for grading, encoding and reframing · Zodiak and Switzer from Fontshare.
The production build is planned on Next.js.

## Repository layout

| Path | What it is |
|---|---|
| `scroll-test.html` | Scroll prototype: eased playback, idle loops, timeline, 9:16 switch on portrait screens |
| `tools/grade-amber.sh` | Bakes the amber grade into every clip |
| `tools/make-mobile.sh` | Builds the 1080×1920 phone versions |
| `tools/build-demo.sh`, `wrangler.jsonc` | Assemble and deploy the live demo as a static Cloudflare Worker |
| `assets/keyframes/` | Frames used to chain clips together |
| `assets/brand/` | The Shopify Partners logo used on the site |
| `docs/` | Case study, prompts and images |

## Deploying the demo

```
bash tools/build-demo.sh && npx wrangler deploy
```

This copies the prototype and only the clips it plays into `dist/`, then publishes it to Cloudflare.

## Running the prototype

Video files are not stored in git (about 340 MB; see `.gitignore`). With the clips in `assets/video/`
and `assets/video/mobile/`:

```
python -m http.server 5173 --bind 127.0.0.1
```

Open http://localhost:5173/scroll-test.html. Add `?tau=0` to compare against raw 1:1 scrubbing, or `?debug` to show which clip is playing.
Regenerate derived clips with `bash tools/grade-amber.sh` and `bash tools/make-mobile.sh` (requires ffmpeg).

## Rights

© Scael Media. All rights reserved: the brand, copy, clips and images are not licensed for reuse.
Shopify and Klaviyo names and logos belong to their owners and are used under their partner programmes.
