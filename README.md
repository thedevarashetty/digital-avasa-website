# Digital Avasa — Official Website

**One brand. Two experiences. One digital ecosystem.**

The website for Digital Avasa (*Learn • Automate • Grow*), with two complete experiences that visitors switch between using the **STUDIO | ACADEMY** toggle in the header:

- **Digital Avasa Studio** (`/studio`): digital marketing and business growth services. Dark navy, premium, results-focused.
- **Digital Avasa Academy** (`/academy`): Telugu-first practical digital marketing education. Light, approachable, learning-focused.

The brand follows *Digital Avasa Brand Guidelines v1.0*: the "Momentum a" logo, Avasa Blue `#2341E0`, Momentum Orange `#FF6B1A`, Deep Navy `#0F1B3D`, Cloud `#F5F6FA`, Poppins and Noto Sans Telugu.

---

## 1. Quick start (local)

You need **Node.js 20 or newer** (LTS is recommended).

```bash
npm install
cp .env.example .env.local     # optional for local work
npm run dev                    # http://localhost:3000
```

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Production build (also type-checks and lints) |
| `npm start` | Serves the production build on port 3000 |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |

In development, form submissions are printed to the terminal when no lead channel is configured.

---

## 2. Technology stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS v4**, with brand design tokens in `src/app/globals.css`
- **Lucide** icons
- **Zod** for one shared set of validation rules, used by both the browser and the server
- Self-hosted fonts via **@fontsource** (Poppins, Noto Sans Telugu), so no Google Fonts request is made
- Every page is prerendered as static HTML. Only `/api/enquiry` runs on the server, plus a small middleware on `/`.

---

## 3. Project structure

```
src/
├── config/site.ts            ← ALL business details: contact, WhatsApp, pricing, payment links, socials
├── content/
│   ├── studio.ts             ← Studio copy: 15 services, categories, process, FAQs, case studies
│   └── academy.ts            ← Academy copy: curriculum (16 modules), stages, learning experience, FAQs
├── lib/
│   ├── modes.ts              ← Studio/Academy routing, equivalent-page map, navigation per mode
│   ├── enquiry.ts            ← Form schemas (shared by browser + server)
│   ├── seo.ts / course.ts    ← Metadata helpers and structured data (JSON-LD)
│   └── track.ts              ← GA4 + Meta Pixel lead events
├── components/
│   ├── SiteHeader.tsx        ← Header, the STUDIO | ACADEMY switcher, transition curtain, mobile menu
│   ├── EnquiryForm.tsx       ← All forms (Studio project, Academy enquiry/consultation/enrollment)
│   ├── Footers.tsx           ← Separate Studio and Academy footers
│   ├── studio.tsx / academy.tsx  ← Mode-specific building blocks (heroes, cards, price card, CTAs)
│   └── ui.tsx, Logo.tsx, …   ← Shared primitives
├── app/
│   ├── page.tsx              ← "/" gateway (split screen: Studio | Academy)
│   ├── studio/…              ← Studio pages + layout (navy theme, Studio footer)
│   ├── academy/…             ← Academy pages + layout (light theme, Academy footer)
│   ├── api/enquiry/route.ts  ← Lead API: validation, honeypot, rate limit, delivery
│   ├── sitemap.ts, robots.ts, manifest.ts, not-found.tsx, privacy/, terms/
│   └── icon.png, apple-icon.png, favicon.ico
└── middleware.ts             ← Sends returning visitors on "/" to their last-used mode
public/
├── brand/                    ← Vector logos (rebuilt from the approved artwork), app icon
└── og/                       ← Social share images (Studio, Academy, main)
```

### All pages

| Studio | Academy |
|---|---|
| `/studio` | `/academy` |
| `/studio/services` | `/academy/programmes` |
| `/studio/services/[15 services]`, e.g. `meta-ads`, `website-development`, `personal-branding` | `/academy/digital-marketing` |
| `/studio/process` | `/academy/digital-marketing/curriculum` |
| `/studio/portfolio` | `/academy/learning-experience` |
| `/studio/about` | `/academy/about` |
| `/studio/contact` | `/academy/faq` |
| | `/academy/contact` |
| | `/academy/enroll` |

Shared pages: `/` (gateway), `/privacy`, `/terms` and the 404 page.

---

## 4. How the mode switcher works

