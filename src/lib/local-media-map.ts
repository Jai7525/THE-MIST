/**
 * Maps MAISON ÉLAN media slot filenames to generated local editorial & studio
 * fashion assets in /public/images/ when Sanity CMS is not yet populated.
 */
export const LOCAL_CAMPAIGN_MEDIA_MAP: Record<string, string> = {
  // Hero
  "hero-main-campaign.webp": "/images/campaign/hero-main.jpg",
  "hero-mobile-campaign.webp": "/images/campaign/editorial-01.jpg",

  // Editorial Journal (4:5 / 3:4)
  "editorial-story-01.webp": "/images/campaign/editorial-01.jpg",
  "editorial-story-02.webp": "/images/campaign/editorial-02.jpg",
  "editorial-story-03.webp": "/images/campaign/editorial-03.jpg",
  "editorial-story-04.webp": "/images/campaign/editorial-04.jpg",

  // Shop the Look
  "shop-the-look-main.webp": "/images/campaign/editorial-02.jpg",

  // Product Grid (8 slots) -> cohesive studio fashion photography
  "product-grid-01.webp": "/images/runway/look-01.jpg",
  "product-grid-02.webp": "/images/runway/look-04.jpg",
  "product-grid-03.webp": "/images/runway/look-02.jpg",
  "product-grid-04.webp": "/images/runway/look-05.jpg",
  "product-grid-05.webp": "/images/runway/look-03.jpg",
  "product-grid-06.webp": "/images/campaign/editorial-04.jpg",
  "product-grid-07.webp": "/images/runway/look-06.jpg",
  "product-grid-08.webp": "/images/campaign/editorial-03.jpg",

  // Product Detail Gallery (5 views)
  "product-detail-01.webp": "/images/runway/look-05.jpg",
  "product-detail-02.webp": "/images/runway/look-06.jpg",
  "product-detail-03.webp": "/images/campaign/editorial-04.jpg",
  "product-detail-04.webp": "/images/campaign/editorial-02.jpg",
  "product-detail-05.webp": "/images/campaign/brand-story-01.jpg",

  // Brand Story / Atelier
  "brand-story-01.webp": "/images/campaign/brand-story-01.jpg",
  "brand-story-02.webp": "/images/campaign/editorial-04.jpg",
  "brand-story-03.webp": "/images/campaign/editorial-03.jpg",

  // New Arrivals Rail
  "new-arrival-01.webp": "/images/runway/look-02.jpg",
  "new-arrival-02.webp": "/images/runway/look-03.jpg",
  "new-arrival-03.webp": "/images/runway/look-04.jpg",
  "new-arrival-04.webp": "/images/campaign/editorial-02.jpg",
  "new-arrival-05.webp": "/images/runway/look-06.jpg",

  // Lookbook Route
  "lookbook-frame-01.webp": "/images/runway/look-01.jpg",
  "lookbook-frame-02.webp": "/images/runway/look-02.jpg",
  "lookbook-frame-03.webp": "/images/runway/look-03.jpg",
  "lookbook-frame-04.webp": "/images/runway/look-04.jpg",
  "lookbook-frame-05.webp": "/images/runway/look-05.jpg",
  "lookbook-frame-06.webp": "/images/runway/look-06.jpg",
};
