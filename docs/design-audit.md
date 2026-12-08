# Wireframe design audit

An audit of wireframe v1 (the canvas "Scael Media website wireframe"), checked against the ui-ux-pro-max rules for
scroll-storytelling and trust-and-conversion landing pages. Its own palette suggestion (pink, brutalist) was rejected: it
doesn't fit the brand already built in the prototype (ink, bone and amber; Zodiak and Switzer).

## What made v1 look generic, and the fix

| # | Generic pattern in v1 | Why it reads as AI-made | v2 fix |
|---|---|---|---|
| 1 | Every section was eyebrow label → serif heading → grid of equal bordered cards (services, results, quotes, timeline) | The most common pattern on generated pages: no hierarchy, one rhythm repeated | Each section gets its own form: a spec index, an annotated email, a results ledger, a contract clause, a timeline |
| 2 | An amber italic word in every headline (8 times) | A formula, and the reader sees it by the third section | Kept on the hero and the final call to action only |
| 3 | Pill buttons, a pill badge with a shield icon, checkmark lists | Stock SaaS kit | Square-cornered buttons (2px). The guarantee is written as a clause, not a badge |
| 4 | Same 14–16px corner radius and 1px border on everything | Uniform softness everywhere | Corners of 0–2px. Rounding only where a phone screen is drawn |
| 5 | Amber on labels, numbers, borders and buttons | One accent everywhere means nothing stands out | Amber only on the call to action and proof numbers. Labels in ash |
| 6 | The hero had no proof above the fold | Says "we increase revenue" without showing it | A proof line in the hero: $138.8K in 49 days, linked to the case study |
| 7 | Results as 4 equal stat cards | The strongest asset looked like filler | One featured case with its Klaviyo numbers, then a ledger table of the rest |
| 8 | Emails only as a thumbnail grid | Any freelancer's Dribbble page | One email taken apart with numbered notes, plus a reel of all 17 under the hero |
| 9 | 8 equal service cards | Services sounded interchangeable | A system spec: what each flow does and **when it fires**, in mono type. It backs up "A decision system" |
| 10 | 3 identical testimonial cards | Generic | One large quote tied to its result, with photo, name and role |
| 11 | No sense of where you are on a long scroll page | The storytelling pattern needs a progress indicator | A chapter rail (01–05) on the right on desktop |
| 12 | One call to action, repeated | The storytelling pattern wants a small call to action at the end of each chapter | A small call to action after the results. The final section starts the form (revenue band) on the page itself |
| 13 | No focus styles, and a "proof" button that did nothing | Accessibility (priority 1) | `:focus-visible` ring. Proof is a real `<details>` disclosure. FAQ uses native `<details>` |
| 14 | Only one typeface pair | Numbers looked like body text | Added a mono face (JetBrains Mono) for figures, timings and labels, so the data reads as data |

## Checks that already pass
- **Contrast on ink (#0A0908):**
  - ash #8E877C 5.6:1
  - #A39C90 7.3:1
  - #C9C2B6 11.3:1
  - bone 16.3:1
  - ink on amber 9.9:1. All pass AA.
- **Touch targets:** 44px or more on buttons, filters and form fields.
- **Labels:** every form field has a visible label, not a placeholder in place of a label.
- **Images:** all are WebP, lazy-loaded in the build, with a reserved aspect ratio so the page doesn't jump (CLS).

## Rules for the build (carry these into the Next.js site)
- **Reduced motion:** the email reel stops, scenes show their last frame, and all content stays in reading order.
- **Reel controls:** the reel pauses on hover or focus and has a Pause button (WCAG 2.2.2).
- **Order:** proof always comes before a call to action. Every number links to its source.
