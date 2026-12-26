"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORY_META, formatNPR, type Product } from "@/types/store";

export function SearchModal() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setIsSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/products?q=${encodeURIComponent(query.trim())}`
        );
        const data = await res.json();
        if (!cancelled) setResults(data.products ?? []);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, isSearchOpen]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search PAILA Catalog"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="relative z-10 w-full max-w-2xl border border-[#151412]/10 bg-[#FAF8F4] text-[#151412] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[#151412]/10 px-6 py-4">
              <Search className="h-5 w-5 text-[#A67C3B]" />
              <input
                type="search"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search trekking boots, hiking shoes, Annapurna, Mustang..."
                aria-label="Search footwear"
                className="w-full bg-transparent text-base text-[#151412] placeholder:text-[#5E5950]/70 focus:outline-none"
              />
              <button
                type="button"
                aria-label="Close search"
                onClick={() => setIsSearchOpen(false)}
                className="p-1.5 text-[#5E5950] hover:text-[#151412]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-6">
              {loading ? (
                <p className="py-6 text-center text-sm text-[#5E5950]">
                  Searching collection...
                </p>
              ) : results.length === 0 ? (
                <div className="py-8 text-center">
                  <p className="font-serif text-xl">
                    No silhouettes matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-sm text-[#5E5950]">
                    Try searching for trekking, hiking, suede, Annapurna, or
                    Kathmandu.
                  </p>
                </div>
              ) : (
                <div>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                    {query.trim()
                      ? `${results.length} Matching Silhouettes`
                      : "Featured Collection"}
                  </p>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {results.slice(0, 6).map((item) => (
                      <Link
                        key={item.id}
                        href={`/products/${item.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="group flex items-center gap-3.5 border border-[#151412]/10 bg-[#F6F3EC] p-2.5 transition-colors hover:border-[#A67C3B]"
                      >
                        <div className="relative h-16 w-20 shrink-0 overflow-hidden bg-[#EAE3D6]">
                          <Image
                            src={item.images[0].url}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-serif text-base font-medium">
                            {item.name}
                          </p>
                          <p className="truncate text-[11px] text-[#5E5950]">
                            {item.categoryLabel}
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[#151412]">
                            {formatNPR(item.priceNpr)}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 border-t border-[#151412]/10 pt-4">
                <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#5E5950]">
                  Browse Categories
                </p>
                <div className="flex flex-wrap gap-2">
                  {Object.values(CATEGORY_META).map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/shop?category=${cat.slug}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="inline-flex items-center gap-1 border border-[#151412]/15 px-3 py-1.5 text-xs text-[#151412] transition-colors hover:border-[#151412] hover:bg-[#151412] hover:text-[#FAF8F4]"
                    >
                      {cat.name}
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