- **It changes the whole experience:** its own homepage, navigation, CTAs, footer, colour theme, page structure and conversion journey.
- **It goes to the equivalent page.** For example, Studio About goes to Academy About, Studio Process to Learning Experience, a service page to the Digital Marketing Programme, and Academy FAQ to the Studio FAQs. Pages with no equivalent go to the other homepage. The mapping is in `src/lib/modes.ts` (`equivalentPath`).
- **There is no page reload.** Client-side navigation plays a 45° sweep transition based on the logo's stem. The animation is skipped for visitors who prefer reduced motion.
- **URLs are real and shareable** (`/studio/...`, `/academy/...`), and browser back and forward work normally.
- **The choice is remembered.** It is stored in `localStorage` and in a `da_mode` cookie. Returning visitors who open `/` go straight to their last mode, and `/?choose=1` always shows the gateway.
- **It is accessible.** The switcher is made of real links with `aria-current`, it works without JavaScript and it is keyboard-friendly.

---

## 5. Configuration (what you edit)

Open **`src/config/site.ts`**. Every value marked `TODO(owner)` needs your confirmation:

| Setting | Current value | Action |
|---|---|---|
| `site.url` / `NEXT_PUBLIC_SITE_URL` | `https://digitalavasa.com` | Confirm the final domain |
| `contact.email` | `info@hirevistacareers.in` | Switch to a Digital Avasa address when ready |
| `contact.whatsapp` | `919701630881` | Confirm this is the business WhatsApp number |
| `social.*` | empty (icons hidden) | Add URLs once the @digitalavasa handles exist |
| `parent.url` | empty | HireVista Careers website |
| `studioConfig.consultationUrl` | empty | Calendly/Cal.com link adds a "Book a consultation" button |
| `academyConfig.programme.price` / `referencePrice` | ₹4,999 / ₹14,999 | Change anytime; updates everywhere |
| `programme.duration`, `nextBatch`, `classTimings` | not set ("Announced soon") | Fill in when the batch is fixed |
| `academyConfig.paymentUrl` | empty | Add a Razorpay Payment Page/Link to show a "Pay securely" button on `/academy/enroll` |

Copy lives in `src/content/studio.ts` and `src/content/academy.ts`:

- **Add a Studio service:** add an object to `services`. Its page, sitemap entry and menu links are created automatically.
- **Add a case study:** add it to `caseStudies`. The "coming soon" panels are replaced automatically. Only publish real results that the client has approved.
- **Add a programme:** add it to `programmes` / `upcomingProgrammes`.

---

## 6. Integrations: what's ready and what needs your input

| Integration | Status | What you need to do |
|---|---|---|
| **Lead delivery** | Built (`/api/enquiry`) | **Required before launch:** set `ENQUIRY_WEBHOOK_URL` and/or `RESEND_API_KEY` + `ENQUIRY_TO_EMAIL`. Until one is set, the live site does not lose leads: it gives visitors a "Send on WhatsApp" button with their details already filled in. |
| Google Sheets (lead log) | Ready | Deploy `docs/google-sheets-webhook.gs` as a Google Apps Script web app, then use its URL as `ENQUIRY_WEBHOOK_URL` |
| WhatsApp | Live | Click-to-chat links with mode-specific messages everywhere |
| Google Analytics 4 | Ready | Set `NEXT_PUBLIC_GA_ID`. A `generate_lead` event fires on every form success and `whatsapp_click` on WhatsApp clicks |
| Meta Pixel | Ready | Set `NEXT_PUBLIC_META_PIXEL_ID`. A `Lead` event fires on form success and `Contact` on WhatsApp clicks |
| Google Search Console | Ready | Set `NEXT_PUBLIC_GSC_VERIFICATION`, then submit `https://<domain>/sitemap.xml` |
| Payment gateway | Placeholder | Add a Razorpay Payment Link to `academyConfig.paymentUrl`. Your existing Razorpay + Cloudflare Workers course backend can be linked the same way. |
| CRM | Ready via webhook | Point `ENQUIRY_WEBHOOK_URL` at your CRM's webhook (Zoho, HubSpot, LeadSquared, Pabbly, Make or Zapier) |
| Student accounts, LMS, dashboards | Not built (by design) | The architecture leaves room: add `/academy/(account)/…` routes and an auth provider when needed |

Each lead payload looks like this:
`{ type, label, mode, data: {…form fields}, page, receivedAt }`

---

## 7. Deployment (recommended: Vercel)

1. Push this folder to a GitHub repository.
2. Go to **vercel.com**, choose **New Project** and import the repo. The framework is detected as Next.js automatically.
3. In **Settings → Environment Variables**, add the values from `.env.example`. At minimum set `NEXT_PUBLIC_SITE_URL` and one lead channel.
4. Deploy. Then go to **Settings → Domains** and add `digitalavasa.com` (and `www`), and update DNS at your registrar as Vercel instructs.
5. After the site goes live, submit the sitemap in Google Search Console and test one enquiry from each form.

