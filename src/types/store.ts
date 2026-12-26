export type CategorySlug =
  | "trekking-shoes"
  | "hiking-shoes"
  | "outdoor-footwear"
  | "lifestyle-footwear";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  label: string;
}

export interface ProductSpecs {
  weight: string;
  drop: string;
  lugDepth: string;
  upperMaterial: string;
  lining: string;
  midsole: string;
  outsole: string;
  terrain: string;
  waterProtection: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategorySlug;
  categoryLabel: string;
  priceNpr: number;
  compareAtPriceNpr: number | null;
  shortDescription: string;
  description: string;
  images: ProductImage[];
  colors: ProductColor[];
  sizes: number[]; // EU sizes e.g. [38, 39, 40, 41, 42, 43, 44, 45]
  specs: ProductSpecs;
  highlights: string[];
  stockCount: number;
  isFeatured: boolean;
  isBestSeller: boolean;
  isConcept: boolean; // Clearly marks pre-production AI-designed footwear concepts
  isVerifiedCatalog: boolean; // Controls Product Schema.org emission only for confirmed inventory
  popularityScore: number;
  createdAt: string;
}

export interface CartItem {
  key: string; // `${productId}__${size}__${color}`
  productId: string;
  slug: string;
  name: string;
  categoryLabel: string;
  priceNpr: number;
  image: string;
  size: number;
  color: string;
  colorHex: string;
  quantity: number;
  isConcept: boolean;
}

export interface OrderItem {
  productId: string;
  slug: string;
  name: string;
  size: number;
  color: string;
  quantity: number;
  unitPriceNpr: number;
  isConcept: boolean;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  province: string;
  notes: string;
  paymentMethod: "cod" | "reservation" | "esewa_pending" | "khalti_pending";
  status: "pending_confirmation" | "confirmed" | "processing" | "shipped";
  items: OrderItem[];
  subtotalNpr: number;
  shippingNpr: number;
  totalNpr: number;
  createdAt: string;
}

export interface JournalPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readingTime: string;
  publishedAt: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  keywords: string[];
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface NewsletterSubscriber {
  id: string;
  email: string;
  createdAt: string;
}

export const CATEGORY_META: Record<
  CategorySlug,
  {
    slug: CategorySlug;
    name: string;
    eyebrow: string;
    description: string;
    image: string;
    imageAlt: string;
  }
> = {
  "trekking-shoes": {
    slug: "trekking-shoes",
    name: "Trekking Shoes",
    eyebrow: "High-Altitude & Multi-Day",
    description:
      "Structured ankle support, protective perimeter rands, and deep-lugged traction engineered for Himalayan stone trails and multi-day passes.",
    image: "/images/products/annapurna-ridge-trekking-boot-side.webp",
    imageAlt: "PAILA Annapurna Ridge olive nubuck trekking boot side profile",
  },
  "hiking-shoes": {
    slug: "hiking-shoes",
    name: "Hiking Shoes",
    eyebrow: "Agile Day Trails",
    description:
      "Balanced cushioning and breathable stability built for valley ridges, forest switchbacks, and fast-moving day hikes across Nepal.",
    image: "/images/products/mustang-trail-hiking-shoe-side.webp",
    imageAlt: "PAILA Mustang Trail sandstone suede and mesh hiking shoe",
  },
  "outdoor-footwear": {
    slug: "outdoor-footwear",
    name: "Outdoor Footwear",
    eyebrow: "Approach & Technical Terrain",
    description:
      "Precision toe-to-lace geometry and climbing-inspired grip designed for rocky scrambles, river crossings, and variable mountain terrain.",
    image: "/images/products/khumbu-approach-outdoor-shoe-side.webp",
    imageAlt: "PAILA Khumbu Approach dark espresso suede outdoor shoe",
  },
  "lifestyle-footwear": {
    slug: "lifestyle-footwear",
    name: "Everyday / Lifestyle",
    eyebrow: "Kathmandu to Trailhead",
    description:
      "Understated suede silhouettes carrying the comfort and grounded durability of mountain footwear into daily city movement and travel.",
    image: "/images/products/kathmandu-heritage-lifestyle-shoe-side.webp",
    imageAlt: "PAILA Kathmandu Heritage ivory and taupe everyday suede shoe",
  },
};

export function formatNPR(amount: number): string {
  return `NPR ${Math.round(amount).toLocaleString("en-NP")}`;
}
