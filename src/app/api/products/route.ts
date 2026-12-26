import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createProduct, getProducts } from "@/lib/db";
import { CATEGORY_META, type CategorySlug } from "@/types/store";

export const dynamic = "force-dynamic";

const createProductSchema = z.object({
  slug: z.string().min(2).max(120).optional(),
  name: z.string().min(2).max(120),
  subtitle: z.string().min(2).max(160),
  category: z.enum([
    "trekking-shoes",
    "hiking-shoes",
    "outdoor-footwear",
    "lifestyle-footwear",
  ]),
  priceNpr: z.number().int().positive(),
  compareAtPriceNpr: z.number().int().positive().nullable().optional(),
  shortDescription: z.string().min(10).max(400),
  description: z.string().min(10).max(2000),
  images: z
    .array(
      z.object({
        url: z.string().min(1),
        alt: z.string().min(1),
        label: z.string().min(1),
      })
    )
    .min(1),
  colors: z
    .array(
      z.object({
        name: z.string().min(1),
        hex: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
      })
    )
    .min(1),
  sizes: z.array(z.number().int().min(34).max(48)).min(1),
  specs: z.object({
    weight: z.string(),
    drop: z.string(),
    lugDepth: z.string(),
    upperMaterial: z.string(),
    lining: z.string(),
    midsole: z.string(),
    outsole: z.string(),
    terrain: z.string(),
    waterProtection: z.string(),
  }),
  highlights: z.array(z.string()).default([]),
  stockCount: z.number().int().min(0).default(0),
  isFeatured: z.boolean().default(false),
  isBestSeller: z.boolean().default(false),
  isConcept: z.boolean().default(true),
  isVerifiedCatalog: z.boolean().default(false),
  popularityScore: z.number().int().min(0).max(100).default(70),
});

export async function GET(request: NextRequest) {
  try {
    const sp = request.nextUrl.searchParams;
    const category = sp.get("category") ?? undefined;
    const search = sp.get("q") ?? undefined;
    const minPrice = sp.get("minPrice") ? Number(sp.get("minPrice")) : undefined;
    const maxPrice = sp.get("maxPrice") ? Number(sp.get("maxPrice")) : undefined;
    const size = sp.get("size") ? Number(sp.get("size")) : undefined;
    const color = sp.get("color") ?? undefined;
    const sort = (sp.get("sort") as "popular" | "price-asc" | "price-desc" | "newest" | null) ?? "popular";
    const featured = sp.get("featured") === "true" ? true : undefined;
    const bestSeller = sp.get("bestSeller") === "true" ? true : undefined;

    const products = getProducts({
      category,
      search,
      minPrice,
      maxPrice,
      size,
      color,
      sort,
      featured,
      bestSeller,
    });

    return NextResponse.json({ products, count: products.length });
  } catch (error) {
    console.error("GET /api/products error:", error);
    return NextResponse.json(
      { error: "Unable to load products." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = createProductSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid product data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const slug =
      d.slug?.trim() ||
      d.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");

    const created = createProduct({
      slug,
      name: d.name,
      subtitle: d.subtitle,
      category: d.category as CategorySlug,
      categoryLabel: CATEGORY_META[d.category as CategorySlug].name,
      priceNpr: d.priceNpr,
      compareAtPriceNpr: d.compareAtPriceNpr ?? null,
      shortDescription: d.shortDescription,
      description: d.description,
      images: d.images,
      colors: d.colors,
      sizes: d.sizes,
      specs: d.specs,
      highlights: d.highlights,
      stockCount: d.stockCount,
      isFeatured: d.isFeatured,
      isBestSeller: d.isBestSeller,
      isConcept: d.isConcept,
      isVerifiedCatalog: d.isVerifiedCatalog,
      popularityScore: d.popularityScore,
    });

    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    console.error("POST /api/products error:", error);
    return NextResponse.json(
      { error: "Could not create product. Ensure slug is unique." },
      { status: 500 }
    );
  }
}
