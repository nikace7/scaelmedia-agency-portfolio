# Case studies and email designs: how to show them on the site

Source material: 4 case-study PDFs (`Agency/case-studies/`) and 18 email designs (`Agency/email-design/`).
Nothing here is built yet. This is the plan to agree on before the wireframe.

---

## 1. Before anything goes live: things to confirm

Fix these first. A prospect who notices one wrong number stops trusting all the others.

| # | Where | Problem | What to decide |
|---|---|---|---|
| 1 | Apparel deck, intro | It says "$0 to $268,000/month in 2 months". The deck's own Klaviyo screenshot shows **$359,965 flow revenue, +121%** for March 2026. These can't both be right. | Which figure is real? Use only the one the screenshot proves. |
| 2 | Supplement deck, title | "+$89,000 (41%)". The screenshots show Klaviyo revenue going from **$16,066 to $105,580 a month**. That's +$89.5K, but +557%, not +41%. The 41% is probably the new share of total revenue (50%) or something else. | State it as "$16K → $106K a month". Drop the 41%. |
| 3 | Supplement deck | It promises "10–30% increase or you don't pay". | ✅ Confirmed: Scael offers it. It goes in the hero, on the booking form and in the FAQ. The written terms are still needed (section 5). |
| 4 | Supplement deck | The data is from Apr 2022 – Mar 2023, older than the other three. The page 7 label says "Welcome email 1", but the slide shows a campaign. | ✅ Confirmed: all four case studies are real client work by the partner. Show the date range; fix the label. |
| 5 | Women's Fashion deck | The text says $138,512 and 16,410%. The screenshot says **$138,828.85** and **16,448%**. | Use the screenshot numbers, which are the ones with proof. |
| 6 | **Email designs** | 17 of 18 show real brand names and logos (Health-Ade, Jot, Copper Cow, Gleamin, IQBAR, Beam, Love Wellness, Sanzo, Highline, Shan & Toad, Just Date, "Lamborghini" wine…). One (WHOA) still has *Lorem ipsum* text, so at least some are concept work, not sent emails. | ✅ Confirmed: all 18 are client work. The WHOA file still has placeholder text, so it needs the final sent version before it can be shown. |

---

## 2. The four case studies, ranked by how well they sell

All four brands are anonymous ("a women's fashion brand"). That's fine and normal in this industry. Every number below is backed by a Klaviyo screenshot in the deck.

| Rank | Case | Headline to use | Why it works | Supporting numbers |
|---|---|---|---|---|
| 1 | **Women's Fashion** (N. America, 2026) | **$138.8K from email in 49 days** | Recent, fast, big. Email went from under $1K to 25.5% of the store's revenue. | Total revenue +359%. +28K subscribers. Sign-up rate 4% → 7.5%. ~$40K recovered by abandonment flows. Open rate +370%, click rate +400%. |
| 2 | **Apparel** (2026) | **+121% flow revenue in one month** ($360K) | Shows the "flows" pillar. It has the best process visuals in any of the decks (the A/B/C/D time-delay test). | 561K flow recipients (+78.7%). Conversion rate up to +150% on some flows. |
| 3 | **Supplement** (2022–23) | **Email revenue $16K → $106K a month** | The clearest before/after pair. Email went from 11% to 50% of revenue. It also has the best design before/after (welcome email). | Campaign revenue $658 → $11,496 per send. Open rate 48% → 60%. Preview-text A/B test: +33% revenue. 3 sends a week turned out to be the right pace. |
| 4 | **Food & Beverage** (UK, 2024) | **+37% email revenue while the store's revenue fell 8%** | The "recession-proof" story. The brand cut ad spend and email made up for it. That reassures a founder who is nervous about paid ads. | £217.5K attributed (23.8% of revenue). Flows were 70% of it. Pop-up sign-up rate 3.4% → 8.1% after switching from a discount to a gift with purchase. |

**Don't** lead with "16,448%". A percentage that big from a near-zero start reads as fake. "$1K → $138K" says the same thing and is believable.

**Don't** add the four results together into one "total revenue generated" number. They cover different periods and currencies (£ and $), and the supplement figure includes months before Scael started. Use counts instead, for example "4 brands, 3 countries, 2–12 months".

---

## 3. Where they go on the site

The landing page already has a scene for each:
`02 — The work` (the email cards scene) and `03 — Results` (the chart scene).

### 3a. Results scene: "Revenue that compounds."
- Four **result cards**: the headline metric in large numbers, the industry tag, the time span, and a "Read the case study →" link.
- Each card has a **proof chip**: tap it to see the cropped Klaviyo screenshot. That is the trust signal. The design doesn't need to be flashy, it needs proof.
- On a phone, the cards scroll sideways as a carousel. The fashion card is first.

### 3b. A page for each case study (`/case-studies/<slug>`)
Every page uses the same structure, so the four can be compared:

