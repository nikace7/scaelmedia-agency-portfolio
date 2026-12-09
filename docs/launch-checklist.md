# Launch checklist: scaelmedia.com

The site is built and runs on the preview (workers.dev, kept out of search). This is what stands between it and going live.

## Already set up

- **Booking:** Cal.com event "Free email audit", 20 min, Cal Video, at `cal.com/scaelmedia/audit`. The site's form sends the visitor there with name, email and their four answers already filled in (`site/src/config.ts`, `CAL_LINK`).
- **hello@scaelmedia.com:** Cloudflare Email Routing forwards it to the company Gmail, like nikesh@. Every other address is dropped (catch-all: Drop).
- **Domain config:** `npm run deploy:prod` (in `site/`) deploys a separate Worker, `scaelmedia-site-production`, on `scaelmedia.com` and `www.scaelmedia.com`, and removes the pre-launch noindex for that deploy only. The domain has no website records today, so nothing is overwritten.

## Email on scaelmedia.com (as found on 9 Dec 2026)

- Incoming: Cloudflare Email Routing (MX `route1-3.mx.cloudflare.net`), SPF `include:_spf.mx.cloudflare.net`.
- Sending: Resend (DKIM `resend._domainkey`, return path `send.scaelmedia.com` on Amazon SES).
- DMARC `p=none` with Cloudflare reports. Tighten to `p=quarantine` after a few weeks of clean reports.
- scaelmedia.com is **not** in Microsoft 365. The M365 tenant holds only the outreach domains (getscaelmedia.com, scaelmediahq.com, tryscaelmedia.com). Keep it that way: the main domain stays clean of cold outreach.
- To **reply as** hello@ from Gmail: Gmail → Settings → Accounts → "Send mail as" → hello@scaelmedia.com, SMTP `smtp.resend.com`, port 465, user `resend`, password = a Resend API key with sending access. Create the key yourself in Resend.

## Must do before launch

1. **Case studies.** The hero's "Latest result", the proof bar, the Problem line and Results still present the four case studies as Scael's own results. They are general industry examples: reword them as such, or remove them.
2. **Placeholders** shown in [brackets] on the page. Each needs a real answer from Nischal or a decision to cut the line:
   - Audit length (the Cal event is set to 20 minutes)
   - Who works on each account (strategist, writer, designer?)
   - Kickoff timing (days 1–14), how far ahead the campaign calendar is planned
   - Guarantee conditions; "you keep everything in Klaviyo" [Confirm]; first-month results line [Confirm]
   - Comparison table: in-house salary, ramp-up time and cost ranges
   - Founder line ("One line from Nischal")
   - Privacy and terms: legal business name, address, data retention, liability, governing law. Have a lawyer read both pages.
3. **Wrangler login.** The CLI's login expired on 9 Dec. Run `npx wrangler login` in `site/` and approve it in the browser.
4. **Cal.com availability.** It is set to 9:00–17:00 Asia/Kathmandu, which is late night to early morning in the US. Pick hours that overlap with the stores you're selling to (Cal.com → Availability).

## Launch day

1. `cd site && npm run deploy:prod`
2. Check https://scaelmedia.com and https://www.scaelmedia.com load, and that `curl -I https://scaelmedia.com` shows no `x-robots-tag: noindex`.
3. Cloudflare → scaelmedia.com → Rules → Redirect Rules → template "Redirect from WWW to root", so there is one address.
4. Cal.com → Free email audit → Confirmation (Advanced) → redirect on booking to `https://scaelmedia.com/book/thanks/`.
5. Book a test call through the site, then cancel it.
6. Send a test email to hello@ and check it arrives.
7. Submit `https://scaelmedia.com/sitemap.xml` in Google Search Console.

## Later

- Free-guide pop-up: needs the guide written and a Klaviyo list (`KLAVIYO_COMPANY_ID`, `KLAVIYO_GUIDE_LIST_ID` in `config.ts`).
- Notes on each email in /work (goal and the reason for one design choice), from the people who designed them.
