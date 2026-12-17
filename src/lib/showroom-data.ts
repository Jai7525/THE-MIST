export interface ShowroomGarment {
  id: string;
  title: string;
  slug: string;
  category: string;
  price: number;
  rating: number;
  description: string;
  fabric: string;
  primaryImage: string;
  galleryImages: string[];
  colors: string[];
  sizes: string[];
}

export const SHOWROOM_GARMENTS: ShowroomGarment[] = [
  {
    id: "sg-01",
    title: "NOCTURNE OVERSIZED TEE",
    slug: "valmont-tailored-coat",
    category: "Heavyweight Jersey",
    price: 17500,
    rating: 4.8,
    description:
      "Architectural dropped-shoulder tee cut from 320gsm organic combed cotton jersey with a structured ribbed neckline.",
    fabric: "Sample: 100% Organic Long-Staple Cotton (320gsm)",
    primaryImage: "/images/garments/garment-01.png",
    galleryImages: [
      "/images/runway/look-01.webp",
      "/images/garments/garment-01.png",
      "/images/garments/garment-02.png",
      "/images/garments/garment-03.png",
    ],
    colors: ["Obsidian Black", "Charcoal", "Chalk"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "sg-02",
    title: "ESSENTIAL BEIGE TEE",
    slug: "celeste-cashmere-knit",
    category: "Organic Cotton",
    price: 16500,
    rating: 4.7,
    description:
      "Minimalist oversized silhouette in warm sandstone peached jersey designed for effortless tonal layering.",
    fabric: "Sample: 100% Peached Organic Cotton (290gsm)",
    primaryImage: "/images/garments/garment-04.png",
    galleryImages: [
      "/images/runway/look-02.webp",
      "/images/garments/garment-04.png",
      "/images/garments/garment-05.png",
      "/images/garments/garment-06.png",
    ],
    colors: ["Warm Beige", "Porcelain", "Soft Stone"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "sg-03",
    title: "AFTER HOURS HOODIE",
    slug: "draped-asymmetric-vest",
    category: "Loopback Fleece",
    price: 30500,
    rating: 4.9,
    description:
      "Clean double-layered structured hood with zero drawcords and extended heavyweight rib cuffs.",
    fabric: "Sample: 510gsm Brushed French Terry Cotton",
    primaryImage: "/images/garments/garment-07.png",
    galleryImages: [
      "/images/runway/look-03.webp",
      "/images/garments/garment-07.png",
      "/images/garments/garment-08.png",
      "/images/garments/garment-09.png",
    ],
    colors: ["Charcoal Obsidian", "Deep Oxblood", "Ash"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "sg-04",
    title: "PURE FORM SHIRT",
    slug: "champagne-poplin-shirt",
    category: "Egyptian Poplin",
    price: 26500,
    rating: 4.8,
    description:
      "Crisp oversized poplin dress shirt with concealed front placket and natural mother-of-pearl buttons.",
    fabric: "Sample: High-Twist Two-Ply Cotton Poplin",
    primaryImage: "/images/garments/garment-10.png",
    galleryImages: [
      "/images/runway/look-04.webp",
      "/images/garments/garment-10.png",
      "/images/garments/garment-11.png",
      "/images/garments/garment-12.png",
    ],
    colors: ["Chalk White", "Porcelain Ivory", "Champagne"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "sg-05",
    title: "STRUCTURE JACKET",
    slug: "oxblood-structured-blazer",
    category: "Brushed Wool",
    price: 61000,
    rating: 4.9,
    description:
      "Cropped boxy designer jacket with sharp shoulder architecture, horn buttons, and floating internal canvas.",
    fabric: "Sample: 580gsm Virgin Wool-Blend Melton",
    primaryImage: "/images/garments/garment-13.png",
    galleryImages: [
      "/images/runway/look-05.webp",
      "/images/garments/garment-13.png",
      "/images/garments/garment-14.png",
      "/images/garments/garment-15.png",
    ],
    colors: ["Warm Taupe", "Deep Oxblood", "Obsidian"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
  {
    id: "sg-06",
    title: "MONOCHROME SET",
    slug: "signature-double-breasted-atelier-coat",
    category: "Tailored Streetwear",
    price: 48500,
    rating: 4.8,
    description:
      "Minimalist tonal overshirt layered over fine-gauge merino knit and wide pleated wool gabardine trousers.",
    fabric: "Sample: Compact Technical Wool & Fine Merino",
    primaryImage: "/images/garments/garment-16.png",
    galleryImages: [
      "/images/runway/look-06.webp",
      "/images/garments/garment-16.png",
      "/images/garments/garment-17.png",
      "/images/garments/garment-18.png",
    ],
    colors: ["Obsidian Black", "Noir Matte"],
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
  },
];
