# Arusha Vista Tours — Tanzania safari website

The website for Arusha Vista Tours, a tour operator based in Arusha. It covers safaris, Kilimanjaro climbs, Zanzibar holidays and day trips. It is built with [Astro](https://astro.build) as a static site and runs on **Cloudflare Pages**. Each push to GitHub triggers a new deploy.

## Run it locally

```bash
nvm use            # Node 22 (see .nvmrc)
npm install
npm run dev        # http://localhost:4321
npm run build      # writes the static site to dist/
npx wrangler pages dev dist   # serves dist/ with the /api/enquiry function, like production
```

## Where to edit content

Most of the content lives in plain TypeScript data files, so most changes don't touch the page templates.

| What | File |
| --- | --- |
| Company name, phone, WhatsApp, email, address, social links | `src/data/site.ts` |
| Tours: itineraries, prices, inclusions, galleries | `src/data/tours.ts` |
| Safari styles, destinations, reviews, FAQs | `src/data/catalog.ts` |
| Blog posts | `src/data/posts.ts` |
| Photos | `src/data/photos.ts` |
| Colours, fonts, spacing | `src/styles/tokens.css` |
| Old URL redirects, security headers | `public/_redirects`, `public/_headers` |

A new tour gets its own page at `/tours/<slug>/`. It is also added automatically to the tour list, its filters, the related destination and style pages, and the sitemap.

**Before launch, replace the placeholders.** Search the code for `TODO`. The placeholders are:
- the contact details in `site.ts`
- the team in `about.astro`
- the sample reviews in `catalog.ts`

The photos are hot-linked from Unsplash. To use your own, put the files in `public/images/` and set their paths (for example `"/images/serengeti.jpg"`) in `photos.ts`.

## Enquiry form

The enquiry form and the trip planner both send to the Pages Function `functions/api/enquiry.ts`. Set these in Cloudflare (**Pages → asili-trails → Settings → Variables and Secrets**):

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` (secret) | [Resend](https://resend.com) API key, used to email each enquiry |
| `ENQUIRY_TO` | Where enquiries go, e.g. `bookings@yourdomain.com` (separate several with commas) |
| `ENQUIRY_FROM` | Verified sender, e.g. `Arusha Vista Tours <web@yourdomain.com>` |
| `ENQUIRIES` (KV binding, optional) | Also stores each enquiry in a KV namespace as a backup |
| `SITE_URL` (build variable) | The production domain, used for canonical URLs and the sitemap |

If neither email nor KV is configured, the form tells visitors to contact you by email or WhatsApp instead. It never claims to have sent a message it could not deliver.

## Deploying

The Cloudflare Pages project `asili-trails` is connected to this repository:
- **Build command:** `npm run build`
- **Output directory:** `dist`
- **Production branch:** `main`

Every other branch gets its own preview URL. A merge to `main` publishes the site to production.

## Design reference

`design-prototype/` holds the original HTML design mock-ups and the Savera design system they use. It is kept for reference only and is not deployed.
