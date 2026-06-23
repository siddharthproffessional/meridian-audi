# Meridian Audi

A premium, production-grade single-franchise **Audi** dealership website for "Meridian Audi" (Seattle, WA). Built with **Vite + React + Tailwind CSS**, fully responsive, accessible, and SEO-aware.

> Dealership name, address, phone, staff, reviews, and imagery are placeholders, structured so a real store can swap them in one place (`src/data/site.js` and `src/data/inventory.js`).

## Run it

```bash
npm install
npm run dev      # starts Vite dev server at http://localhost:5173
npm run build    # production build -> dist/
npm run preview  # preview the production build
```

Requires Node 18+ (developed on Node 24).

## Design system — "Midnight + Electric"

Defined centrally in `tailwind.config.js` and `src/index.css`.

**Color**
- Canvas / surfaces: cool, blue-shifted near-black neutral scale `ink-950 #0A0E1A` → `ink-500`, layered for depth (not pure grey).
- Text: off-white `paper #F4F6FB` (primary), `mist #C3CADB` (secondary), `slate` (tertiary).
- The single saturated accent: **electric `#3E7BFA`** (with 50/100/200/300/400/500/600/700 ramp). Every interactive/energetic moment uses it and nothing else.
- Semantic: `success #34D399`, `warning #FBBF24`, `danger #F87171`.
- Contrast verified for WCAG AA on dark surfaces (paper 17.4:1, electric-300 9.6:1, electric 5.4:1; accent buttons use near-black ink text at 4.9:1).

**Typography**
- Headings: **Space Grotesk** (geometric grotesque display face) — `font-display`.
- Body: **Inter** (neutral, highly legible) — `font-sans`.
- Loaded via Google Fonts in `index.html`. A fluid `display-xl … display-sm` `clamp()` scale lives in the Tailwind theme.

**Spacing / finish:** 4/8px rhythm with a `section` (7rem) vertical scale, soft dark-friendly shadows + an accent `glow`, 1rem `card` radius, subtle film-of-motion (fade-up, marquee) that respects `prefers-reduced-motion`.

## Structure

```
meridian-audi/
├─ index.html                  # head defaults + Google Fonts
├─ tailwind.config.js          # the design tokens (color/type/spacing/shadow)
├─ vite.config.js · postcss.config.js
└─ src/
   ├─ main.jsx                 # Router + HelmetProvider bootstrap
   ├─ App.jsx                  # routes + scroll-to-top
   ├─ index.css                # base layer, focus rings, reduced-motion
   ├─ data/
   │  ├─ inventory.js          # 19 Audi listings (single source of truth) + helpers
   │  └─ site.js               # dealership NAP, hours, nav, rating
   ├─ hooks/
   │  ├─ useInventoryFilters.js# memoized search/filter/sort pipeline
   │  └─ useSeo.jsx            # per-page <title>/<meta> via react-helmet-async
   ├─ components/
   │  ├─ ui/                   # Button, Container, Badge/Chip, Field (Input/Select/Textarea), SectionHeader
   │  ├─ layout/               # Header (sticky + mobile menu), Footer, Layout, Logo
   │  ├─ home/                 # Hero, OffersBanner, FeaturedCarousel, BrandHighlights, Testimonials, ServiceTeaser
   │  ├─ inventory/            # VehicleCard, InventoryFilters, InventoryGrid, SearchBar, SortDropdown, Pagination
   │  ├─ detail/               # Gallery, SpecSheet, PaymentCalculator, SimilarVehicles
   │  ├─ forms/                # LeadForm (one reusable validated form, UI-only)
   │  └─ shared/               # LocationMap, PageHero
   └─ pages/                   # Home, Inventory, VehicleDetail, About, Service, Financing, Contact, Careers, NotFound
```

## Notable implementation details

- **Inventory pipeline** (`useInventoryFilters.js`): free-text search → faceted filters (model, trim, year, color, body, fuel, new/certified, max price) → sort, all memoized and instant. Active-filter chips, clear-all, live result count, page-size 9 pagination. Deep-linkable via query params (e.g. `/inventory?fuelType=Electric`).
- **Payment calculator** (`PaymentCalculator.jsx`): standard fixed-rate amortization with a documented 0% APR fallback; estimate-only disclaimer.
- **Vehicle detail**: descriptive routes (`/inventory/2026-audi-q5-premium-plus`), gallery, full spec sheet, calculator, validated inquiry form, scored similar-vehicles.
- **Forms** are UI-only with full client-side validation and success/error states. The `submit()` handler in `LeadForm.jsx` has a clearly-marked `BACKEND TODO` showing exactly where to drop a Formspree/webhook/CRM endpoint.
- **Accessibility**: semantic landmarks, one `<h1>` per page, skip link, alt text on all imagery, keyboard-navigable filters/forms, visible focus rings, ARIA on icon buttons and the mobile dialog.

## Placeholders to replace before launch

- Dealership name / address / phone / emails / social links — `src/data/site.js`.
- Real vehicle inventory feed + dealership VDP photography — `src/data/inventory.js` (currently Unsplash placeholders).
- Aggregate rating + testimonials (static placeholder data) — `src/data/site.js`, `components/home/Testimonials.jsx`.
- Staff names/photos, awards — `pages/About.jsx`.
- Job openings — `pages/Careers.jsx`.
- Legal links (Privacy / Terms / Accessibility) — `components/layout/Footer.jsx`.
- Google Maps embed coordinates — `src/data/site.js` (`mapsEmbedSrc`).

## Phase-2 / backend work (not in this build)

This is a fully working **front end**. The following require backend/integration work to go live:

- Real-time inventory sync (DMS/feed/CMS) — currently a static JSON-shaped file.
- Actual form submission + lead routing (Formspree/CRM/email) — forms are UI-only.
- Live Google Reviews aggregate — currently static placeholder data.
- Financing / credit pre-qualification — the Financing page is informational + lead capture only.
- Payment processing / online deposits.
- Staff/admin login + CMS to manage inventory, offers, and content.
- Map/geo accuracy (verify the embed coordinates for the real address).
```
