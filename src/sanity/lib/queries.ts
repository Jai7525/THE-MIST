import { groq } from "next-sanity";
import type { SanityImageAsset } from "@/components/ui/SanityMedia";

export interface SanitySiteSettings {
  brandName?: string;
  announcementText?: string;
  announcementEnabled?: boolean;
  newsletterHeading?: string;
  newsletterSubtext?: string;
  homepageSectionOrder?: string[];
}

export interface SanityProductSummary {
  _id: string;
  title: string;
  slug: string;
  price: number;
  currency?: string;
  category?: string;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  images?: SanityImageAsset[];
  colors?: string[];
  sizes?: string[];
  description?: string;
  optionalModelUrl?: string;
}

export interface SanityHeroSection {
  eyebrow?: string;
  headline?: string;
  subheadline?: string;
  ctaLabel?: string;
  ctaHref?: string;
  videoUrl?: string;
  desktopImage?: SanityImageAsset;
  mobileImage?: SanityImageAsset;
}

export interface SanityRunwayLook {
  _id: string;
  lookNumber?: string;
  title: string;
  collectionLabel?: string;
  image?: SanityImageAsset;
}

export interface SanityEditorialStory {
  _id: string;
  title: string;
  slug: string;
  category?: string;
  excerpt?: string;
  coverImage?: SanityImageAsset;
}

export interface SanityShopTheLook {
  title?: string;
  seasonLabel?: string;
  mainImage?: SanityImageAsset;
  hotspots?: Array<{
    _key: string;
    xPercent: number;
    yPercent: number;
    product?: SanityProductSummary;
  }>;
}

export interface SanityBrandStory {
  eyebrow?: string;
  heading?: string;
  chapters?: Array<{
    _key: string;
    title: string;
    body: string;
    image?: SanityImageAsset;
  }>;
}

export interface SanityCampaignVideo {
  eyebrow?: string;
  title?: string;
  caption?: string;
  desktopVideoUrl?: string;
  mobileVideoUrl?: string;
  posterImage?: SanityImageAsset;
}

export interface SanityLookbook {
  title?: string;
  season?: string;
  frames?: Array<{
    _key: string;
    frameNumber: string;
    caption: string;
    image?: SanityImageAsset;
    linkedProduct?: SanityProductSummary;
  }>;
}

export interface SanityCollection {
  _id: string;
  title: string;
  slug: string;
  season?: string;
  story?: string;
  coverImage?: SanityImageAsset;
  products?: SanityProductSummary[];
}

export interface SanityEditorialArticle extends SanityEditorialStory {
  body?: string[];
  publishedAt?: string;
  relatedProducts?: SanityProductSummary[];
}

export interface HomepageData {
  siteSettings: SanitySiteSettings | null;
  heroSection: SanityHeroSection | null;
  runwayLooks: SanityRunwayLook[];
  editorialStories: SanityEditorialStory[];
  shopTheLook: SanityShopTheLook | null;
  featuredProducts: SanityProductSummary[];
  spotlightProduct: SanityProductSummary | null;
  brandStory: SanityBrandStory | null;
  campaignVideo: SanityCampaignVideo | null;
  newArrivals: SanityProductSummary[];
  lookbook: SanityLookbook | null;
}

export const SITE_SETTINGS_QUERY = groq`*[_type == "siteSettings"][0]{
  brandName,
  announcementText,
  announcementEnabled,
  newsletterHeading,
  newsletterSubtext,
  homepageSectionOrder
}`;

export const FEATURED_PRODUCTS_QUERY = groq`*[_type == "product"] | order(_createdAt desc)[0...8]{
  _id,
  title,
  "slug": slug.current,
  price,
  currency,
  category,
  isFeatured,
  isNewArrival,
  images,
  colors,
  sizes,
  description,
  optionalModelUrl
}`;

export const SEARCH_PRODUCTS_QUERY = groq`*[_type == "product" && (title match $q || category match $q)][0...12]{
  _id,
  title,
  "slug": slug.current,
  price,
  currency,
  category,
  images
}`;

