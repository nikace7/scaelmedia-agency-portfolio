# scaelmedia.com

The production site for Scael Media: Astro (static), TypeScript, a little anime.js, served by a Cloudflare Worker.

**Status (9 Dec 2026):** built and running on the preview, not live. Placeholders in [brackets] and the case-study
wording still need answers before launch: see [`docs/launch-checklist.md`](../docs/launch-checklist.md).

## Run it

```
cd site
npm install
npm run dev        # http://localhost:4321
```

The 3D animation plays for every visitor, even with animations turned off in the OS (a deliberate choice). Add `?still` to the address to see the still version.
The 3D frames are not in git: `predev`/`prebuild` copy them from `../assets/frames` and `../assets/video`
(`scripts/copy-scenes.mjs`), so those folders must exist locally (see the root README).

| Command | What it does |
|---|---|
| `npm run dev` | Local site with live reload |
| `npm run build` | Type check (`astro check`) and build into `dist/` |
| `npm run deploy` | Build and publish the preview (workers.dev, kept out of search) |
| `npm run deploy:prod` | Build, remove the pre-launch noindex, publish to scaelmedia.com. **Only on launch day.** |
| `npm test` | Runs the three checks below; GitHub Actions also runs it, plus the build and `npm audit`, on every push |
| `node src/data/testimonials.check.ts` | Fails if the live build could show a sample or unsourced quote |
| `node src/lib/homography.check.ts` | Checks the maths that fits emails onto the 3D phone screens |
| `node src/lib/validate.check.ts` | Checks the booking form's store address and email rules against good and bad examples |

## Folders

### Security

- **Headers** (`public/_headers`): HSTS, nosniff, no framing (clickjacking), a strict referrer policy, camera, mic and
  location switched off, and an isolated window.
- **Content-Security-Policy**: written into `dist/_headers` by `scripts/csp.mjs` on every build. Scripts run only
  from this site, from Cal.com, or as the exact inline scripts the build produced (by SHA-256 hash), so injected
  script cannot run. Only Cal.com may be framed. Assets are never inlined as `data:` URLs
  (`assetsInlineLimit: 0`), so fonts and scripts stay under `'self'`. Adding a third-party service means adding its
  domain in `scripts/csp.mjs`, or the browser will block it.
- **Dependencies**: `npm audit` is clean; `css-what` is pinned to 8.1.0 in `overrides` (a build-time fix for Astro's
  SVG optimiser). Run `npm audit` before each deploy.
- **Speed**: the opening video loads first; the 3D frames wait until it plays, the visitor scrolls, or 2.5 s pass
  (`Scene.astro`). Built JS, CSS and fonts are cached for a year (their names change when they do).
- **No secrets in the repo**: everything in `src/config.ts` is meant to be public (Cal.com link, contact email).

```
site/
  public/            served as-is: emails, brand, og.jpg, robots.txt, _headers (scenes/ is copied in, not in git)
  scripts/           build helpers: copy-scenes.mjs, strip-noindex.mjs; make-logo.py + make-icons.mjs redraw
                     the logo, favicon and app icon in public/; make-reel-crops.mjs cuts the phone-sized email
                     stills in public/emails/reel/ (all run by hand, outputs are committed)
  src/
    config.ts        the settings to change: Cal.com link (the calendar opens as a pop-up; booked visitors land on /book/thanks/), contact email, Klaviyo IDs
    pages/           one file per address: index (home), work/, klaviyo-flows/, book/, privacy/, terms/, 404, sitemap.xml
    layouts/         Base (every page's <head>), TextPage (privacy, terms), ServicePage (one page per service; add new ones to sitemap.xml.ts)
    components/      one file per home-page section, plus header, footer, booking form, email reader
    data/            content kept out of the markup: emails, flows, testimonials, phone-screen positions
    scripts/         browser code shared by components: frame-player.ts, scroll-intent.ts
    lib/             pure functions: homography.ts
    styles/          tokens.css (colours, type, spacing), global.css (resets and shared pieces)
```

## Home page, top to bottom

`src/pages/index.astro` lists the sections in order:

