# MAISON ÉLAN — Asset Manifest (`ASSET_MANIFEST.md`)

**Version:** 1.0  
**Purpose:** Single source of truth mapping every media slot to its Sanity CMS document, schema field, frontend component, responsive dimensions, and verification status.

---

## 1. Image Asset Manifest (40 Slots)

| # | Filename | Sanity Document | Schema Field | Frontend Component | Ratio | Status |
|---|---|---|---|---|---|---|
| 01 | `hero-main-campaign.webp` | `heroSection` | `desktopImage` | `HeroSection` | `16:9` / `21:9` | `PENDING` (Higgsfield -> Sanity) |
| 02 | `hero-mobile-campaign.webp` | `heroSection` | `mobileImage` | `HeroSection` | `4:5` | `PENDING` (Higgsfield -> Sanity) |
| 03–08 | `runway-look-01..06.webp` | `runwayLook` | `image` | `RunwayCarousel` | `3:4` | `PENDING` (Higgsfield -> Sanity) |
| 09–12 | `editorial-story-01..04.webp` | `editorialStory` | `coverImage` | `EditorialFeature` | `4:5` | `PENDING` (Higgsfield -> Sanity) |
| 13 | `shop-the-look-main.webp` | `shopTheLook` | `mainImage` | `ShopTheLook` | `4:5` | `PENDING` (Higgsfield -> Sanity) |
| 14–21 | `product-grid-01..08.webp` | `product` | `images[0]` | `ProductGridFeature` | `3:4` | `PENDING` (Higgsfield -> Sanity) |
| 22–26 | `product-detail-01..05.webp` | `product` | `images[]` | `ProductFeatureSection` / `/products/[slug]` | `3:4` | `PENDING` (Higgsfield -> Sanity) |
| 27–29 | `brand-story-01..03.webp` | `brandStory` | `media[].image` | `BrandStorySection` | `16:9` / `4:5` | `PENDING` (Higgsfield -> Sanity) |
| 30–34 | `new-arrival-01..05.webp` | `product` | `images[0]` | `NewArrivalsRail` | `3:4` | `PENDING` (Higgsfield -> Sanity) |
| 35–40 | `lookbook-frame-01..06.webp` | `lookbook` | `looks[].image` | `LookbookSection` | `3:4` | `PENDING` (Higgsfield -> Sanity) |

---

## 2. Video Asset Manifest (2 Slots)

| ID | Filename | Sanity Document | Schema Field | Frontend Component | Ratio | Status |
|---|---|---|---|---|---|---|
| VID-01 | `campaign-main-film.mp4` | `campaignVideo` | `desktopVideo` | `CampaignFilmSection` | `16:9` | `PENDING` (Higgsfield -> Sanity) |
| VID-02 | `campaign-mobile-film.mp4` | `campaignVideo` | `mobileVideo` | `CampaignFilmSection` | `9:16` | `PENDING` (Higgsfield -> Sanity) |

---

## 3. 3D Asset Manifest (Optional Interactive Product Feature)

| ID | Filename | Source | Direct URL | Frontend Component | Fit & Status |
|---|---|---|---|---|---|
| MOD-01 | `MaterialsVariantsShoe.glb` | KhronosGroup / Shopify | `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/MaterialsVariantsShoe/glTF-Binary/MaterialsVariantsShoe.glb` | `ProductFeatureSection` | `OPTIONAL` (Fits footwear/variant demo; `PENDING VERIFICATION`) |
| MOD-02 | `SheenChair.glb` | KhronosGroup / Wayfair | `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/SheenChair/glTF-Binary/SheenChair.glb` | `EditorialFeature` (optional) | `OPTIONAL (NON-CORE)` — Furniture/atelier prop only; not a fashion product |
| MOD-03 | `GlamVelvetSofa.glb` | KhronosGroup / Wayfair | `https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/GlamVelvetSofa/glTF-Binary/GlamVelvetSofa.glb` | `BrandStorySection` (optional) | `OPTIONAL (NON-CORE)` — Furniture/atelier prop only; not a fashion product |

---

## 4. Pending Asset Fallback Policy (During Implementation)
- **Images (40 slots):** While `PENDING` Higgsfield generation and Sanity CMS upload, components will render a clean, branded placeholder surface (`#CFC9BF` Stone / `#171715` Obsidian) matching the exact target aspect ratio, with a dev-only `[PENDING: <filename>]` indicator. No watermarked stock images or fake final assets will be used.
- **Videos (2 slots):** `CampaignFilmSection` will render a branded poster frame / fallback state with disabled playback controls until `campaign-main-film.mp4` / `campaign-mobile-film.mp4` are uploaded to Sanity.
- **3D Models:** `ProductFeatureSection` will default to its 2D high-resolution gallery (`product-detail-01..05.webp`) and only mount the 3D viewer if a verified `.glb` URL is explicitly enabled in Sanity.
