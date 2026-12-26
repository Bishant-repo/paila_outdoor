"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types/store";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/products")
      .then((r) => r.json())
      .then((d) => setProducts(d.products ?? []))
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  const saved = products.filter((p) => wishlist.includes(p.slug));

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pt-36">
      <div className="border-b border-[#151412]/12 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
          Saved Silhouettes
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal sm:text-5xl">
          Your Wishlist
        </h1>
      </div>

      {loading ? (
        <p className="py-20 text-center text-sm text-[#5E5950]">
          Loading saved items...
        </p>
      ) : saved.length === 0 ? (
        <div className="mt-14 border border-[#151412]/10 bg-[#FAF8F4] p-14 text-center">
          <Heart className="mx-auto h-10 w-10 text-[#A67C3B]" />
          <h2 className="mt-4 font-serif text-3xl">No saved footwear yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5E5950]">
            Tap the heart icon on any PAILA silhouette to keep track of your
            favorite trekking boots, hikers, and everyday shoes.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-2 bg-[#151412] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] hover:bg-[#A67C3B]"
          >
            Browse Footwear
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
