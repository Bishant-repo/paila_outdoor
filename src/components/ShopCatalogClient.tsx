"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import {
  CATEGORY_META,
  formatNPR,
  type CategorySlug,
  type Product,
} from "@/types/store";

interface ShopCatalogClientProps {
  initialProducts: Product[];
}

export function ShopCatalogClient({ initialProducts }: ShopCatalogClientProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [category, setCategory] = useState<string>(
    searchParams.get("category") ?? "all"
  );
  const [search, setSearch] = useState<string>(searchParams.get("q") ?? "");
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string>("all");
  const [maxPrice, setMaxPrice] = useState<number>(25000);
  const [sort, setSort] = useState<
    "popular" | "price-asc" | "price-desc" | "newest"
  >(
    (searchParams.get("sort") as
      | "popular"
      | "price-asc"
      | "price-desc"
      | "newest"
      | null) ?? "popular"
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Sync URL query params when navigating from Navbar dropdowns
  useEffect(() => {
    setCategory(searchParams.get("category") ?? "all");
    const qParam = searchParams.get("q");
    if (qParam !== null) setSearch(qParam);
    const sortParam = searchParams.get("sort");
    if (
      sortParam === "popular" ||
      sortParam === "price-asc" ||
      sortParam === "price-desc" ||
      sortParam === "newest"
    ) {
      setSort(sortParam);
    }
  }, [searchParams]);

  const allSizes = useMemo(() => {
    const set = new Set<number>();
    initialProducts.forEach((p) => p.sizes.forEach((s) => set.add(s)));
    return Array.from(set).sort((a, b) => a - b);
  }, [initialProducts]);

  const allColors = useMemo(() => {
    const map = new Map<string, string>();
    initialProducts.forEach((p) =>
      p.colors.forEach((c) => {
        if (!map.has(c.name)) map.set(c.name, c.hex);
      })
    );
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [initialProducts]);

  const filtered = useMemo(() => {
    let list = [...initialProducts];
    if (category !== "all") {
      list = list.filter((p) => p.category === category);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.categoryLabel.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
      );
    }
    if (selectedSize !== null) {
      list = list.filter((p) => p.sizes.includes(selectedSize));
    }
    if (selectedColor !== "all") {
      list = list.filter((p) =>
        p.colors.some((c) => c.name === selectedColor)
      );
    }
    list = list.filter((p) => p.priceNpr <= maxPrice);

    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.priceNpr - b.priceNpr);
        break;
      case "price-desc":
        list.sort((a, b) => b.priceNpr - a.priceNpr);
        break;
      case "newest":
        list.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
      case "popular":
      default:
        list.sort((a, b) => b.popularityScore - a.popularityScore);
        break;
    }
    return list;
  }, [
    initialProducts,
    category,
    search,
    selectedSize,
    selectedColor,
    maxPrice,
    sort,
  ]);

  const activeCategoryMeta =
    category !== "all" ? CATEGORY_META[category as CategorySlug] : null;

  const hasActiveFilters =
    category !== "all" ||
    search.trim() !== "" ||
    selectedSize !== null ||
    selectedColor !== "all" ||
    maxPrice < 25000;

  const resetAll = () => {
    setCategory("all");
    setSearch("");
    setSelectedSize(null);
    setSelectedColor("all");
    setMaxPrice(25000);
    setSort("popular");
    router.replace("/shop", { scroll: false });
  };

  const handleCategoryChange = (next: string) => {
    setCategory(next);
    const params = new URLSearchParams(searchParams.toString());
    if (next === "all") params.delete("category");
    else params.set("category", next);
    router.replace(`/shop${params.toString() ? `?${params.toString()}` : ""}`, {
      scroll: false,
    });
  };

  const FilterPanel = (
    <div className="space-y-8">
      {/* Category */}
      <div>
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
          Category
        </h3>
        <div className="mt-3 flex flex-col gap-1.5 text-sm">
          <button
            type="button"
            onClick={() => handleCategoryChange("all")}
            className={`flex items-center justify-between py-1.5 text-left transition-colors ${
              category === "all"
                ? "font-semibold text-[#151412]"
                : "text-[#5E5950] hover:text-[#151412]"
            }`}
          >
            <span>All Footwear</span>
            <span className="text-xs text-[#5E5950]">
              {initialProducts.length}
            </span>
          </button>
          {Object.values(CATEGORY_META).map((cat) => {
            const count = initialProducts.filter(
              (p) => p.category === cat.slug
            ).length;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => handleCategoryChange(cat.slug)}
                className={`flex items-center justify-between py-1.5 text-left transition-colors ${
                  category === cat.slug
                    ? "font-semibold text-[#151412]"
                    : "text-[#5E5950] hover:text-[#151412]"
                }`}
              >
                <span>{cat.name}</span>
                <span className="text-xs text-[#5E5950]">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price */}
      <div className="border-t border-[#151412]/10 pt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
            Max Price
          </h3>
          <span className="text-xs font-medium text-[#151412]">
            {formatNPR(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={12000}
          max={25000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Maximum price in NPR"
          className="mt-3 w-full accent-[#A67C3B]"
        />
        <div className="mt-1 flex justify-between text-[11px] text-[#5E5950]">
          <span>NPR 12,000</span>
          <span>NPR 25,000</span>
        </div>
      </div>

      {/* EU Sizes */}
      <div className="border-t border-[#151412]/10 pt-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
          Size (EU)
        </h3>
        <div className="mt-3 grid grid-cols-5 gap-1.5">
          {allSizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() =>
                setSelectedSize((prev) => (prev === sz ? null : sz))
              }
              className={`border py-2 text-xs font-medium transition-colors ${
                selectedSize === sz
                  ? "border-[#151412] bg-[#151412] text-[#FAF8F4]"
                  : "border-[#151412]/15 bg-[#FAF8F4] text-[#151412] hover:border-[#151412]"
              }`}
            >
              {sz}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="border-t border-[#151412]/10 pt-6">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
          Colorway
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {allColors.map((c) => {
            const active = selectedColor === c.name;
            return (
              <button
                key={c.name}
                type="button"
                onClick={() =>
                  setSelectedColor((prev) => (prev === c.name ? "all" : c.name))
                }
                className={`inline-flex items-center gap-2 border px-2.5 py-1.5 text-xs transition-colors ${
                  active
                    ? "border-[#151412] bg-[#151412] text-[#FAF8F4]"
                    : "border-[#151412]/15 bg-[#FAF8F4] text-[#151412] hover:border-[#151412]"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-black/20"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={resetAll}
          className="w-full border border-[#151412]/25 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151412] transition-colors hover:bg-[#151412] hover:text-[#FAF8F4]"
        >
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pt-32">
      {/* Editorial Header */}
      <div className="border-b border-[#151412]/12 pb-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
          {activeCategoryMeta ? activeCategoryMeta.eyebrow : "PAILA Footwear"}
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal text-[#151412] sm:text-5xl lg:text-6xl">
          {activeCategoryMeta ? activeCategoryMeta.name : "All Footwear"}
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5E5950] sm:text-base">
          {activeCategoryMeta
            ? activeCategoryMeta.description
            : "Explore our Himalayan-inspired footwear collection—trekking boots, agile day hikers, technical approach shoes, and everyday suede silhouettes. Each launch design is clearly marked as a pre-production Concept Edition."}
        </p>
      </div>

      {/* Top Controls Bar */}
      <div className="mt-6 flex flex-col gap-4 border-b border-[#151412]/10 pb-6 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-[#151412]/20 bg-[#FAF8F4] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#151412] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
          </button>

          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E5950]" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search silhouettes, terrain, or colors..."
              aria-label="Filter footwear by keyword"
              className="w-full border border-[#151412]/15 bg-[#FAF8F4] py-2.5 pl-10 pr-4 text-sm text-[#151412] placeholder:text-[#5E5950]/70 focus:border-[#A67C3B] focus:outline-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 md:justify-end">
          <p className="text-xs uppercase tracking-[0.16em] text-[#5E5950]">
            {filtered.length}{" "}
            {filtered.length === 1 ? "Silhouette" : "Silhouettes"}
          </p>
          <div className="flex items-center gap-2">
            <label
              htmlFor="shop-sort-select"
              className="text-xs uppercase tracking-[0.14em] text-[#5E5950]"
            >
              Sort
            </label>
            <select
              id="shop-sort-select"
              value={sort}
              onChange={(e) =>
                setSort(
                  e.target.value as
                    | "popular"
                    | "price-asc"
                    | "price-desc"
                    | "newest"
                )
              }
              className="border border-[#151412]/15 bg-[#FAF8F4] px-3 py-2 text-xs font-medium text-[#151412] focus:border-[#A67C3B] focus:outline-none"
            >
              <option value="popular">Popularity</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Desktop Sidebar Filters */}
        <aside className="hidden lg:col-span-3 lg:block">
          <div className="sticky top-28">{FilterPanel}</div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9">
          {filtered.length === 0 ? (
            <div className="border border-[#151412]/10 bg-[#FAF8F4] p-12 text-center">
              <p className="font-serif text-3xl">No matching footwear found</p>
              <p className="mt-2 text-sm text-[#5E5950]">
                Try widening your price range, clearing a size filter, or
                browsing all collections.
              </p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-6 bg-[#151412] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] hover:bg-[#A67C3B]"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={idx < 3}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.3 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[85vw] max-w-sm flex-col bg-[#F6F3EC] p-6 shadow-2xl lg:hidden"
            >
              <div className="flex items-center justify-between border-b border-[#151412]/10 pb-4">
                <h2 className="font-serif text-2xl">Filter Footwear</h2>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setMobileFiltersOpen(false)}
                  className="p-2"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-6 flex-1 overflow-y-auto">{FilterPanel}</div>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-4 w-full bg-[#151412] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4]"
              >
                Show {filtered.length} Results
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
