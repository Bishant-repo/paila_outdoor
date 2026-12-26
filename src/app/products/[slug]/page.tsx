import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug, getRelatedProducts } from "@/lib/db";
import {
  buildBreadcrumbJsonLd,
  buildVerifiedProductJsonLd,
  SITE_CONFIG,
} from "@/lib/seo";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Footwear Not Found" };
  }

  return {
    title: `${product.name} — ${product.categoryLabel}`,
    description: product.shortDescription,
    alternates: { canonical: `/products/${product.slug}` },
    openGraph: {
      title: `${product.name} | PAILA Footwear Nepal`,
      description: product.shortDescription,
      url: `${SITE_CONFIG.url}/products/${product.slug}`,
      images: [
        {
          url: product.images[0].url,
          width: 1408,
          height: 1056,
          alt: product.images[0].alt,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 3);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: product.categoryLabel, path: `/shop?category=${product.category}` },
    { name: product.name, path: `/products/${product.slug}` },
  ]);
  const productJsonLd = buildVerifiedProductJsonLd(product);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {productJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
        />
      )}
      <ProductDetailClient product={product} related={related} />
    </>
  );
}
