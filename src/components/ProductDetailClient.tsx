"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  ChevronRight,
  Heart,
  Info,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { formatNPR, type Product } from "@/types/store";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

const SIZE_CHART = [
  { eu: 36, us: "5", uk: "3.5", cm: "22.8" },
  { eu: 37, us: "5.5", uk: "4", cm: "23.5" },
  { eu: 38, us: "6", uk: "5", cm: "24.1" },
  { eu: 39, us: "7", uk: "6", cm: "24.8" },
  { eu: 40, us: "7.5", uk: "6.5", cm: "25.4" },
  { eu: 41, us: "8.5", uk: "7.5", cm: "26.0" },
  { eu: 42, us: "9", uk: "8", cm: "26.7" },
  { eu: 43, us: "10", uk: "9", cm: "27.3" },
  { eu: 44, us: "10.5", uk: "9.5", cm: "28.0" },
  { eu: 45, us: "11.5", uk: "10.5", cm: "28.7" },
];

export function ProductDetailClient({
  product,
  related,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [activeIdx, setActiveIdx] = useState(0);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number>(
    product.sizes.includes(42) ? 42 : product.sizes[0] ?? 41
  );
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<
    "overview" | "specs" | "materials" | "shipping"
  >("overview");
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isHoverZoom, setIsHoverZoom] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const activeImage = product.images[activeIdx] ?? product.images[0];
  const selectedColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const wishlisted = isWishlisted(product.slug);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  const commitToCart = (redirectCheckout = false) => {
    addToCart(
      {
        productId: product.id,
        slug: product.slug,
        name: product.name,
        categoryLabel: product.categoryLabel,
        priceNpr: product.priceNpr,
        image: product.images[0].url,
        size: selectedSize,
        color: selectedColor.name,
        colorHex: selectedColor.hex,
        quantity,
        isConcept: product.isConcept,
      },
      { openDrawer: !redirectCheckout }
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
    if (redirectCheckout) {
      router.push("/checkout");
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-24 sm:px-6 lg:px-10 lg:pt-28">
      {/* Breadcrumbs */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-[#5E5950]"
      >
        <Link href="/" className="hover:text-[#151412]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link href="/shop" className="hover:text-[#151412]">
          Shop
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link
          href={`/shop?category=${product.category}`}
          className="hover:text-[#151412]"
        >
          {product.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#151412]">{product.name}</span>
      </nav>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
        {/* Interactive Zoom Gallery */}
        <div className="lg:col-span-7">
          <div
            onMouseEnter={() => setIsHoverZoom(true)}
            onMouseLeave={() => setIsHoverZoom(false)}
            onMouseMove={handleMouseMove}
            onClick={() => setLightboxOpen(true)}
            role="button"
            tabIndex={0}
            aria-label={`Zoom ${activeImage.label} of ${product.name}`}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setLightboxOpen(true);
            }}
            className="group relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden border border-[#151412]/10 bg-[#EAE3D6]"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage.url}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.25 }}
                transition={{ duration: 0.3 }}
                className="relative h-full w-full"
              >
                <Image
                  src={activeImage.url}
                  alt={activeImage.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 680px"
                  className="object-cover transition-transform duration-200 ease-out"
                  style={
                    isHoverZoom
                      ? {
                          transform: "scale(1.85)",
                          transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                        }
                      : undefined
                  }
                />
              </motion.div>
            </AnimatePresence>

            <div className="pointer-events-none absolute bottom-4 right-4 inline-flex items-center gap-1.5 bg-[#FAF8F4]/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#151412] backdrop-blur-xs">
              <ZoomIn className="h-3.5 w-3.5 text-[#A67C3B]" />
              Hover or Click to Zoom
            </div>

            <div className="pointer-events-none absolute left-4 top-4 bg-[#FAF8F4]/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]">
              {activeImage.label}
            </div>
          </div>

          {/* Thumbnails */}
          <div className="mt-4 grid grid-cols-4 gap-3 sm:grid-cols-5">
            {product.images.map((img, idx) => (
              <button
                key={img.url}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`group relative aspect-[4/3] overflow-hidden border bg-[#EAE3D6] transition-all ${
                  idx === activeIdx
                    ? "border-[#151412] ring-1 ring-[#151412]"
                    : "border-[#151412]/10 opacity-75 hover:opacity-100"
                }`}
              >
                <Image
                  src={img.url}
                  alt={img.alt}
                  fill
                  sizes="140px"
                  className="object-cover"
                />
                <span className="sr-only">{img.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Purchase & Specification Column */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
              {product.categoryLabel}
            </span>
            {product.isConcept && (
              <span className="border border-[#A67C3B]/45 bg-[#FAF8F4] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#805C27]">
                Concept Edition · Prototype
              </span>
            )}
          </div>

          <h1 className="mt-2 font-serif text-4xl font-normal leading-tight text-[#151412] sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-1 text-sm text-[#5E5950]">{product.subtitle}</p>

          <div className="mt-5 flex items-baseline gap-3 border-b border-[#151412]/10 pb-5">
            <p className="font-serif text-3xl text-[#151412]">
              {formatNPR(product.priceNpr)}
            </p>
            <span className="text-xs text-[#5E5950]">
              {product.isConcept
                ? "Target Launch Estimate (NPR)"
                : "Inclusive of Nepal VAT"}
            </span>
          </div>

          {product.isConcept && (
            <div className="mt-5 flex gap-3 border-l-2 border-[#A67C3B] bg-[#FAF8F4] p-4 text-xs leading-relaxed text-[#5E5950]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
              <p>
                <strong className="font-semibold text-[#151412]">
                  Pre-Production Concept Transparency:
                </strong>{" "}
                This original PAILA design is presented as a studio concept
                prototype. Adding to bag submits a reservation inquiry—no online
                payment is charged until physical inventory and final factory
                specifications are confirmed.
              </p>
            </div>
          )}

          <p className="mt-5 text-sm leading-relaxed text-[#5E5950]">
            {product.shortDescription}
          </p>

          {/* Colorway Selection */}
          <div className="mt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]">
              Colorway:{" "}
              <span className="text-[#151412]">{selectedColor.name}</span>
            </p>
            <div className="mt-2.5 flex items-center gap-3">
              {product.colors.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColorIdx(idx)}
                  aria-label={`Select colorway ${c.name}`}
                  className={`flex items-center gap-2 border px-3 py-2 text-xs transition-colors ${
                    selectedColorIdx === idx
                      ? "border-[#151412] bg-[#FAF8F4] font-medium text-[#151412]"
                      : "border-[#151412]/15 text-[#5E5950] hover:border-[#151412]"
                  }`}
                >
                  <span
                    className="h-3.5 w-3.5 rounded-full border border-black/20"
                    style={{ backgroundColor: c.hex }}
                  />
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5950]">
                Size (EU):{" "}
                <span className="text-[#151412]">EU {selectedSize}</span>
              </p>
              <button
                type="button"
                id="pdp-size-guide-btn"
                onClick={() => setSizeGuideOpen(true)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A67C3B] underline underline-offset-4 hover:text-[#151412]"
              >
                <Ruler className="h-3.5 w-3.5" />
                Size Guide
              </button>
            </div>
            <div className="mt-2.5 grid grid-cols-4 gap-2 sm:grid-cols-5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  className={`border py-2.5 text-xs font-medium transition-colors ${
                    selectedSize === size
                      ? "border-[#151412] bg-[#151412] text-[#FAF8F4]"
                      : "border-[#151412]/15 bg-[#FAF8F4] text-[#151412] hover:border-[#151412]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-7 flex flex-col gap-3">
            <div className="flex gap-3">
              <div className="inline-flex items-center border border-[#151412]/20 bg-[#FAF8F4]">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-3.5 hover:bg-[#EAE3D6]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-10 text-center text-sm font-medium">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="px-3.5 py-3.5 hover:bg-[#EAE3D6]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                id="pdp-add-to-cart"
                onClick={() => commitToCart(false)}
                className="flex flex-1 items-center justify-center gap-2 bg-[#151412] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    {product.isConcept ? "Reserve Concept" : "Add to Bag"}
                  </>
                )}
              </button>

              <button
                type="button"
                aria-label="Save to wishlist"
                onClick={() => toggleWishlist(product.slug, product.name)}
                className={`flex w-13 items-center justify-center border transition-colors ${
                  wishlisted
                    ? "border-[#A67C3B] bg-[#A67C3B]/10 text-[#A67C3B]"
                    : "border-[#151412]/20 bg-[#FAF8F4] text-[#151412] hover:border-[#151412]"
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${wishlisted ? "fill-[#A67C3B]" : ""}`}
                />
              </button>
            </div>

            <button
              type="button"
              id="pdp-buy-now"
              onClick={() => commitToCart(true)}
              className="w-full border border-[#151412] bg-transparent py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#151412] transition-colors hover:bg-[#151412] hover:text-[#FAF8F4]"
            >
              {product.isConcept ? "Reserve Now" : "Buy Now"}
            </button>
          </div>

          {/* Delivery & Craft Reassurance */}
          <div className="mt-7 grid grid-cols-1 gap-3 border-t border-[#151412]/10 pt-6 text-xs text-[#5E5950] sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
              <span>
                Free tracked delivery across Nepal on orders above NPR 15,000.
              </span>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
              <span>
                14-day unworn size exchange across Kathmandu Valley &amp; Nepal.
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Tabs Section */}
      <section className="mt-20 border-t border-[#151412]/12 pt-12">
        <div
          role="tablist"
          aria-label="Product details"
          className="flex flex-wrap gap-6 border-b border-[#151412]/10"
        >
          {(
            [
              ["overview", "Overview & Highlights"],
              ["specs", "Specifications"],
              ["materials", "Materials & Construction"],
              ["shipping", "Shipping & Returns"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={activeTab === key}
              onClick={() => setActiveTab(key)}
              className={`border-b-2 pb-4 text-xs font-semibold uppercase tracking-[0.18em] transition-colors ${
                activeTab === key
                  ? "border-[#A67C3B] text-[#151412]"
                  : "border-transparent text-[#5E5950] hover:text-[#151412]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-8 max-w-4xl">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <p className="text-base leading-relaxed text-[#262420]">
                {product.description}
              </p>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {product.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 border border-[#151412]/10 bg-[#FAF8F4] p-4 text-sm text-[#5E5950]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C3B]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === "specs" && (
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ["Target Weight", product.specs.weight],
                ["Heel-to-Toe Drop", product.specs.drop],
                ["Outsole Lug Depth", product.specs.lugDepth],
                ["Intended Terrain", product.specs.terrain],
                ["Weather Protection", product.specs.waterProtection],
                [
                  "Status",
                  product.isConcept
                    ? "Concept Edition (Pre-Production)"
                    : "Verified Inventory",
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border border-[#151412]/10 bg-[#FAF8F4] p-4"
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A67C3B]">
                    {label}
                  </dt>
                  <dd className="mt-1.5 text-sm text-[#151412]">{value}</dd>
                </div>
              ))}
            </dl>
          )}

          {activeTab === "materials" && (
            <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                ["Upper Architecture", product.specs.upperMaterial],
                ["Interior Lining", product.specs.lining],
                ["Midsole Chassis", product.specs.midsole],
                ["Outsole Compound", product.specs.outsole],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="border border-[#151412]/10 bg-[#FAF8F4] p-5"
                >
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A67C3B]">
                    {label}
                  </dt>
                  <dd className="mt-1.5 text-sm leading-relaxed text-[#151412]">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {activeTab === "shipping" && (
            <div className="space-y-4 text-sm leading-relaxed text-[#5E5950]">
              <p>
                <strong className="text-[#151412]">
                  Kathmandu Valley Delivery:
                </strong>{" "}
                1–2 business days for confirmed in-stock footwear. Express
                courier across Pokhara, Chitwan, Biratnagar, Butwal, and major
                Nepal hubs in 2–5 business days.
              </p>
              <p>
                <strong className="text-[#151412]">
                  Complimentary Shipping:
                </strong>{" "}
                Orders above NPR 15,000 ship free across Nepal; standard orders
                carry a flat NPR 250 courier fee.
              </p>
              <p>
                <strong className="text-[#151412]">
                  Exchanges &amp; Returns:
                </strong>{" "}
                Unworn footwear in original packaging may be exchanged for a
                different EU size or returned within 14 days of delivery. See
                our{" "}
                <Link
                  href="/policies/returns"
                  className="text-[#A67C3B] underline"
                >
                  Return &amp; Refund Policy
                </Link>{" "}
                for full details.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 border-t border-[#151412]/12 pt-16">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A67C3B]">
                Continue Exploring
              </p>
              <h2 className="mt-2 font-serif text-3xl text-[#151412] sm:text-4xl">
                Related Silhouettes
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-xs font-semibold uppercase tracking-[0.18em] text-[#151412] hover:text-[#A67C3B]"
            >
              View All
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 sm:p-10"
          >
            <button
              type="button"
              aria-label="Close zoom lightbox"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center border border-white/25 text-white hover:bg-white hover:text-black"
            >
              <X className="h-5 w-5" />
            </button>
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative aspect-[4/3] w-full max-w-5xl overflow-hidden bg-[#EAE3D6]"
            >
              <Image
                src={activeImage.url}
                alt={activeImage.alt}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="PAILA Footwear Size Guide"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSizeGuideOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 max-h-[88vh] w-full max-w-xl overflow-y-auto bg-[#FAF8F4] p-6 sm:p-8 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#151412]/10 pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                    Fit &amp; Sizing
                  </p>
                  <h3 className="mt-1 font-serif text-3xl">PAILA Size Guide</h3>
                </div>
                <button
                  type="button"
                  aria-label="Close size guide"
                  onClick={() => setSizeGuideOpen(false)}
                  className="p-2"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5E5950]">
                For high-altitude trekking boots worn with mid-weight merino
                socks, consider sizing up half to one EU size if you fall
                between measurements to allow natural forefoot expansion on
                steep descents.
              </p>

              <div className="mt-5 overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#151412]/15 text-[10px] uppercase tracking-[0.18em] text-[#A67C3B]">
                      <th className="py-2.5 pr-4">EU</th>
                      <th className="py-2.5 pr-4">US (Men)</th>
                      <th className="py-2.5 pr-4">UK</th>
                      <th className="py-2.5">Foot Length (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#151412]/8">
                    {SIZE_CHART.map((row) => (
                      <tr key={row.eu}>
                        <td className="py-2.5 pr-4 font-semibold">{row.eu}</td>
                        <td className="py-2.5 pr-4 text-[#5E5950]">{row.us}</td>
                        <td className="py-2.5 pr-4 text-[#5E5950]">{row.uk}</td>
                        <td className="py-2.5 text-[#5E5950]">{row.cm} cm</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
