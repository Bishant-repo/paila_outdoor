import React, { Suspense } from "react";
import type { Metadata } from "next";
import { getProducts } from "@/lib/db";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Shop Trekking, Hiking & Outdoor Footwear",
  description:
    "Browse PAILA's complete collection of trekking boots, hiking shoes, technical outdoor shoes, and everyday silhouettes crafted for Nepal's trails and city streets.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const products = getProducts({ sort: "popular" });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-36 text-center text-sm text-[#5E5950]">
            Loading collection...
          </div>
        }
      >
        <ShopCatalogClient initialProducts={products} />
      </Suspense>
    </>
  );
}
