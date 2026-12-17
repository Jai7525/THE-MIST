# MAISON ÉLAN — Project Implementation Blueprint (`PROJECT_BLUEPRINT.md`)

**Version:** 1.0  
**Status:** `PROPOSED` (Awaiting user approval before Stage 2 coding)  
**Source Documents:** `MAISON_ELAN_End_to_End_Implementation_Blueprint(1).md`, `Overall_Universal_Prompt.md`, `MOTION_SPEC.md`, `ASSET_RESEARCH.md`, `ASSET_MANIFEST.md`

---

## 1. Section Applicability Matrix (Universal Prompt Part 0)

| Section | Class | Evidence / Trigger | Depth |
|---|---|---|---|
| A. Project Definition & Scope | `REQUIRED` | Luxury fashion editorial & demo e-commerce | Standard |
| B. Reference Analysis & Research | `REQUIRED` | Behance, Higgsfield, 21st.dev, KhronosGroup | Standard |
| C. Technology Stack & Architecture | `REQUIRED` | Next.js App Router, TS, Tailwind, Sanity, GSAP, Framer Motion | Standard |
| D. Design System & Global Tokens | `REQUIRED` | Porcelain/Obsidian/Oxblood/Champagne/Stone + Cormorant Garamond/Manrope | Standard |
| E. Asset Specification | `REQUIRED` | 40 image slots, 2 video slots, 3D GLB candidates (`ASSET_RESEARCH.md`, `ASSET_MANIFEST.md`) | Detailed |
| F. Page, Route & Section Structure | `REQUIRED` | 12 routes, 12 homepage sections | Standard |
| J. Animation & Motion Specification | `REQUIRED` | `MOTION_SPEC.md` (GSAP + Framer Motion tokens) | Detailed |
| L–M. Functional Logic & Sanity CMS | `REQUIRED` | Sanity schemas, GROQ, demo cart, wishlist, newsletter | Standard |
| O. Authentication & Security | `OPTIONAL` | No user login required; server-only env vars for Sanity | Brief |
| R–S. Performance & Accessibility | `REQUIRED` | `prefers-reduced-motion`, WCAG 2.1 AA, image optimization | Standard |
| X. AI Feature Specification | `NOT APPLICABLE` | No runtime AI features in the storefront | — |

---

## 2. Confirmed vs. Proposed Decisions

| Area | Decision | Label | Rationale |
|---|---|---|---|
| **Brand & Positioning** | MAISON ÉLAN — luxury, editorial, understated | `CONFIRMED` | Stated in master implementation blueprint |
| **Stack** | Next.js App Router, React, TypeScript (strict), Tailwind CSS, Sanity CMS, GSAP + ScrollTrigger, Framer Motion, Vercel | `CONFIRMED` | Stated in master implementation blueprint |
| **Color Palette** | `#F4F0E9` (Porcelain), `#171715` (Obsidian), `#4A1725` (Oxblood), `#B7A07A` (Champagne), `#CFC9BF` (Stone) | `CONFIRMED` | Stated in master implementation blueprint |
| **Typography** | `Cormorant Garamond` (display/editorial) + `Manrope` (UI/body) | `CONFIRMED` | Stated in master implementation blueprint |
| **Motion Tokens** | Exact `ms` durations, `cubic-bezier` curves, scroll trigger ranges, and reduced-motion rules in `MOTION_SPEC.md` | `PROPOSED` | Derived from luxury editorial pacing & compositor-only performance rules |
| **Responsive Asset Dimensions** | Exact desktop/tablet/mobile pixel dimensions, aspect ratios, and WebP/AVIF/MP4 targets in `ASSET_RESEARCH.md` | `PROPOSED` | Aligned with Next.js Image + Sanity CDN best practices |
| **3D Showcase** | Optional KhronosGroup GLB models (`MaterialsVariantsShoe.glb`, etc.) in `ProductFeatureSection` | `PROPOSED` | Pending URL verification & user approval |
| **Checkout** | Demo shopping bag / cart drawer only (no real payment processing) | `CONFIRMED` | Stated in master implementation blueprint |

---

## 3. Unresolved Requirements, Asset Dependencies & Implementation Assumptions

1. **Asset Dependencies (`PENDING`):** All 40 editorial/product image slots and 2 campaign video slots await generation/export (e.g., via Higgsfield AI) and upload to Sanity CMS. During Stage 2, components will use tracked aspect-ratio fallback surfaces (`#CFC9BF` / `#171715`) per `ASSET_MANIFEST.md` Section 4.
2. **3D Model Scope (`OPTIONAL`):** `MaterialsVariantsShoe.glb` is retained as an optional footwear/variant demo; `SheenChair.glb` and `GlamVelvetSofa.glb` are marked non-core atelier props. The 3D viewer will only activate when a verified `.glb` asset is configured.
3. **Sanity CMS Credentials (`ASSUMPTION`):** Stage 2 will scaffold Sanity schemas, GROQ queries, and client configuration using environment variable placeholders (`NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `SANITY_API_READ_TOKEN`), with graceful empty-state handling when CMS data is not yet populated.
4. **Checkout & Payments (`CONFIRMED`):** Shopping bag, quantity updates, and subtotal calculations are client-side demo state only; no real payment gateway is integrated.

---

## 4. Next Gate
**Do not start coding yet.** Awaiting explicit user approval to begin **Stage 2: Implementation**.