Any host that runs Next.js 15 also works, for example Netlify, Cloudflare (via OpenNext), or a Node server running `npm run build && npm start`.

---

## 8. SEO

- Every page has a unique `<title>`, meta description, canonical URL and Open Graph/Twitter cards. Studio and Academy use different share images.
- Studio and Academy have separate keyword strategies. Studio targets agency searches in Hyderabad (Meta Ads, lead generation, websites, SEO, social media). Academy targets Telugu course searches (digital marketing course in Telugu, Meta Ads, WhatsApp marketing).
- Structured data: `Organization`, `WebSite`, `ProfessionalService` with an offer catalogue, `Service` on each service page, `Course` with syllabus and offer, `FAQPage` and `BreadcrumbList`.
- `sitemap.xml` covers all 33 public URLs. `robots.txt` blocks `/api/`.
- Each page has exactly one H1, with semantic sections, alt text, internal cross-links between modes, and Telugu text marked `lang="te"`.

---

## 9. Testing report (11 Dec 2026)

Tested on the production build (`next build` + `next start`) in Chrome, using automated Playwright runs.

| Area | Result |
|---|---|
| Build, types and lint | ✅ Clean |
| Crawl of every internal link (34 pages) | ✅ 0 broken links, 0 console errors |
| SEO tags on every page (title, description, canonical, OG, single H1, image alt) | ✅ All present. Titles are unique (the gateway's only duplicate is its own `?choose=1` URL, which is canonicalised to `/`) |
| Mode switcher: Studio About → Academy About, plus 7 other mappings | ✅ All correct |
| No full page reload on switch, transition clears, header/nav/footer update | ✅ |
| Browser back and forward across modes | ✅ The switcher state follows history |
| Mode remembered across visits (`/` → last mode) | ✅ |
| Forms: required fields, invalid email/phone, focus on first error, acknowledgement checkbox | ✅ |
| Forms: delivery to webhook (Studio project, enrollment, consultation) | ✅ Payloads received |
| WhatsApp links | ✅ Correct number and pre-filled messages |
| Mobile (320 / 360 / 390 px): no horizontal overflow on any page | ✅ |
| Mobile menu: opens, closes on navigation, includes the switcher | ✅ |
| Desktop 1440 px visual review: gateway, Studio home, Academy home, service, process, contact, curriculum, enroll, portfolio | ✅ |
| Performance basics | ✅ Static pages, about 103–148 kB first-load JS, self-hosted fonts, SVG logos, no layout-shifting images |

Bugs found and fixed during testing: the mobile menu was trapped inside the blurred header; the Academy hero overflowed on narrow phones; the transition curtain showed a sliver at rest; the switcher label was clipped at 320 px; and the logo was below the brand minimum width on small phones (the symbol is now used on its own there, as the guidelines specify).

---

## 10. Known limitations

- **Leads need a delivery channel.** Until `ENQUIRY_WEBHOOK_URL` or Resend is configured, the live site offers WhatsApp as a fallback instead of storing leads.
- **No real case studies, testimonials or instructor profiles yet.** These areas are clearly labelled "Coming soon" on purpose, so no proof is invented.
- **Programme duration, batch dates and class timings** show "Announced soon" until they are set in the config.
- **Rate limiting** is per server instance and in memory, which is basic spam protection. For high volume, add Vercel KV/Upstash or a CAPTCHA (e.g. Cloudflare Turnstile).
- **Privacy Policy and Terms** are plain-language starting points. Have them reviewed (India's DPDP Act, 2023) and add refund and cancellation terms before taking payments.
- **Meta Pixel** records the first page view. SPA page views after that are not sent as separate PageView events, while Lead/Contact events are.
- The vector logo was rebuilt from the approved logo artwork using Poppins SemiBold outlines and checked by overlay against it. If you have the original SVG master from the brand kit zip, you can drop it into `public/brand/` with the same filenames.

---

## 11. Recommended next steps

1. Connect lead delivery (a Google Sheet via Apps Script takes about 10 minutes), then send one test enquiry from each form.
2. Set the Academy batch details and the Razorpay payment link.
3. Publish the first Studio case study (with the client's permission) and the instructor profile.
4. Create the @digitalavasa social profiles and add them to the config.
5. Add industry landing pages, for example `/studio/industries/real-estate`, to target local searches.
6. Add a free resources/blog section for Academy SEO (Telugu-language guides).
7. Later: student accounts, an LMS and automated enrollment (payment webhook → Telegram invite), built on the existing route structure.
