import type {
  SanityCollection,
  SanityEditorialArticle,
  SanityProductSummary,
} from "@/sanity/lib/queries";
import { HOMEPAGE_FALLBACK_DATA } from "./homepage-fallback";

export const FALLBACK_PRODUCTS: SanityProductSummary[] = [
  ...HOMEPAGE_FALLBACK_DATA.featuredProducts.map((p, idx) => ({
    ...p,
    colors: ["Obsidian", "Soft Stone", "Deep Oxblood"],
    description:
      "Tailored in our Paris atelier from heavyweight European natural fibers with hand-finished seams and horn hardware.",
    optionalModelUrl: undefined,
    _slotFilename: `product-grid-0${idx + 1}.webp`,
  })),
  ...HOMEPAGE_FALLBACK_DATA.newArrivals.map((p) => ({
    ...p,
    colors: ["Porcelain Ivory", "Obsidian"],
    description:
      "Part of the current seasonal capsule, balancing architectural volume with effortless drape.",
  })),
  ...(HOMEPAGE_FALLBACK_DATA.spotlightProduct
    ? [HOMEPAGE_FALLBACK_DATA.spotlightProduct]
    : []),
];

export const FALLBACK_COLLECTIONS: SanityCollection[] = [
  {
    _id: "col-01",
    title: "Passage I — Winter Architecture",
    slug: "winter-architecture",
    season: "Autumn / Winter",
    story:
      "Monolithic wool overcoats, elongated tailoring, and tonal cashmere knitwear grounded in porcelain and obsidian.",
    products: FALLBACK_PRODUCTS.slice(0, 4),
  },
  {
    _id: "col-02",
    title: "Passage II — Nocturne in Silk",
    slug: "nocturne-in-silk",
    season: "Evening Capsule",
    story:
      "Fluid bias-cut charmeuse dresses and structured oxblood spencers sculpted for unhurried movement.",
    products: FALLBACK_PRODUCTS.slice(2, 6),
  },
  {
    _id: "col-03",
    title: "Passage III — The Linen & Poplin Archive",
    slug: "linen-poplin-archive",
    season: "Atelier Essentials",
    story:
      "Crisp organic shirting, pleated Barathea trousers, and vegetable-tanned leather goods made to endure.",
    products: FALLBACK_PRODUCTS.slice(4, 8),
  },
];

export const FALLBACK_EDITORIALS: SanityEditorialArticle[] =
  HOMEPAGE_FALLBACK_DATA.editorialStories.map((story) => ({
    ...story,
    publishedAt: "2026-10-14",
    body: [
      story.excerpt ??
        "Inside THE MIST studio, proportion is treated as an architectural discipline rather than seasonal decoration.",
      "Patterns are draped directly onto raw linen forms in natural north-facing daylight, allowing gravity and fabric weight to dictate every seam line.",
      "By pairing unbleached virgin wool with matte silk linings and restrained horn closures, each garment settles into the wearer's posture over years of wear.",
    ],
    relatedProducts: FALLBACK_PRODUCTS.slice(0, 4),
  }));

export function getFallbackProductSlot(slug: string, index = 0): string {
  const featuredIdx = HOMEPAGE_FALLBACK_DATA.featuredProducts.findIndex(
    (p) => p.slug === slug
  );
  if (featuredIdx >= 0) {
    return `product-grid-${String(featuredIdx + 1).padStart(2, "0")}.webp`;
  }
  const arrivalIdx = HOMEPAGE_FALLBACK_DATA.newArrivals.findIndex(
    (p) => p.slug === slug
  );
  if (arrivalIdx >= 0) {
    return `new-arrival-${String(arrivalIdx + 1).padStart(2, "0")}.webp`;
  }
  return `product-detail-${String((index % 5) + 1).padStart(2, "0")}.webp`;
}
