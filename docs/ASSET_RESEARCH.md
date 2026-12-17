# MAISON ÉLAN — Asset URL Research & Media Specification (`ASSET_RESEARCH.md`)

**Version:** 1.0  
**Policy:** Never invent URLs or mark unverified assets as verified. Source-page URLs are strictly separated from direct media/model URLs.

---

## 1. Authorized Source Research

### 1.1 Campaign Media & Editorial Video — Higgsfield AI
- **Source-Page URL:** `https://higgsfield.ai` (`OBSERVED` via web search)
- **Capabilities:** AI Fashion Campaign & Editorial Generator, Soul 2.0 (`Soul ID` / `Soul HEX`) for consistent model identity and color grading across lookbooks, and Hyper Motion Product Ads for 16:9 / 9:16 campaign films.
- **Direct Media URLs:** `PENDING` — Higgsfield generates bespoke assets per prompt/garment upload; generated `.webp` and `.mp4` files must be exported and uploaded to Sanity CMS (`cdn.sanity.io`).

### 1.2 Art Direction & Editorial Reference — Behance
- **Source-Page URL:** `https://www.behance.net` (`OBSERVED` via web search)
- **Reference Direction:** Luxury fashion editorial websites using high-contrast serif typography (Cormorant Garamond / Didot), 80–90% viewport-bleed imagery, asymmetric magazine-style grids, and restrained porcelain/obsidian/champagne palettes.
- **Direct Media URLs:** `NOT APPLICABLE` (inspiration/reference only; third-party Behance portfolio images are copyrighted and must not be hotlinked or reused).

### 1.3 UI Component Patterns — 21st.dev
- **Source-Page URL:** `https://21st.dev` (`OBSERVED` via web search)
- **Relevant Patterns:**
  - *Hero Carousel* (full-bleed editorial filmstrip)
  - *Product Rail Gallery* (physics-based dragging, front-to-back hover)
  - *Runway Fashion Lookbook Carousel*
  - *Ecommerce Components* (sliding cart drawer, size guide overlay, product cards)
- **Usage:** Code/pattern reference only; adapt to MAISON ÉLAN tokens (`#F4F0E9`, `#171715`, `#4A1725`, `#B7A07A`, `#CFC9BF`) and `MOTION_SPEC.md`.

### 1.4 3D Models (GLB / glTF 2.0) — KhronosGroup glTF-Sample-Assets
- **Source-Page URL:** `https://github.com/KhronosGroup/glTF-Sample-Assets` (`OBSERVED` via web search)
- **Candidate Direct Model URLs (Luxury / Material-Variant / Fabric Sheen):**
  1. `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb` — `PENDING VERIFICATION` (demonstrates `KHR_materials_variants` for colorway switching).
  2. `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/SheenChair/glTF-Binary/SheenChair.glb` — `PENDING VERIFICATION` (demonstrates `KHR_materials_sheen` for velvet/cloth microfibers).
  3. `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/GlamVelvetSofa/glTF-Binary/GlamVelvetSofa.glb` — `PENDING VERIFICATION` (demonstrates `KHR_materials_sheen` + `KHR_materials_specular`).
- **License:** KhronosGroup sample assets are open-source/permissive for testing and demonstration (attribution per model author—Shopify / Wayfair—documented in `ASSET_MANIFEST.md`).

---

## 2. Recommended Responsive Dimensions, Aspect Ratios & Optimization Targets (`PROPOSED`)

| Slot Category | Desktop (`>=1280px`) | Tablet (`768px–1279px`) | Mobile (`<768px`) | Aspect Ratio | Crop / Fit | Format & Target Size |
|---|---|---|---|---|---|---|
| **Hero Campaign** (`hero-main-campaign`) | `1920 × 1080` (or `2560 × 1097`) | `1280 × 720` | Use `hero-mobile-campaign` (`900 × 1125`) | `16:9` / `21:9` (Desktop), `4:5` (Mobile) | `object-cover`, focal `center 25%` | AVIF / WebP, `<= 280 KB` |
| **Runway Looks** (`runway-look-01..06`) | `1200 × 1600` | `900 × 1200` | `720 × 960` | `3:4` | `object-cover`, focal `center 20%` | WebP/AVIF, `<= 180 KB` |
| **Editorial Stories** (`editorial-story-01..04`) | `1200 × 1500` | `960 × 1200` | `720 × 900` | `4:5` | `object-cover`, Sanity hotspot | WebP/AVIF, `<= 180 KB` |
| **Shop the Look** (`shop-the-look-main`) | `1400 × 1750` | `1080 × 1350` | `800 × 1000` | `4:5` / `3:4` | `object-cover`, fixed hotspot coords | WebP/AVIF, `<= 220 KB` |
| **Product Grid / Detail / Arrivals** | `1080 × 1440` | `900 × 1200` | `720 × 960` | `3:4` | `object-cover`, `center center` | WebP/AVIF, `<= 150 KB` |
| **Brand Story** (`brand-story-01..03`) | `1600 × 900` or `1200 × 1500` | `1200 × 675` or `960 × 1200` | `800 × 1000` | `16:9` or `4:5` | `object-cover`, Sanity hotspot | WebP/AVIF, `<= 200 KB` |
| **Lookbook Frames** (`lookbook-frame-01..06`) | `1200 × 1600` | `900 × 1200` | `720 × 960` | `3:4` | `object-cover`, `center 20%` | WebP/AVIF, `<= 180 KB` |
| **Campaign Film (Desktop)** | `1920 × 1080` | `1280 × 720` | Use `campaign-mobile-film` (`1080 × 1920`) | `16:9` (Desktop), `9:16` (Mobile) | `object-cover`, muted, poster required | MP4 (H.264), `<= 8 MB` (Desktop), `<= 5 MB` (Mobile) |
