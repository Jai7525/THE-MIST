# THE MIST — Digital Luxury Fashion Showroom

Single-page editorial fashion showroom built with Next.js App Router, React 19, TypeScript, Tailwind CSS v4, Lenis smooth scroll, GSAP, Framer Motion, and optional Sanity CMS integration.

---

## Architecture & Section Journey

1. **Brand Intro (`IntroReveal.tsx`):** Session-scoped full-screen porcelain reveal featuring the architectural `TM` SVG monogram (`BrandLogo.tsx`) and `#B7A07A` hairline.
2. **Hero (`HeroSection.tsx`):** Transparent VP9-alpha three-model walking campaign film (`/videos/hero-fashion-film.webm`) integrated on `#F4F0E9` porcelain with offscreen playback pause.
3. **Runway (`RunwayCarousel.tsx` + `src/styles/runway.css`):** Interactive 12-slot CSS 3D circular garment ring with pointer drag/swipe, autoplay controls, keyboard navigation, and FLIP detail lightbox.
4. **Drop (`PopularPicksRow.tsx`):** Category-filterable 3-column garment shelf with hover detail cross-fade, live color swatches, and inline `S / M / L` quick-add.
5. **Offer Marquee (`OfferMarquee.tsx`):** Hover-pausing horizontal offer ticker linking directly to `#popular-picks`.
6. **Collections (`CollectionShowroomBento.tsx`):** Interactive 4-chapter atelier explorer (`New Arrivals`, `Outerwear`, `Essentials`, `Monochrome`) with layered silhouette and studio garment cards.
7. **Showroom (`CurvedShowroomWall.tsx`):** High-contrast `#171715` Obsidian editorial campaign photography rail.
8. **Product Detail (`ProductFeatureSection.tsx`):** Multi-angle garment inspector with color/size selection, wishlist toggle, and INR pricing.
9. **Reviews (`ReviewsSection.tsx`) & Footer (`FooterSection.tsx`):** Verified pull-quote spotlight linked to `#focused-garment`, followed by the Obsidian atelier dispatch footer.

---

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (`strict: true`)
- **Styling:** Tailwind CSS v4, Cormorant Garamond & Manrope (`next/font/google`)
- **Motion:** Lenis, GSAP + ScrollTrigger, Framer Motion
- **CMS:** Sanity (`next-sanity`, `@sanity/image-url`) with curated local fallbacks
- **Currency:** INR (`₹` formatted via `formatINR` in `src/lib/currency.ts`)

---

## Local Development Setup

```bash
npm install
cp .env.example .env.local   # Optional: configure Sanity Project ID
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Start Next.js development server (Turbopack) |
| `npm run typecheck` | Run strict TypeScript check (`tsc --noEmit`) |
| `npm run lint` | Run Next.js ESLint checks |
| `npm run build` | Build optimized production bundle |
| `npm run start` | Serve production build |

---

## Sanity CMS Setup

- Client & query helpers live in `src/sanity/lib/` (`client.ts`, `image.ts`, `queries.ts`).
- Document schemas live in `src/sanity/schemaTypes/index.ts`.
- Remote Sanity CDN (`cdn.sanity.io`) is configured in `next.config.ts`.
- When `NEXT_PUBLIC_SANITY_PROJECT_ID` is not set, `safeSanityFetch` serves the built-in local fallbacks cleanly.

---

## Documentation Index

Detailed specifications and audit history live in:
- [`docs/PROJECT_BLUEPRINT.md`](docs/PROJECT_BLUEPRINT.md)
- [`docs/MOTION_SPEC.md`](docs/MOTION_SPEC.md)
- [`docs/ASSET_MANIFEST.md`](docs/ASSET_MANIFEST.md)
- [`docs/ASSET_RESEARCH.md`](docs/ASSET_RESEARCH.md)
- [`PROJECT_AUDIT_REPORT.md`](PROJECT_AUDIT_REPORT.md)
