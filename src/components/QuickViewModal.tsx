"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Heart, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNPR } from "@/types/store";

export function QuickViewModal() {
  const {
    quickViewProduct: product,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setActiveImage(0);
      setSelectedColorIdx(0);
      setSelectedSize(product.sizes.includes(42) ? 42 : product.sizes[0] ?? 41);
      setAddedFeedback(false);
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuickViewProduct(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setQuickViewProduct]);

  const handleAdd = () => {
    if (!product || !selectedSize) return;
    const color = product.colors[selectedColorIdx] ?? product.colors[0];
    addToCart({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      categoryLabel: product.categoryLabel,
      priceNpr: product.priceNpr,
      image: product.images[0]?.url ?? "",
      size: selectedSize,
      color: color.name,
      colorHex: color.hex,
      quantity: 1,
      isConcept: product.isConcept,
    });
    setAddedFeedback(true);
    setTimeout(() => {
      setQuickViewProduct(null);
    }, 450);
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`Quick view ${product.name}`}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 grid max-h-[90vh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#FAF8F4] text-[#151412] shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              aria-label="Close quick view"
              onClick={() => setQuickViewProduct(null)}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center bg-[#FAF8F4]/90 text-[#151412] transition-colors hover:bg-[#151412] hover:text-[#FAF8F4]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Gallery Column */}
            <div className="bg-[#EAE3D6] p-5 md:col-span-7 md:p-7 flex flex-col justify-between">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={product.images[activeImage]?.url ?? product.images[0].url}
                  alt={product.images[activeImage]?.alt ?? product.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 520px"
                  className="object-cover"
                />
              </div>

              {product.images.length > 1 && (
                <div className="mt-4 flex gap-2.5 overflow-x-auto pb-1">
                  {product.images.map((img, idx) => (
                    <button
                      key={img.url}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      className={`relative h-16 w-20 shrink-0 overflow-hidden border transition-all ${
                        activeImage === idx
                          ? "border-[#151412] ring-1 ring-[#151412]"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img.url}
                        alt={img.label}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Details Column */}
            <div className="flex flex-col justify-between p-6 md:col-span-5 md:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                    {product.categoryLabel}
                  </span>
                  {product.isConcept && (
                    <span className="border border-[#A67C3B]/40 bg-[#F6F3EC] px-2 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[#805C27]">
                      Concept Edition
                    </span>
                  )}
                </div>

                <h3 className="mt-2 font-serif text-3xl leading-tight">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs text-[#5E5950]">{product.subtitle}</p>
                <p className="mt-4 text-lg font-medium tracking-wide">
                  {formatNPR(product.priceNpr)}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-[#5E5950]">
                  {product.shortDescription}
                </p>

                {/* Colors */}
                <div className="mt-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5E5950]">
                    Colorway:{" "}
                    <span className="text-[#151412]">
                      {product.colors[selectedColorIdx]?.name}
                    </span>
                  </p>
                  <div className="mt-2 flex items-center gap-2.5">
                    {product.colors.map((c, idx) => (
                      <button
                        key={c.name}
                        type="button"
                        aria-label={`Select color ${c.name}`}
                        onClick={() => setSelectedColorIdx(idx)}
                        className={`h-7 w-7 rounded-full border-2 transition-transform ${
                          selectedColorIdx === idx
                            ? "scale-110 border-[#151412] ring-2 ring-[#A67C3B]/40"
                            : "border-white/80 hover:scale-105"
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                </div>

                {/* Sizes */}
                <div className="mt-5">
                  <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#5E5950]">
                    Select Size (EU)
                  </p>
                  <div className="mt-2 grid grid-cols-4 gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`border py-2 text-xs font-medium transition-colors ${
                          selectedSize === size
                            ? "border-[#151412] bg-[#151412] text-[#FAF8F4]"
                            : "border-[#151412]/15 bg-[#F6F3EC] text-[#151412] hover:border-[#151412]"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-7 space-y-2.5">
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex flex-1 items-center justify-center gap-2 bg-[#151412] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4 w-4" />
                        Added
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-3.5 w-3.5" />
                        {product.isConcept ? "Reserve Concept" : "Add to Bag"}
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    aria-label="Toggle wishlist"
                    onClick={() => toggleWishlist(product.slug, product.name)}
                    className={`flex h-12 w-12 items-center justify-center border transition-colors ${
                      isWishlisted(product.slug)
                        ? "border-[#A67C3B] bg-[#A67C3B]/10 text-[#A67C3B]"
                        : "border-[#151412]/15 text-[#151412] hover:border-[#151412]"
                    }`}
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        isWishlisted(product.slug) ? "fill-[#A67C3B]" : ""
                      }`}
                    />
                  </button>
                </div>

                <Link
                  href={`/products/${product.slug}`}
                  onClick={() => setQuickViewProduct(null)}
                  className="flex items-center justify-center gap-1.5 py-2 text-xs font-medium uppercase tracking-[0.16em] text-[#5E5950] transition-colors hover:text-[#151412]"
                >
                  View Full Specifications
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
