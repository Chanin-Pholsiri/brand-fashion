export type Product = {
  id: number;
  slug: string;
  name: string;
  type: string;
  collection: string;
  price: number;
  tag: string;
  bg: string;
  sizes: string[];
  isCustom?: boolean;
  description: string;
  details: string[];
};

export const products: Product[] = [
  {
    id: 1, slug: "linen-overshirt",
    name: "Linen Overshirt", type: "Tops", collection: "SS 2025",
    price: 2490, tag: "New", bg: "#EBE7DF", sizes: ["XS","S","M","L"],
    description: "A relaxed linen overshirt cut for layering. Washed for softness, shaped to wear open or buttoned — equally at home over a tank or a dress.",
    details: ["100% Washed Linen", "Relaxed fit", "Two chest pockets", "Machine wash cold", "Made in Thailand"],
  },
  {
    id: 2, slug: "wide-leg-trousers",
    name: "Wide Leg Trousers", type: "Trousers", collection: "SS 2025",
    price: 2190, tag: "Bestseller", bg: "#E0DDD5", sizes: ["XS","S","M","L"],
    description: "Our signature wide-leg silhouette in a crisp cotton-linen blend. High-waisted with a long, sweeping leg that photographs beautifully and wears even better.",
    details: ["58% Cotton / 42% Linen", "High-rise wide leg", "Side pockets + back pocket", "Machine wash cold", "Made in Thailand"],
  },
  {
    id: 3, slug: "essential-midi-dress",
    name: "Essential Midi Dress", type: "Dresses", collection: "SS 2025",
    price: 3290, tag: "Pre-order", bg: "#E7E3DA", sizes: ["XS","S","M"],
    description: "The dress you reach for first. Fluid midi length in a softly structured fabric that moves well and stays put. A wardrobe anchor, season after season.",
    details: ["100% Tencel™ Lyocell", "Midi length (approx. 115cm)", "V-neck, sleeveless", "Hand wash recommended", "Made in Thailand"],
  },
  {
    id: 4, slug: "relaxed-tee",
    name: "Relaxed Tee", type: "Tops", collection: "SS 2025",
    price: 1290, tag: "", bg: "#ECE9E2", sizes: ["XS","S","M","L"],
    description: "The perfect tee is deceptively simple. Ours is cut slightly oversized with a dropped shoulder and a weight that falls, not clings.",
    details: ["180gsm Supima Cotton", "Oversized fit, dropped shoulder", "Crew neck", "Machine wash cold", "Made in Thailand"],
  },
  {
    id: 5, slug: "structured-jacket",
    name: "Structured Jacket", type: "Outerwear", collection: "AW 2024",
    price: 4990, tag: "New", bg: "#D8D4CA", sizes: ["XS","S","M","L"],
    description: "A softly tailored jacket that works equally as a blazer or a light outerwear piece. Clean lines, no fuss.",
    details: ["Wool-blend canvas", "Single-button closure", "Two front pockets", "Dry clean recommended", "Made in Thailand"],
  },
  {
    id: 6, slug: "slip-midi-skirt",
    name: "Slip Midi Skirt", type: "Skirts", collection: "SS 2025",
    price: 1890, tag: "", bg: "#E2DED6", sizes: ["XS","S","M","L"],
    description: "A bias-cut slip skirt in a matte satin that drapes beautifully. Wear alone or layer — the elastic waistband makes it effortless.",
    details: ["100% Recycled Polyester Satin", "Bias cut, midi length", "Elasticated waist", "Hand wash cold", "Made in Thailand"],
  },
  {
    id: 7, slug: "cotton-wrap-top",
    name: "Cotton Wrap Top", type: "Tops", collection: "AW 2024",
    price: 1690, tag: "", bg: "#E6E2DA", sizes: ["XS","S","M","L"],
    description: "A wrap-front top with an adjustable tie — one of the most versatile shapes in the collection. Tuck it in or let it fall.",
    details: ["100% Organic Cotton", "Wrap-front with self-tie", "Short sleeve", "Machine wash cold", "Made in Thailand"],
  },
  {
    id: 8, slug: "canvas-tote",
    name: "Canvas Tote", type: "Accessories", collection: "Signature",
    price: 890, tag: "", bg: "#DEDAD2", sizes: ["One Size"],
    description: "A generously sized tote in heavyweight natural canvas. Strong, honest, and built to last for years of daily use.",
    details: ["400gsm Natural Canvas", "Interior zip pocket", "Double-stitched handles", "Spot clean", "Made in Thailand"],
  },
  {
    id: 9, slug: "linen-shorts",
    name: "Linen Shorts", type: "Trousers", collection: "SS 2025",
    price: 1590, tag: "Pre-order", bg: "#E0DCD4", sizes: ["XS","S","M","L"],
    description: "Easy, lightweight linen shorts with a relaxed high-rise cut. The kind you live in all summer.",
    details: ["100% Linen", "High-rise, mid-thigh length", "Two side pockets", "Machine wash cold", "Made in Thailand"],
  },
  {
    id: 10, slug: "silk-cami-dress",
    name: "Silk Cami Dress", type: "Dresses", collection: "Signature",
    price: 3890, tag: "New", bg: "#D4D0C8", sizes: ["XS","S","M"],
    description: "A minimal cami dress in washed silk. Adjustable straps, a slight A-line skirt, and a weight that feels like almost nothing.",
    details: ["100% Washed Mulberry Silk", "Midi length (approx. 110cm)", "Adjustable spaghetti straps", "Hand wash cold", "Made in Thailand"],
  },
  {
    id: 11, slug: "relaxed-blazer",
    name: "Relaxed Blazer", type: "Outerwear", collection: "AW 2024",
    price: 5490, tag: "", bg: "#EBE7DF", sizes: ["XS","S","M","L"],
    description: "The blazer without rules. Unstructured, un-lined, and cut to wear as effortlessly as a jacket but feel as refined as tailoring.",
    details: ["Linen-cotton twill blend", "Unstructured, unlined", "Two front welt pockets", "Dry clean recommended", "Made in Thailand"],
  },
  {
    id: 12, slug: "pleated-midi-skirt",
    name: "Pleated Midi Skirt", type: "Skirts", collection: "AW 2024",
    price: 2190, tag: "", bg: "#DDD9D0", sizes: ["XS","S","M","L"],
    description: "Fine pleats from waist to hem give this midi skirt a delicate, structured drape. A considered update to a classic silhouette.",
    details: ["Polyester-viscose blend", "Midi length (approx. 110cm)", "Pleated throughout", "Dry clean recommended", "Made in Thailand"],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
