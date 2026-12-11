# Launch checklist: scaelmedia.com

**Live since 11 Dec 2026** on scaelmedia.com and www.scaelmedia.com (`npm run deploy:prod`). Launched with the case-study numbers as they are, by choice. Still open: Must do 1 and 2.

## Already set up

- **Booking:** Cal.com event "Free email audit", 20 min, Cal Video, at `cal.com/scaelmedia/audit`. The site's form sends the visitor there with name, email and their four answers already filled in (`site/src/config.ts`, `CAL_LINK`).
- **hello@scaelmedia.com:** Cloudflare Email Routing forwards it to the company Gmail, like nikesh@. Every other address is dropped (catch-all: Drop).
- **Domain config:** `npm run deploy:prod` (in `site/`) deploys a separate Worker, `scaelmedia-site-production`, on `scaelmedia.com` and `www.scaelmedia.com`, and removes the pre-launch noindex for that deploy only. The domain has no website records today, so nothing is overwritten.

## Email on scaelmedia.com (as found on 9 Dec 2026)

- Incoming: Cloudflare Email Routing (MX `route1-3.mx.cloudflare.net`), SPF `include:_spf.mx.cloudflare.net`.
- Sending: Resend (DKIM `resend._domainkey`, return path `send.scaelmedia.com` on Amazon SES).
- DMARC `p=none` with Cloudflare reports: tighten it (see Must do, 5).
- scaelmedia.com is **not** in Microsoft 365. The M365 tenant holds only the outreach domains (getscaelmedia.com, scaelmediahq.com, tryscaelmedia.com). Keep it that way: the main domain stays clean of cold outreach.
- To **reply as** hello@ from Gmail: Gmail → Settings → Accounts → "Send mail as" → hello@scaelmedia.com, SMTP `smtp.resend.com`, port 465, user `resend`, password = a Resend API key with sending access. Create the key yourself in Resend.

## Already done in the site (11 Dec 2026)

- Every [bracket] placeholder is gone from the live pages: unconfirmed lines were cut, not guessed.
- Security: HSTS, no framing, nosniff, referrer and permissions policies, and a hash-locked Content-Security-Policy
  written on every build (`site/scripts/csp.mjs`). `npm audit` is clean. Tested under `wrangler dev` with the real headers.
- Booking: three questions, then the Cal.com calendar as a pop-up on the page; a finished booking lands on /book/thanks/.
- Search: the pages themselves no longer carry a robots noindex, so removing the header at launch is enough.
- Favicon, long-lived caching for built files, and the opening video no longer waits behind the 3D frames.
- `npm test` runs the self-checks; GitHub Actions (`.github/workflows/site.yml`) runs tests, build and audit on every push.

## Must do before launch

1. **Case studies.** The hero's case-study card, the proof bar, the Problem line and Results still present the four
   case studies as Scael's own results. They are general industry examples: reword them as such, or remove them.
2. **Privacy and terms.** Add the registered business name and how long booking answers are kept. Have a lawyer read both.
3. **Wrangler login.** Run `npx wrangler login` in `site/` and approve it in the browser.
4. ~~**Cal.com availability.**~~ Done 11 Dec 2026: the "Working hours" schedule is Mon–Fri 9:00–17:00
   America/New_York (6:00–14:00 US Pacific; 19:45–03:45 in Kathmandu, 18:45–02:45 from March to early November).
5. ~~**Domain security**~~ Done 11 Dec 2026: Always Use HTTPS on, minimum TLS 1.2, DMARC `p=quarantine`
   (move to `p=reject` after 2–4 weeks of clean reports), DNSSEC enabled (Cloudflare Registrar adds the DS record
   itself), www redirects to the root with a 301. Before any new tool sends as @scaelmedia.com (Klaviyo, for
   example), verify the domain in it first, or its mail lands in spam.

## Launch day

1. `cd site && npm run deploy:prod`
2. Check https://scaelmedia.com and https://www.scaelmedia.com load, and that `curl -I https://scaelmedia.com` shows no `x-robots-tag: noindex` and does show `content-security-policy`.
3. Cloudflare → scaelmedia.com → Rules → Redirect Rules → template "Redirect from WWW to root", so there is one address.
4. ~~Cal.com redirect on booking~~ Not needed: Cal.com now charges for it (Teams plan), and the site's pop-up already
   sends a finished booking to /book/thanks/ itself (`BookingForm.astro`, `bookingSuccessful`). Only the rare fallback
   (Cal's script fails to load, so the visitor books on cal.com) ends on Cal's own confirmation page.
5. ~~Test booking~~ Done 11 Dec 2026 on the live site: three questions, Cal pop-up with name, email and answers
   pre-filled, booking confirmed, landed on /book/thanks/, no blocked scripts. Booking cancelled in Cal.com.
6. ~~Test email to hello@~~ Done 11 Dec 2026: the test booking's confirmation and cancellation emails to hello@ both arrived in the company Gmail.
7. ~~Search Console~~ Done 11 Dec 2026: domain property `scaelmedia.com` on the company Google account, verified by a
   `google-site-verification` TXT record in Cloudflare DNS (keep it, or Google drops the verification). Sitemap
   submitted (2 pages found); home page indexing requested.

## Later

- Free-guide pop-up: needs the guide written and a Klaviyo list (`KLAVIYO_COMPANY_ID`, `KLAVIYO_GUIDE_LIST_ID` in `config.ts`).
- Notes on each email in /work (goal and the reason for one design choice), from the people who designed them.
