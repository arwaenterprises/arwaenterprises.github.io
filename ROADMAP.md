# Arwa Enterprises website: roadmap

Updated 2026-12-09. Work through this one item at a time. Tick a box when it is done and live.
Items marked **(verify)** are things not confirmed yet. Check them before relying on them.

## Decisions taken
- **Markets:** both India and Saudi Arabia / GCC. Content is English + Arabic (Hindi optional later).
- **Pricing:** no prices on the website. Every app is quoted on the work and time required. Site CTA is "Get a Quote" / "Share Your Requirements".
- **Monetisation:** direct sales of apps and custom work (quotes), not ads. Google AdSense is **parked**: the site is a thin marketing site and DAWAM is a logged-in app, so it is a poor fit. See `ADSENSE_PLAN.md` for the background. Revisit only if a real blog/guides section gets built.
- **Hosting:** static HTML on GitHub Pages, custom domain via `CNAME` (`arwaenterprises.com`). Admin area uses Supabase.

## Done
- [x] Prices removed from the home page (pricing box, "Affordable Pricing" card, nav label). Pricing section is now a quote section.
- [x] Requirements chat for prospects: `/requirements/` (Arabic first, English toggle, one question at a time, type or voice, ends with a summary sent via WhatsApp or copied). No sign-in, no AI cost. First use: the restaurant prospect.
- [x] Survey of the current site and gap list (this file).

## Open decisions (need the owner)
- [ ] **Free trial claims.** The site still says "14-day free trial, no credit card" in the nav button, hero, FAQ, final call to action and the app-picker popup. Is a trial still offered, given quote-based work? If not, reword to "Request a demo".
- [ ] **Legal name and address** for the footer and legal pages. The footer shows Riyadh, Saudi Arabia, with a +91 phone number. Is there also an India address or registration? Any GST/CR number to show?
- [ ] **Contact form** currently only opens WhatsApp. Decide whether to add an email/lead-capture service (verify options and pricing).
- [ ] **Analytics tool** (Google Analytics 4, Cloudflare Web Analytics, GoatCounter, Plausible, etc.). Decide, then supply the ID.
- [ ] **Where the DAWAM app lives** (repo/subdomain). Needed before any billing or sign-up work.
- [ ] **Which pages and apps to show publicly** (Dawam, MediFlow; the home page also lists Inventory, Property, Billing, Sales).
- [ ] **Arabic URLs:** keep the in-page toggle, or add separate `/ar/` pages for Arabic search traffic.

## Phase 1: Foundation (can start now)
- [ ] About page (who you are, what you build, both markets).
- [ ] Privacy Policy, Terms, Cookie policy. Drafts only; **a lawyer must review**. India's Digital Personal Data Protection Act and Saudi PDPL may apply **(verify with the lawyer)**. DAWAM face-recognition data is sensitive and needs a clear paragraph.
- [ ] Footer links to About / Privacy / Terms / Contact on every page.
- [ ] Fix placeholder links (`href="#"`: 2 on home, 1 on DAWAM, 3 on MediFlow).
- [ ] `robots.txt`, `sitemap.xml`, a 404 page, favicon.
- [ ] SEO tags on every page: canonical, Open Graph / social preview, page descriptions, structured data (Organization).
- [ ] `noindex` on `admin/` and on `requirements/` (requirements already has it).
- [ ] Re-check the Supabase RLS rules for the admin area. The anon key is public in `admin/js/admin.js`, so security depends on RLS **(verify)**.

## Phase 2: Conversion
- [ ] Analytics added once the tool is chosen (and the Privacy Policy updated to match).
- [ ] Proper lead capture: contact form and requirements form deliver to email / a sheet, not only WhatsApp.
- [ ] Add a "Share your requirements" link in the nav and footer, and on product pages (home page pricing section already links to it).
- [ ] Replace "Start Free Trial" wording if the trial decision above changes.
- [ ] A short "How we work" section: share requirements, we send a quote, build, support.

## Phase 3: Proof and content
- [ ] Real screenshots for DAWAM (only one exists) and MediFlow (none). Needs material from the owner.
- [ ] Demo video (the `dawam/assets/videos/` folder is empty).
- [ ] Testimonials / customer logos / short case studies. **Real ones only; none will be invented.**
- [ ] Help / Docs section for each app.
- [ ] Guides or blog for search traffic: attendance and payroll, pharmacy inventory, restaurant billing, etc. Original writing only.
- [ ] Requirements forms tailored per industry (restaurant done; pharmacy, retail, property later), or one form with an industry selector.

## Phase 4: Payments and customer accounts (later)
- [ ] Decide invoicing method: manual quotes and invoices at first, or a payment gateway. Candidates depend on market (verify availability, fees, KYC for each).
- [ ] Customer sign-up / onboarding flow for DAWAM and other apps.
- [ ] Refund / cancellation policy page.

## Phase 5: Optional
- [ ] Revisit AdSense only if a real content section exists (see `ADSENSE_PLAN.md`).
- [ ] Separate Arabic pages (`/ar/`) and Hindi.
- [ ] Performance pass (shared CSS/JS instead of inline in each file).

## Requirements questionnaire and AI interviewer (generic, any business or need)
- `/requirements/` asks 8 topics: who they are, what they want, why/main problem (with a recent example), what they use today, what the new thing must work with, users and devices, size, timing. Nothing is industry-specific.
- Hybrid design: the page owns the checklist, so no topic is skipped or repeated. In adaptive mode (`?ai=1`) the AI words each question from the customer's last answer, may ask one clarifying follow-up (max 3 per interview), may suggest 2 to 4 tap-to-answer options (never invented names, last one means "not sure"), and may say a topic does not apply. Any step the AI cannot do falls back to a hand-written question and the AI is tried again on the next step. If the free allowance is used up it shows one short line and stops trying.
- At the end the AI writes a short English brief for the owner; the raw answers are always included. Model: `@cf/meta/llama-3.1-8b-instruct` only (`netlify/functions/interview.js`).
- Earlier live test of a free-roaming interviewer (AI chooses topics) showed repeats, awkward Arabic and wrong-language rejections, which is why the page now owns the checklist.
- [x] Adaptive AI interview is now the default (add `?noai` to the link for fixed questions only); 13 topics; white chat theme; suggestions collapsed; one-tap WhatsApp send at the end.
- [ ] Verify the WhatsApp link length limit on real phones with long Arabic answers (the Copy button always has the full text).
- [x] In-page mic button removed; customers use their phone keyboard microphone (placeholder says so).
- [ ] Optional later: a shared counter for the daily cap, and Cloudflare Turnstile against bots.

## Notes on the requirements form
- It sends nothing by itself. It builds a text summary and opens WhatsApp (to the number already on the site) or copies the text.
- **Voice typing** uses the browser's built-in speech-to-text. It works in some browsers (Chrome-based ones, as far as I know) and not others, and language support varies **(verify on the devices your customers use)**. The "Send a voice note" button is the fallback: it opens a WhatsApp chat so she can record a voice note.
- It is live only after this branch is merged to the branch GitHub Pages serves **(verify which branch that is)**. Link to share afterwards: `https://arwaenterprises.com/requirements/`.

## Requirements page: three parts (decided)
- Part 1 form (name, business, type, city, current app), Part 2 chat for the explaining questions (AI words them, follows up, skips what is answered, flags nonsense), Part 3 form (users, devices, staff, branches, volume, languages, start, budget, extra). Ends with one WhatsApp button.
- [ ] Check the whole flow on a real phone in Arabic and English; verify the WhatsApp link length limit.