1. Hero (3D: envelope opens)
2. ProofBar
3. Problem (3D: letter becomes the flow network)
4. EmailReel (3D: network becomes phones, real emails on their screens; then a carousel: Next, a swipe, the arrow
   keys or a slow autoplay slide every email into the next phone along, so all 16 pass through the arc. The page
   itself scrolls on as normal.)
   Clicking a phone opens the email reader (EmailReader, also on /work): the email flies out of that phone into a
   full-screen view with the View Transitions API, Prev / Next slide through all of them, and closing flies it back.
   Browsers without the API, and reduced motion, get it without the movement.
5. Services (open one row at a time; beside it, the work itself: the flow explorer, a send calendar, a real email,
   a pop-up, segments, a test result. From here down the page is still.)
6. Results
7. ProfitCalculator (from here to Faq: the still of the waves behind)
8. FirstNinetyDays
9. WhyScael (five short reasons)
10. ClientWords
11. Guarantee
12. Plans (the honest comparison with an agency or a hire, then the expertise on every account and what's included; no tiers or prices, both are set on the audit call)
13. Faq
14. BookCta (a still of the envelope behind the form)
15. SiteFooter

## How the 3D works

- **The clips.** Each clip is 188 WebP frames drawn on a canvas, not a video, so it can stop on any frame.
  `frame-player.ts` downloads every 8th frame first and decodes only the frames near the one on screen.
  Each clip starts on the frame the previous one ends on.
- **The stage.** `Scene.astro` wraps a section and its clip. Every scene's stage is fixed behind the page, and only
  the current scene's stage shows.
- **One scroll, one scene.** The downward scroll that reaches a scene glides the page to it and holds the page
  still while the clip plays by itself (1.5 s). Then the page is the visitor's again.
  - Wheel, keys and swipes are handled in `scroll-intent.ts`.
  - The hero glides its copy away while the envelope opens, and lands on the proof figures. The other scenes snap
    their top to the screen.
  - Every clip lands with content on screen, never alone. A clip is never dimmed while it plays; once it has finished
    it dims behind the content over it.
  - Scrolling up is never held.
  - A scene reached by the scrollbar or a link plays without the hold.
  - With reduced motion, each clip shows its last frame as a still.
- **Three scenes, then stillness.** The 3D tells the story (envelope, network, phones); the sections where people
  decide stay plain. The bar chart behind Results (clip5) and the waves behind the second half (clip8) were removed,
  and the booking section shows a still frame instead of a loop.
- **A still of the waves behind the decision sections.** From the profit calculator to the FAQ, one frame of the
  waves loop (`public/backdrop/waves.webp`, 25 KB; `waves-portrait.webp` on phones, 10 KB) stays fixed while the
  sections scroll over it, at half strength, fading into plain dark above and below. Remade from assets with
  `ffmpeg -ss 0 -i assets/video/clip8-ambient-loop-pingpong.mp4 -frames:v 1 -c:v libwebp -quality 72 waves.webp`
  (the phone one from `assets/video/mobile/`, scaled to 900 px wide).
- **Film grain.** `--grain` (global.css) is a small SVG noise tile under the content of every dark area, so the
  black never looks flat. It never sits over images or text.
- **Passed scenes get out of the way.** A finished clip dims as you scroll past it; the email reel's phones fade out
  completely, so nothing sits behind Services or anything after it.
- **The hero loop ships light.** The site plays `clip1-hero-loop-pingpong-lite.mp4` (2 MB desktop, 1.6 MB phone,
  instead of 7.1 and 5.8), made by `tools/make-lite.sh` from the original, which stays in assets/video.
- **For styles.** `--p` is the clip's progress (0 to 1, by time). `--s` is the scroll's progress through the
  section. `.at-rest` marks a clip that has finished.

## Rules the code keeps

- Never show a sample testimonial live (`data/testimonials.ts` filters them out of production builds).
- The four case studies are general examples. They must not be presented as Scael's own results before launch.
- Amber is for booking buttons and proof figures only. Corners have a 2px radius. No pill buttons, arrows on
  call-to-action buttons, or glows.
