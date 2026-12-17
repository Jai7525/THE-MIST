# THE MIST (MAISON ÉLAN) — Project Audit & Cleanup Report

**Audit Date:** 2026-12-17  
**Workspace:** `c:\Users\JAI\Downloads\MAISON ÉLAN`  
**Audit Scope:** Full recursive inspection before GitHub preparation (`src/`, `public/`, root configs, documentation, dependencies, and build outputs).

---

## 1. Inventory Summary

- **Source Code (`src/`):** 31 files (`app/`, `components/layout/`, `components/sections/`, `components/ui/`, `context/`, `lib/`, `sanity/`, `styles/`)
- **Public Assets (`public/`):** 44 files (`public/videos/` — 2, `public/images/campaign/` — 6, `public/images/garments/` — 18, `public/images/runway/` — 18)
- **Root Configs, Lockfiles & Docs:** 14 files (plus `.next/` build output and `node_modules/` dependencies)
- **Total Project Files Audited (excluding `.next/` and `node_modules/`):** 89 files

---

## 2. Classification Breakdown

### A. REQUIRED WEBSITE FILES (`KEEP`)

| Path | Role & Verification | Decision |
|---|---|---|
| `src/app/layout.tsx`, `page.tsx`, `not-found.tsx`, `globals.css`, `icon.svg` | Core Next.js App Router shell, metadata, styling, and favicon | **KEEP** |
| `src/components/layout/*` (`Header`, `MobileMenu`, `CartDrawer`, `WishlistDrawer`, `SearchOverlay`, `IntroReveal`, `FooterSection`) | Active navigation, drawers, `Escape`/`Ctrl+K` handlers, session intro reveal, and footer | **KEEP** |
| `src/components/sections/*` (`ShowroomHomeClient`, `HeroSection`, `RunwayCarousel`, `OfferMarquee`, `PopularPicksRow`, `CollectionShowroomBento`, `CurvedShowroomWall`, `ProductFeatureSection`, `ReviewsSection`) | Active single-page luxury digital showroom sections | **KEEP** |
| `src/components/ui/BrandLogo.tsx` | Architectural `TM` SVG monogram + **THE MIST** wordmark | **KEEP** |
| `src/context/CartContext.tsx`, `SmoothScrollContext.tsx` | Persistent local bag/wishlist state and Lenis smooth-scroll + scroll-spy provider | **KEEP** |
| `src/lib/currency.ts`, `gsap.ts`, `motion.ts`, `homepage-fallback.ts`, `showroom-data.ts` | INR formatter, GSAP plugins, approved motion tokens, and showroom data | **KEEP** |
| `src/sanity/lib/client.ts`, `image.ts`, `queries.ts`, `src/sanity/schemaTypes/index.ts` | Sanity CMS client, GROQ queries, image URL builder, and full CMS schema types | **KEEP** |
| `src/styles/runway.css` | ATELIER NOCTUA-exact 3D CSS ring styling imported by `RunwayCarousel.tsx` | **KEEP** |
| `package.json`, `package-lock.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `next-env.d.ts` | Package manifest, deterministic lockfile, TypeScript/Next/Tailwind configs | **KEEP** |

---

### B. REQUIRED PROJECT DOCUMENTATION (`KEEP` — Organize cleanly into `docs/`)

| File | Purpose | Decision |
|---|---|---|
| `PROJECT_BLUEPRINT.md` | Architecture & technical design specification | **KEEP** (move to `docs/`) |
| `MOTION_SPEC.md` | Approved cubic-bezier, duration, scroll-trigger, and reduced-motion tokens | **KEEP** (move to `docs/`) |
| `ASSET_MANIFEST.md` | Asset specifications & CMS fallback documentation | **KEEP** (move to `docs/`) |
| `ASSET_RESEARCH.md` | Stage 1 asset dimension & reachability research notes | **KEEP** (move to `docs/`) |

*(Plus newly created root `README.md`, `.env.example`, and `.gitignore` for GitHub readiness.)*

---

### C. REQUIRED PUBLIC ASSETS (`KEEP`)

| Asset Path(s) | Exact Usage Verified in `src/` | Decision |
|---|---|---|
| `public/videos/hero-fashion-film.webm` | Transparent VP9-alpha 3-model hero film (`HeroSection.tsx`) | **KEEP** |
| `public/images/campaign/*.jpg` (6 files) | Used in `CurvedShowroomWall.tsx` (Showroom gallery) & `local-media-map.ts` | **KEEP** |
| `public/images/garments/garment-01.png` .. `garment-18.png` (18 files) | Used in `showroom-data.ts` -> Drop, Collections, Focused Detail, Search, Cart, Wishlist, Reviews | **KEEP** |
| `public/images/runway/look-01.webp` .. `look-06.webp` (6 files) | Optimized transparent silhouettes used in `RunwayCarousel.tsx` & `CollectionShowroomBento.tsx` | **KEEP** |
| `public/images/runway/look-01.png` .. `look-06.png` (6 files) | Referenced in `showroom-data.ts` (`galleryImages[0]`) for Focused Detail gallery | **KEEP** |
| `public/images/runway/sheet-a.jpg`, `sheet-b.jpg` (2 files) | 3×3 thumbnail sprite sheets referenced in `RunwayCarousel.tsx` | **KEEP** |

---

### D. UNUSED / REDUNDANT FILES (`DELETE` — Safe Cleanup Verified)

| File | Size | Reason Verified Unused | Decision |
|---|---|---|---|
| `INTRO.mp4` | 1,611,588 B | Raw uploaded video duplicate left in project root (`0` references in `src/`) | **DELETE** |
| `public/videos/hero-fashion-film.mp4` | 1,611,588 B | Superseded black-background video (`0` references in `src/`; replaced by transparent `.webm`) | **DELETE** |
| `public/images/runway/look-01.svg` .. `look-06.svg` | 4,299 B total | Early SVG placeholders with `0` references anywhere in `src/` | **DELETE** |
| `MAISON_ELAN_End_to_End_Implementation_Blueprint(1).md` | 45,349 B | Initial raw LLM prompt blueprint superseded by `docs/PROJECT_BLUEPRINT.md` (`0` references) | **DELETE** |
| `Overall_Universal_Prompt.md` | 66,361 B | Generic reference prompt file (`0` references) | **DELETE** |
| `tsconfig.tsbuildinfo` | 258,340 B | Local TypeScript incremental cache artifact; auto-regenerated on typecheck and excluded via `.gitignore` | **DELETE** |

---

### E. UNCERTAIN / PRESERVED FILES (`REVIEW` — Preserved Safely)

| File(s) | Status | Reason Preserved | Decision |
|---|---|---|---|
| `src/lib/catalog-fallback.ts` | 0 current importers | Contains structured multi-collection & editorial Sanity fallback data; preserved per safe-cleanup rules | **KEEP / REVIEW** |
| `src/components/ui/SanityMedia.tsx`, `PendingMediaFallback.tsx`, `src/lib/local-media-map.ts` | Imported by `queries.ts` / `SanityMedia.tsx` | Supplies `SanityImageAsset` type and Sanity image fallback mapping when CMS slots are connected | **KEEP / REVIEW** |
| `public/images/runway/look-01.jpg` .. `look-06.jpg` | Referenced by `src/lib/local-media-map.ts` | Mapped as JPG fallbacks inside `LOCAL_CAMPAIGN_MEDIA_MAP`; preserved to avoid broken CMS fallback mappings | **KEEP / REVIEW** |

---

### F. LOCAL-ONLY / EXCLUDED FILES (`.gitignore`)

- `node_modules/`
- `.next/`, `out/`
- `.env`, `.env.local`, `.env.*.local`
- `tsconfig.tsbuildinfo`
- `.DS_Store`, `Thumbs.db`, `.vscode/`, `.idea/`
- `npm-debug.log*`

*(Checked: Zero `.env` files with live API keys or private credentials exist in the project root.)*

---

## 3. Dependency Audit (`package.json`)

Every runtime dependency (`@sanity/image-url`, `framer-motion`, `gsap`, `lenis`, `lucide-react`, `next`, `next-sanity`, `react`, `react-dom`) and dev dependency (`@tailwindcss/postcss`, `@types/node`, `@types/react`, `@types/react-dom`, `tailwindcss`, `typescript`) was verified as actively required by `src/` or Next.js build tooling. **No dependencies removed.**