1. **Hero.** The headline metric, industry, region and time span. The Klaviyo screenshot sits right below it, not at the bottom.
2. **Starting point.** 3–4 bullets: what was broken. Example: "3 flows, no pop-up, open rate under 20%".
3. **What we did.** 3–5 numbered steps, each in one sentence plus one visual. Reuse the deck visuals: the time-delay test diagram, the welcome-email before/after, the A/B preview-text table.
4. **Results.** A grid of 4–6 numbers.
5. **What carries over to your brand.** One paragraph.
6. **Call to action.** "Book a call", which goes to the qualifying form.

The decks are written as long blog-style posts. The pages should be about **a third of that length**. Keep the numbers and visuals and cut the teaching parts (the "rule of thumb" passages).

### 3c. Email designs
**On the landing page (`02 — The work`):** show **6–8 emails**, not all 18. Each one sits in a phone frame and scrolls by itself inside the frame on hover or tap. That fits the line "Emails people *scroll through*". Pick for variety, so a prospect from any category sees their own category:

| Pick | File | Brand shown | Type | Category |
|---|---|---|---|---|
| ✅ | `niy.png` | Jot | Black Friday sale + subscription upsell | Coffee / F&B |
| ✅ | `image_33.png` | Beam | Product launch | Wellness |
| ✅ | `Sample_Email-2.png` | Pawly | Pre-launch / waitlist | Pet tech |
| ✅ | `Social_Proof.png` | Shan & Toad | Social proof / reviews | Kids fashion |
| ✅ | `gLeamin.png` | Gleamin | Amazon-exclusive offer | Skincare |
| ✅ | `image_64.png` | Love Wellness | Referral / loyalty | Wellness |
| ✅ | `just_date.png` | Just Date | Welcome series | Food |
| ✅ | `Sample_Email.png` | IQBAR | Brand education | Supplements / snacks |

**A full gallery (`/work`)** with filters by **type** (Welcome · Launch · Sale / BFCM · Social proof · Loyalty / Referral · Education) and by **industry**. Click an email to open the full-length design in a viewer you can scroll, with a short caption saying the goal of the email and the reason behind one design choice.
That caption is what sets an agency apart from a Dribbble shot.

**Brand strip:** since all 18 are client work, the brand names can sit in a "Brands we've designed for" strip under the hero. This is the client-logo row that was still missing from the content list. Use each brand's own logo file rather than crops from the emails.

**The rest of the files, with notes:**

| File | Brand | Note |
|---|---|---|
| `Email.png` | WHOA (cannabis) | This file still has Lorem ipsum text. Swap in the final sent version or leave it out. Gallery only, not the landing page. |
| `XX-1.png` | Lamborghini wine | Luxury wine launch + membership. Gallery only. |
| `Concept.png` | Real Noni | Good welcome/reviews layout; gallery only |
| `Sample_Email-1.png` | Sanzo | Strong flavour cards; gallery only |
| `image_31.png` | Health-Ade | Sale email; gallery only |
| `image_5_1.png` | Kurk | Product intro; gallery only |
| `Group_2.png` | Copper Cow | Black Friday; gallery only |
| `Best_Seller.png` | Shan & Toad | Bestsellers; it overlaps with `Social_Proof`, so pick one |
| `XX.png` | In Good Taste | Father's Day bundle; gallery only |
| `XX-2.png` | Highline Wellness | Best sellers + subscription; gallery only |

**Before/after pairs beat single shots.** The supplement deck already has two (welcome email and campaign). Turn them into a **drag slider** on that case study page, with the numbers from the same send right below: open rate 48% → 60%, revenue $658 → $11,496. That one module proves both the design and the results.

---

## 4. Image preparation (required: the source files are 0.5–17 MB each)

- **Thumbnail** for the phone frame: WebP, 600 px wide, cropped to the first screen, about 40–80 KB.
- **Full length** for the viewer: WebP, 600 px wide (the width emails are actually designed at; the 1800 px files are 3× exports). Tall emails are split into tiles of 2,000 px or less, so the browser never decodes a 600×6,000 image all at once. Load lazily.
- One line in the existing `tools/` build script (ffmpeg is already in use). No new dependency.
- Brand names stay visible on the emails (all 18 are client work). If a client asks to be removed, delete that file and rebuild.
- Klaviyo screenshots: crop to the number, and blur the account name and any customer data.

---

## 5. Still needed from the team

- Answers to the open items in section 1.
- **The guarantee.** Confirmed: **10–30% more email revenue in 60 days, or your fees are refunded.** Eligibility is $50K+ revenue a month (changed from $80K on 2026-12-10). The booking form asks revenue only to prepare the call; it turns no one away.
  - **Confirmed: under 10% means a refund.** 30% is described as typical results, not as part of the promise.
  - Assumed until the partner says otherwise:
    - **The baseline** is Klaviyo-attributed revenue for the 60 days before the start date. This is the same "vs previous period" comparison the case-study screenshots use.
  - Still to decide: any conditions, for example the client approves emails within 48 hours and the agreed sending volume is kept.
  - Hero copy: *"Grow email revenue 10–30% in 60 days, or get your fees back."*
- A permission label for each email (client work / concept / don't show).
- **Testimonials:** even 2–3 short quotes with first name and role ("Founder, women's fashion brand") lift every result card. Ask the four case-study clients first.
- One real piece of before/after evidence for the fashion and apparel cases, if it exists (old email vs new email).
