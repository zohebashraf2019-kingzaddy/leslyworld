# Lesley — Personal Brand Website

Luxury editorial website for **Lesley Izquierdo** (@lesley_left): model, and fashion, beauty & lifestyle creator.
Built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4 and Framer Motion. Deploys on Vercel.

## Pages
Home · About Me · Portfolio · Collaborations (+ one page per brand) · Shop My Favorites (incl. Shop My Looks) · Social · Media Kit · Work With Me (contact) · Privacy Policy · Affiliate Disclosure

## Editing content
Nearly everything lives in **`lib/content.ts`**: portfolio photos and videos, brands and relationship labels, shop items, Shop My Looks hotspots, services, measurements and milestones.
Media files are in `public/media/photos` and `public/media/video`.

**Content rules (from the brief):** use only real, approved photos of Lesley; never invent follower counts, engagement stats, discount codes or testimonials; never call a brand a paid sponsorship unless Lesley confirms it.

- **Media kit stats:** add verified figures to the `stats` array in `app/media-kit/page.tsx`.
- **Shop My Looks:** set `brandSlug` on a hotspot to show a Shop button for it.
- **Amazon products:** add them to `shopItems` once Lesley sends her approved list.

## Affiliate links & click tracking
Shopping buttons point to `/go/<brand-slug>`. That route logs the click (visible in Vercel → Logs) and sends a GA4 `affiliate_click` event if GA is enabled, then redirects with a 307 to Lesley's original link **exactly as written**, so referral IDs are never changed.

## Contact form
`POST /api/contact`: server-side validation, honeypot plus time-to-submit spam checks, basic rate limiting, optional attachment (PDF/JPG/PNG/WEBP, up to 4 MB) and HTML-escaped email.
Emails are sent through [Resend](https://resend.com). Without an API key, inquiries are logged to the server console.

## Environment variables
See `.env.example`:
| Var | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key for inquiry emails |
| `CONTACT_TO_EMAIL` | Where inquiries go (comma-separate for several) |
| `CONTACT_FROM_EMAIL` | Verified sender, e.g. `Lesley Website <inquiries@domain.com>` |
| `NEXT_PUBLIC_GA_ID` | Optional Google Analytics 4 ID |
| `NEXT_PUBLIC_SITE_URL` | Final domain, used for SEO and the sitemap |

## Develop
```bash
npm install
npm run dev
```

---
Designed & Developed by [Nexora Digital LLC](https://www.nexoradigital.live/)

## Logo
The chosen logo is **The Signature**: "Lesley" set in Pinyon Script with IZQUIERDO in spaced Manrope capitals (`components/Logo.tsx`).
Ready-made files are in `public/brand/`: transparent PNGs in onyx, ivory and champagne, plus a 1024 px monogram. The browser-tab and Apple icons are `app/icon.png` and `app/apple-icon.png`.