export const HOMEPAGE_QUERY = groq`{
  "siteSettings": *[_type == "siteSettings"][0]{
    brandName,
    announcementText,
    announcementEnabled,
    homepageSectionOrder
  },
  "heroSection": *[_type == "heroSection"][0]{
    eyebrow,
    headline,
    subheadline,
    ctaLabel,
    ctaHref,
    desktopImage,
    mobileImage
  },
  "runwayLooks": *[_type == "runwayLook"] | order(order asc)[0...6]{
    _id,
    lookNumber,
    title,
    collectionLabel,
    image
  },
  "editorialStories": *[_type == "editorialStory"] | order(_createdAt desc)[0...4]{
    _id,
    title,
    "slug": slug.current,
    category,
    excerpt,
    coverImage
  },
  "shopTheLook": *[_type == "shopTheLook"][0]{
    title,
    seasonLabel,
    mainImage,
    hotspots[]{
      _key,
      xPercent,
      yPercent,
      "product": product->{
        _id,
        title,
        "slug": slug.current,
        price,
        currency,
        category,
        sizes
      }
    }
  },
  "featuredProducts": *[_type == "product"] | order(_createdAt desc)[0...8]{
    _id,
    title,
    "slug": slug.current,
    price,
    currency,
    category,
    images,
    colors,
    sizes
  },
  "spotlightProduct": *[_type == "product"][0]{
    _id,
    title,
    "slug": slug.current,
    price,
    currency,
    category,
    images,
    colors,
    sizes,
    description,
    optionalModelUrl
  },
  "brandStory": *[_type == "brandStory"][0]{
    eyebrow,
    heading,
    chapters[]{
      _key,
      title,
      body,
      image
    }
  },
  "campaignVideo": *[_type == "campaignVideo"][0]{
    eyebrow,
    title,
    caption,
    desktopVideoUrl,
    mobileVideoUrl,
    posterImage
  },
  "newArrivals": *[_type == "product" && isNewArrival == true] | order(_createdAt desc)[0...5]{
    _id,
    title,
    "slug": slug.current,
    price,
    currency,
    category,
    images,
    sizes
  },
  "lookbook": *[_type == "lookbook"][0]{
    title,
    season,
    frames[]{
      _key,
      frameNumber,
      caption,
      image,
      "linkedProduct": linkedProduct->{
        _id,
        title,
        "slug": slug.current,
        price
      }
    }
  }
}`;

export const ALL_PRODUCTS_QUERY = groq`*[_type == "product"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  price,
  currency,
  category,
  isFeatured,
  isNewArrival,
  images,
  colors,
  sizes,
  description,
  optionalModelUrl
}`;

export const PRODUCT_BY_SLUG_QUERY = groq`*[_type == "product" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  price,
  currency,
  category,
  isFeatured,
  isNewArrival,
  images,
  colors,
  sizes,
  description,
  optionalModelUrl
}`;

export const ALL_COLLECTIONS_QUERY = groq`*[_type == "collection"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  season,
  story,
  coverImage
}`;

export const COLLECTION_BY_SLUG_QUERY = groq`*[_type == "collection" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  season,
  story,
  coverImage,
  "products": *[_type == "product"][0...6]{
    _id,
    title,
    "slug": slug.current,
    price,
    currency,
    category,
    images,
    sizes
  }
}`;

export const ALL_EDITORIALS_QUERY = groq`*[_type == "editorialStory"] | order(_createdAt desc){
  _id,
  title,
  "slug": slug.current,
  category,
  excerpt,
  coverImage
}`;

export const EDITORIAL_BY_SLUG_QUERY = groq`*[_type == "editorialStory" && slug.current == $slug][0]{
  _id,
  title,
  "slug": slug.current,
  category,
  excerpt,
  coverImage,
  "relatedProducts": *[_type == "product"][0...4]{
    _id,
    title,
    "slug": slug.current,
    price,
    category,
    images
  }
}`;

export const LOOKBOOK_QUERY = groq`*[_type == "lookbook"][0]{
  title,
  season,
  frames[]{
    _key,
    frameNumber,
    caption,
    image,
    "linkedProduct": linkedProduct->{
      _id,
      title,
      "slug": slug.current,
      price,
      category,
      sizes
    }
  }
}`;
