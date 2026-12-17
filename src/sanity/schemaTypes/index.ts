export const siteSettingsSchema = {
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    { name: "brandName", title: "Brand Name", type: "string" },
    { name: "announcementText", title: "Announcement Text", type: "string" },
    { name: "announcementEnabled", title: "Show Announcement Bar", type: "boolean" },
    { name: "newsletterHeading", title: "Newsletter Heading", type: "string" },
    { name: "newsletterSubtext", title: "Newsletter Subtext", type: "string" },
    {
      name: "homepageSectionOrder",
      title: "Homepage Section Order",
      type: "array",
      of: [{ type: "string" }],
    },
  ],
};

export const productSchema = {
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
    { name: "price", title: "Price", type: "number" },
    { name: "currency", title: "Currency", type: "string", initialValue: "INR" },
    { name: "category", title: "Category", type: "string" },
    { name: "isFeatured", title: "Featured in Grid", type: "boolean" },
    { name: "isNewArrival", title: "New Arrival", type: "boolean" },
    {
      name: "images",
      title: "Images",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    },
    { name: "colors", title: "Colors", type: "array", of: [{ type: "string" }] },
    { name: "sizes", title: "Sizes", type: "array", of: [{ type: "string" }] },
    { name: "description", title: "Description", type: "text" },
    { name: "optionalModelUrl", title: "Optional 3D GLB URL", type: "url" },
  ],
};

export const collectionSchema = {
  name: "collection",
  title: "Collection",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
    { name: "season", title: "Season", type: "string" },
    { name: "story", title: "Story", type: "text" },
    { name: "coverImage", title: "Cover Image", type: "image", options: { hotspot: true } },
  ],
};

export const editorialStorySchema = {
  name: "editorialStory",
  title: "Editorial Story",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "slug", title: "Slug", type: "slug", options: { source: "title" } },
    { name: "category", title: "Category", type: "string" },
    { name: "excerpt", title: "Excerpt", type: "text" },
    { name: "coverImage", title: "Cover Image", type: "image", options: { hotspot: true } },
  ],
};

export const heroSectionSchema = {
  name: "heroSection",
  title: "Hero Section",
  type: "document",
  fields: [
    { name: "eyebrow", title: "Eyebrow", type: "string" },
    { name: "headline", title: "Headline", type: "string" },
    { name: "subheadline", title: "Subheadline", type: "text" },
    { name: "ctaLabel", title: "CTA Label", type: "string" },
    { name: "ctaHref", title: "CTA Link", type: "string" },
    { name: "desktopImage", title: "Desktop Image", type: "image", options: { hotspot: true } },
    { name: "mobileImage", title: "Mobile Image", type: "image", options: { hotspot: true } },
  ],
};

export const runwayLookSchema = {
  name: "runwayLook",
  title: "Runway Look",
  type: "document",
  fields: [
    { name: "lookNumber", title: "Look Number", type: "string" },
    { name: "title", title: "Title", type: "string" },
    { name: "collectionLabel", title: "Collection Label", type: "string" },
    { name: "image", title: "Image", type: "image", options: { hotspot: true } },
    { name: "order", title: "Order", type: "number" },
  ],
};

export const shopTheLookSchema = {
  name: "shopTheLook",
  title: "Shop the Look",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "seasonLabel", title: "Season Label", type: "string" },
    { name: "mainImage", title: "Main Image", type: "image", options: { hotspot: true } },
    {
      name: "hotspots",
      title: "Hotspots",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "xPercent", title: "X (%)", type: "number" },
            { name: "yPercent", title: "Y (%)", type: "number" },
            { name: "product", title: "Product", type: "reference", to: [{ type: "product" }] },
          ],
        },
      ],
    },
  ],
};

export const brandStorySchema = {
  name: "brandStory",
  title: "Brand Story",
  type: "document",
  fields: [
    { name: "eyebrow", title: "Eyebrow", type: "string" },
    { name: "heading", title: "Heading", type: "string" },
    {
      name: "chapters",
      title: "Chapters",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "title", title: "Chapter Title", type: "string" },
            { name: "body", title: "Chapter Body", type: "text" },
            { name: "image", title: "Image", type: "image", options: { hotspot: true } },
          ],
        },
      ],
    },
  ],
};

export const campaignVideoSchema = {
  name: "campaignVideo",
  title: "Campaign Video",
  type: "document",
  fields: [
    { name: "eyebrow", title: "Eyebrow", type: "string" },
    { name: "title", title: "Title", type: "string" },
    { name: "caption", title: "Caption", type: "text" },
    { name: "desktopVideoUrl", title: "Desktop MP4 URL", type: "url" },
    { name: "mobileVideoUrl", title: "Mobile MP4 URL", type: "url" },
    { name: "posterImage", title: "Poster Image", type: "image", options: { hotspot: true } },
  ],
};

export const lookbookSchema = {
  name: "lookbook",
  title: "Lookbook",
  type: "document",
  fields: [
    { name: "title", title: "Title", type: "string" },
    { name: "season", title: "Season", type: "string" },
    {
      name: "frames",
      title: "Frames",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "frameNumber", title: "Frame Number", type: "string" },
            { name: "caption", title: "Caption", type: "string" },
            { name: "image", title: "Image", type: "image", options: { hotspot: true } },
            { name: "linkedProduct", title: "Linked Product", type: "reference", to: [{ type: "product" }] },
          ],
        },
      ],
    },
  ],
};

export const schemaTypes = [
  siteSettingsSchema,
  productSchema,
  collectionSchema,
  editorialStorySchema,
  heroSectionSchema,
  runwayLookSchema,
  shopTheLookSchema,
  brandStorySchema,
  campaignVideoSchema,
  lookbookSchema,
];
