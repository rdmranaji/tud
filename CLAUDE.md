# CLAUDE.md

Guidance for Claude Code when working in this repository: the tudspaces.com website. It uses the same stack and conventions as `rdmranaji/gwg` (globalwebguru.com).

## Build / run
```bash
npm install
npm run dev        # Next.js dev server at http://localhost:3000
npm run build      # static HTML export -> out/ (contents go to public_html)
BASE_PATH=/tud NOINDEX=1 npm run build   # the GitHub Pages copy (served under /tud, hidden from search)
```
There is no lint or test suite. Verify a change with `npm run build` (it fails loudly on render errors), then serve `out/` with any static server (`npx serve out`) and open the page.

## Architecture
- **Next.js 16 (app router) + React 19 + framer-motion**, exported as static HTML (`output: 'export'` in `next.config.mjs`), so it runs on shared hosting with no Node server. Moved from Vite + react-router on 30 Nov 2026 with the same pages, URLs and look.
- `app/` holds one `page.jsx` per route (metadata from `meta(path)` and JSON-LD from `<Ld path>` in `app/seo.js`, both reading `ROUTES` in `src/routes.js`), plus `sitemap.js`, `robots.js`, `manifest.js` and `llms.txt/route.js`. Dynamic routes: `app/services/[slug]` and `app/[city]` (every entry in `CITY_PAGES`).
- The page bodies are client components in `src/views/` (`src/pages` is reserved by Next.js). `src/lib/router.jsx` maps the old react-router API (`Link to`, `useNavigate`, `useLocation`, `useParams`) onto Next.js, so components import from `@/lib/router`.
- **Adding a page:** add `app/<path>/page.jsx` AND an entry in `ROUTES` in `src/routes.js` (metadata, sitemap and llms.txt come from it).
- **Web app:** `app/manifest.js` (installable, shortcuts) and `public/sw.js` (network-first pages, cache-first scripts, styles, fonts and images; never caches `/api/`), registered in `Layout.jsx` except on localhost. Icons in `public/assets/icon-*.png`.
- **Cities:** `CITY_PAGES` in `src/data/pages.js`. `status: 'live'` (Ahmedabad, Surat, Navi Mumbai) get full pages; `'next'` and `'planned'` get honest coming-soon pages (online 3D design, register interest, partner). Hub at `/cities/`. Only mark a city live when TUD or a partner really executes there.
- **Catalogue:** `/materials/` and `/modular-furniture/` (`src/views/Catalogue.jsx`, data in `src/data/catalogue.js`). Brands are plain text, never logos (trademarks). Hettich and Faber are in every package; the on-request list is for the owner to confirm.
- **Content lives in data, not components:** `src/data/content.json` (site settings, tracking IDs, facts, packages, room-by-room inclusions for the floor plan, offerings, steps, cities, gallery, FAQ). `src/data/site.js` re-exports it and holds `MENU`.
- **Inner pages (Nov 2026):** `src/views/Inner.jsx` renders the services hub and `/services/<slug>/`, the three city pages (`/interior-designers-<city>/`), `/designs/`, `/projects/`, `/price-calculator/`, `/how-it-works/`, `/experience-center/`, `/partner-with-us/`, `/guides/interior-cost-ahmedabad/` and `/faq/`. Their content lives in `src/data/pages.js` (SERVICES, CITY_PAGES, COMMITMENTS, PARTNER, GUIDES, NAV for the mega menu, FOOT for the footer, ANNOUNCE for the top bar; empty text hides it). Shared pieces are in `src/components/Page.jsx` (PageHead, StartBand with the `#start` form on every page, Gallery with lightbox, QA). `/design-your-home/` is `src/views/DesignHome.jsx`. The price calculator only shows published package prices; kitchen and wardrobe requests go to WhatsApp until the owner publishes rates. Partner economics are not published on the site.
- **Trust terms (Nov 2026):** `OFFER`, `EMI`, `WARRANTY`, `BUILT` and `OFFICE_PHOTOS` in `src/data/pages.js` drive the year-end offer (banner, home band, `/offers/`, compact bands on service, city and calculator pages), the no-cost EMI estimator, the 10-year woodwork warranty and the finished-home proof (`src/components/Trust.jsx`). The offer, EMI and woodwork warranty were added at the owner's request and must be confirmed by him before going live; set `on: false` to hide the offer or EMI. `BUILT` and `OFFICE_PHOTOS` hold real photos of finished work (files in `public/media/built/`); while empty, the site shows a book-a-site-visit block instead. The design gallery is at `/design-gallery/` because `/designs/` is the server's QR funnel folder.
- `src/components/Interactive.jsx`: BuildWord (H1 rotator), SketchReveal (sketch to 3D slider), Marquee, PlanExplorer (live floor plan for homes and offices), PayBar, Process, FilmStrip, Faq, LeadForm.
- `src/components/Layout.jsx`: header, mobile menu, footer, WhatsApp float, mobile dock, service-worker registration and the scroll-reveal observer.
- `public/api/`: lead API copied from the GWG site (saves to MySQL table `tud_leads`, emails, CSV backup, dashboard at `/api/leads.php`). Config is read from `tud-config.php` one level above public_html, else `api/config.php` (template: `api/config.sample.php`).

## Key conventions
- **SSR-safe render code:** no `window`, `document`, `Date.now()` or random values during render; use `useEffect`.
- **Scroll reveal:** add class `rv`. Visibility is driven by the `data-in` attribute; CSS hides `.rv` only when `<html>` has class `js`.
- **Asset paths:** wrap every `/assets/...` and `/media/...` path in `asset()` from `src/lib/asset.js` (adds the base path on GitHub Pages).
- **Speed:** the page's main image must render visible in the HTML (no `initial` opacity on first paint). Lighthouse (mobile) on 30 Nov 2026: Performance 94-95, Best practices 100, SEO 100.
- **Styling:** one hand-written stylesheet, `src/styles.css`. Light theme only (owner's decision). Palette chosen to read modern and trustworthy: warm white `#FAFAF7`, charcoal ink `#15191C`, petrol blue `#0F4C5C` as the brand colour (`--teal`: buttons, selected states, numbers), brass `#B08D3C` (`--gold`) for small details only. Fonts Cormorant Garamond (headings) and Manrope (body). Change colours through the variables at the top of the file; the `STUDIO FEEL` and `PALETTE v2` blocks at the end override earlier rules.
- **Honest claims:** prices, inclusions, the 45-working-day line and the Hettich warranty come from the owner's published packages. Images are 3D design concepts and are labelled as such. Do not add invented testimonials, client logos, project counts or prices. Older completed projects are not shown, at the owner's request.
- **Server-only folders:** `/backend/` and `/designs/` (the QR-campaign funnel and its admin) live on the server, are not in git, and must never be deleted or redirected.

## Deployment
Test copy: `.github/workflows/pages.yml` publishes every push to `main` to GitHub Pages at https://rdmranaji.github.io/tud/ (built with `BASE_PATH=/tud` and `NOINDEX=1`, so it is hidden from search engines; forms fall back to WhatsApp there). The repo is public for this since 30 Nov 2026; never commit secrets.

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and commits `out/` to the `deploy` branch for Hostinger (hPanel > Git) to pull into `public_html`. Never commit build output to `main`.
