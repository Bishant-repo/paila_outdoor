"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNPR, type Product } from "@/types/store";

interface ProductCardProps {
  product: Product;
  priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } =
    useStore();
  const [hovered, setHovered] = useState(false);
  const wishlisted = isWishlisted(product.slug);

  const primaryImg = product.images[0];
  const secondaryImg = product.images[1] ?? product.images[0];

  const handleQuickAdd = (size: number) => {
    const color = product.colors[0];
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      categoryLabel: product.categoryLabel,
      priceNpr: product.priceNpr,
      image: primaryImg.url,
      size,
      color: color.name,
      colorHex: color.hex,
      quantity: 1,
      isConcept: product.isConcept,
    });
  };

  return (
    <article
      className="group relative flex flex-col"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Frame */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EAE3D6]">
        <Link
          href={`/products/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View ${product.name}`}
        >
          <Image
            src={primaryImg.url}
            alt={primaryImg.alt}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className={`object-cover transition-all duration-700 ease-out ${
              hovered && secondaryImg.url !== primaryImg.url
                ? "scale-105 opacity-0"
                : "scale-100 opacity-100 group-hover:scale-105"
            }`}
          />
          {secondaryImg.url !== primaryImg.url && (
            <Image
              src={secondaryImg.url}
              alt={secondaryImg.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={`object-cover transition-all duration-700 ease-out ${
                hovered ? "scale-105 opacity-100" : "scale-100 opacity-0"
              }`}
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.isConcept && (
            <span className="bg-[#FAF8F4]/92 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#805C27] backdrop-blur-xs">
              Concept Edition
            </span>
          )}
          {product.isBestSeller && (
            <span className="bg-[#151412]/88 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.16em] text-[#F6F3EC]">
              Signature
            </span>
          )}
        </div>

        {/* Wishlist & Quick-View Action Icons */}
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            onClick={() => toggleWishlist(product.slug, product.name)}
            className={`flex h-9 w-9 items-center justify-center backdrop-blur-xs transition-colors ${
              wishlisted
                ? "bg-[#151412] text-[#C9A363]"
                : "bg-[#FAF8F4]/90 text-[#151412] hover:bg-[#151412] hover:text-[#FAF8F4]"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${wishlisted ? "fill-[#C9A363]" : ""}`}
            />
          </motion.button>

          <button
            type="button"
            aria-label={`Quick view ${product.name}`}
            onClick={() => setQuickViewProduct(product)}
            className="flex h-9 w-9 items-center justify-center bg-[#FAF8F4]/90 text-[#151412] backdrop-blur-xs transition-colors hover:bg-[#151412] hover:text-[#FAF8F4]"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Hover Quick Size Bar */}
        <div className="absolute inset-x-0 bottom-0 translate-y-full bg-[#FAF8F4]/95 px-3.5 py-3 backdrop-blur-sm transition-transform duration-300 ease-out group-hover:translate-y-0">
          <div className="mb-1.5 flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.16em] text-[#5E5950]">
            <span>Quick Add · EU</span>
            <ShoppingBag className="h-3 w-3 text-[#A67C3B]" />
          </div>
          <div className="flex flex-wrap gap-1">
            {product.sizes.slice(0, 6).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => handleQuickAdd(sz)}
                className="flex-1 min-w-8 border border-[#151412]/15 bg-[#F6F3EC] py-1 text-[11px] font-medium text-[#151412] transition-colors hover:border-[#151412] hover:bg-[#151412] hover:text-[#FAF8F4]"
              >
                {sz}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Product Copy */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A67C3B]">
              {product.categoryLabel}
            </span>
            <div className="flex items-center gap-1.5">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  title={c.name}
                  className="h-3 w-3 rounded-full border border-[#151412]/20"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          <Link
            href={`/products/${product.slug}`}
            className="mt-1.5 block font-serif text-2xl leading-snug text-[#151412] transition-colors group-hover:text-[#A67C3B]"
          >
            {product.name}
          </Link>
          <p className="mt-0.5 text-xs text-[#5E5950]">{product.subtitle}</p>
        </div>

        <div className="mt-3 flex items-baseline justify-between border-t border-[#151412]/8 pt-3">
          <p className="text-sm font-medium tracking-wide text-[#151412]">
            {formatNPR(product.priceNpr)}
          </p>
          <span className="text-[11px] text-[#5E5950]">
            EU {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
          </span>
        </div>
      </div>
    </article>
  );
}
