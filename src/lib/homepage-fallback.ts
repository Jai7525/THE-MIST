import type { HomepageData } from "@/sanity/lib/queries";

/**
 * Fallback structural metadata used ONLY when Sanity CMS is not yet connected
 * or empty. All media slots remain null so PendingMediaFallback renders
 * per ASSET_MANIFEST.md Section 4.
 */
export const HOMEPAGE_FALLBACK_DATA: HomepageData = {
  siteSettings: {
    brandName: "THE MIST",
    announcementEnabled: false,
  },
  heroSection: {
    eyebrow: "Seasonal Edit · Paris Studio",
    headline: "The New Silhouette",
    subheadline:
      "Three signature studies in structured wool tailoring, heavyweight jersey, and refined drape.",
    ctaLabel: "Explore the Collection",
    ctaHref: "/collections",
  },
  runwayLooks: [
    { _id: "look-01", lookNumber: "Look 01", title: "NOCTURNE OVERSIZED TEE", collectionLabel: "Heavyweight Jersey" },
    { _id: "look-02", lookNumber: "Look 02", title: "ESSENTIAL BEIGE TEE", collectionLabel: "Organic Cotton" },
    { _id: "look-03", lookNumber: "Look 03", title: "AFTER HOURS HOODIE", collectionLabel: "Loopback Fleece" },
    { _id: "look-04", lookNumber: "Look 04", title: "PURE FORM SHIRT", collectionLabel: "Crisp Poplin" },
    { _id: "look-05", lookNumber: "Look 05", title: "STRUCTURE JACKET", collectionLabel: "Wool Blend" },
    { _id: "look-06", lookNumber: "Look 06", title: "MONOCHROME SET", collectionLabel: "Tailored Streetwear" },
  ],
  editorialStories: [
    {
      _id: "ed-01",
      title: "The Grammar of Restraint",
      slug: "grammar-of-restraint",
      category: "Atelier Notes",
      excerpt: "Inside the drafting room where forty hours of hand-basting shape a single lapel.",
    },
    {
      _id: "ed-02",
      title: "Nocturne in Porcelain & Stone",
      slug: "nocturne-in-porcelain-and-stone",
      category: "Campaign Essay",
      excerpt: "Studying light, shadow, and raw textile grain against brutalist limestone.",
    },
    {
      _id: "ed-03",
      title: "Silk, Tension, and Drape",
      slug: "silk-tension-and-drape",
      category: "Material Study",
      excerpt: "Why bias-cut construction rewards slow movement over rigid structure.",
    },
    {
      _id: "ed-04",
      title: "Archive Silhouettes Revisited",
      slug: "archive-silhouettes-revisited",
      category: "Heritage",
      excerpt: "Reinterpreting early house proportions for contemporary silhouettes.",
    },
  ],
  shopTheLook: {
    title: "Silhouette Study No. 04",
    seasonLabel: "Shop the Look",
    hotspots: [
      {
        _key: "hs-1",
        xPercent: 48,
        yPercent: 32,
        product: {
          _id: "prod-hs-1",
          title: "Valmont Tailored Coat",
          slug: "valmont-tailored-coat",
          price: 220000,
          currency: "INR",
          category: "Outerwear",
          sizes: ["XS", "S", "M", "L"],
        },
      },
      {
        _key: "hs-2",
        xPercent: 54,
        yPercent: 56,
        product: {
          _id: "prod-hs-2",
          title: "Solvay Silk Trouser",
          slug: "solvay-silk-trouser",
          price: 88000,
          currency: "INR",
          category: "Trousers",
          sizes: ["XS", "S", "M", "L"],
        },
      },
      {
        _key: "hs-3",
        xPercent: 44,
        yPercent: 78,
        product: {
          _id: "prod-hs-3",
          title: "Atelier Leather Boot",
          slug: "atelier-leather-boot",
          price: 100000,
          currency: "INR",
          category: "Footwear",
          sizes: ["37", "38", "39", "40", "41"],
        },
      },
    ],
  },
  featuredProducts: [
    { _id: "pg-01", title: "Valmont Tailored Coat", slug: "valmont-tailored-coat", price: 2450, category: "Outerwear", sizes: ["XS", "S", "M", "L"] },
    { _id: "pg-02", title: "Lumen Bias Slip Dress", slug: "lumen-bias-slip-dress", price: 1680, category: "Dresses", sizes: ["XS", "S", "M", "L"] },
    { _id: "pg-03", title: "Céleste Cashmere Knit", slug: "celeste-cashmere-knit", price: 890, category: "Knitwear", sizes: ["XS", "S", "M", "L"] },
    { _id: "pg-04", title: "Oxblood Structured Blazer", slug: "oxblood-structured-blazer", price: 1920, category: "Tailoring", sizes: ["XS", "S", "M", "L"] },
    { _id: "pg-05", title: "Solvay Silk Trouser", slug: "solvay-silk-trouser", price: 980, category: "Trousers", sizes: ["XS", "S", "M", "L"] },
    { _id: "pg-06", title: "Champagne Poplin Shirt", slug: "champagne-poplin-shirt", price: 620, category: "Shirting", sizes: ["XS", "S", "M", "L"] },
    { _id: "pg-07", title: "Monolith Wool Skirt", slug: "monolith-wool-skirt", price: 840, category: "Skirts", sizes: ["XS", "S", "M", "L"] },
    { _id: "pg-08", title: "Atelier Leather Tote", slug: "atelier-leather-tote", price: 1540, category: "Leather Goods", sizes: ["One Size"] },
  ],
  spotlightProduct: {
    _id: "prod-spot-01",
    title: "The Signature Double-Breasted Atelier Coat",
    slug: "signature-double-breasted-atelier-coat",
    price: 256000,
    currency: "INR",
    category: "Signature Tailoring",
    colors: ["Obsidian", "Deep Oxblood", "Soft Stone"],
    sizes: ["XS", "S", "M", "L"],
    description:
      "Cut from 620gsm virgin wool-cashmere with horn buttons, floating horsehair canvas, and hand-finished silk lining.",
  },
  brandStory: {
    eyebrow: "The Atelier",
    heading: "Crafted slowly, built to outlast the season",
    chapters: [
      {
        _key: "bs-01",
        title: "01 — Pattern Architecture",
        body: "Every silhouette begins draped on raw linen forms, balancing architectural shoulder lines with fluid movement.",
      },
      {
        _key: "bs-02",
        title: "02 — Noble Fibers",
        body: "Undyed Mongolian cashmere, tightly spun Barathea wool, and matte Italian silk chosen for longevity and tactile weight.",
      },
      {
        _key: "bs-03",
        title: "03 — Hand Finishing",
        body: "Invisible pick-stitching and hand-rolled hems ensure each garment settles naturally with the wearer over decades.",
      },
    ],
  },
  campaignVideo: {
    eyebrow: "Campaign Film",
    title: "Winter Passage — Paris",
    caption: "Directed in natural dawn light. Full audio and high-bitrate film streams upon Sanity asset publication.",
  },
  newArrivals: [
    { _id: "na-01", title: "Ivory Ribbed Merino Cardigan", slug: "ivory-ribbed-merino-cardigan", price: 760, category: "New Arrival", sizes: ["XS", "S", "M", "L"] },
    { _id: "na-02", title: "Draped Asymmetric Vest", slug: "draped-asymmetric-vest", price: 1150, category: "New Arrival", sizes: ["XS", "S", "M", "L"] },
    { _id: "na-03", title: "Pleated Stone Column Pant", slug: "pleated-stone-column-pant", price: 940, category: "New Arrival", sizes: ["XS", "S", "M", "L"] },
    { _id: "na-04", title: "Oxblood Satin Evening Scarf", slug: "oxblood-satin-evening-scarf", price: 420, category: "New Arrival", sizes: ["One Size"] },
    { _id: "na-05", title: "Sculpted Calfskin Mule", slug: "sculpted-calfskin-mule", price: 890, category: "New Arrival", sizes: ["37", "38", "39", "40"] },
  ],
  lookbook: {
    title: "Autumn / Winter Lookbook",
    season: "Edition 09",
    frames: [
      { _key: "lb-01", frameNumber: "01 / 06", caption: "Passage I — Tailored wool coat over silk column", linkedProduct: { _id: "pg-01", title: "Valmont Tailored Coat", slug: "valmont-tailored-coat", price: 2450 } },
      { _key: "lb-02", frameNumber: "02 / 06", caption: "Passage II — Bias-cut silk charmeuse in evening light", linkedProduct: { _id: "pg-02", title: "Lumen Bias Slip Dress", slug: "lumen-bias-slip-dress", price: 1680 } },
      { _key: "lb-03", frameNumber: "03 / 06", caption: "Passage III — Deep oxblood tailoring with wide trousers", linkedProduct: { _id: "pg-04", title: "Oxblood Structured Blazer", slug: "oxblood-structured-blazer", price: 1920 } },
      { _key: "lb-04", frameNumber: "04 / 06", caption: "Passage IV — Crisp poplin and brushed cashmere layers", linkedProduct: { _id: "pg-06", title: "Champagne Poplin Shirt", slug: "champagne-poplin-shirt", price: 620 } },
      { _key: "lb-05", frameNumber: "05 / 06", caption: "Passage V — Architectural wool skirt and calfskin boot", linkedProduct: { _id: "pg-07", title: "Monolith Wool Skirt", slug: "monolith-wool-skirt", price: 840 } },
      { _key: "lb-06", frameNumber: "06 / 06", caption: "Passage VI — Minimalist leather accessories study", linkedProduct: { _id: "pg-08", title: "Atelier Leather Tote", slug: "atelier-leather-tote", price: 1540 } },
    ],
  },
};
