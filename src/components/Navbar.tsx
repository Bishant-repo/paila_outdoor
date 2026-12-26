"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { useStore } from "@/context/StoreContext";
import { CATEGORY_META } from "@/types/store";

export function Navbar() {
  const pathname = usePathname();
  const isHeroPage = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [shopMenuOpen, setShopMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const {
    cartCount,
    wishlist,
    setIsCartOpen,
    setIsSearchOpen,
    toast,
  } = useStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setShopMenuOpen(false);
  }, [pathname]);

  const useLightText = isHeroPage && !scrolled && !shopMenuOpen && !mobileOpen;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          useLightText
            ? "bg-gradient-to-b from-black/55 via-black/20 to-transparent text-[#F6F3EC]"
            : "bg-[#F6F3EC]/95 text-[#151412] backdrop-blur-md border-b border-[#151412]/10 shadow-[0_1px_18px_rgba(21,20,18,0.04)]"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Mobile menu toggle */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              id="mobile-menu-toggle"
              aria-label="Open navigation menu"
              onClick={() => setMobileOpen(true)}
              className="p-2 -ml-2 transition-opacity hover:opacity-70"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>

          {/* Left Navigation (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-8 text-[13px] font-medium uppercase tracking-[0.16em]"
          >
            <div
              className="relative"
              onMouseEnter={() => setShopMenuOpen(true)}
              onMouseLeave={() => setShopMenuOpen(false)}
            >
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 py-7 transition-colors hover:text-[#A67C3B]"
              >
                <span>Shop</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    shopMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </Link>

              <AnimatePresence>
                {shopMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 6 }}
                    transition={{ duration: 0.22 }}
                    className="absolute left-0 top-full w-[520px] border border-[#151412]/10 bg-[#FAF8F4] p-7 text-[#151412] shadow-2xl"
                  >
                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                          Collections
                        </p>
                        <ul className="space-y-2.5 text-sm normal-case tracking-normal">
                          <li>
                            <Link
                              href="/shop"
                              className="block font-medium text-[#151412] transition-colors hover:text-[#A67C3B]"
                            >
                              All Footwear
                            </Link>
                          </li>
                          {Object.values(CATEGORY_META).map((cat) => (
                            <li key={cat.slug}>
                              <Link
                                href={`/shop?category=${cat.slug}`}
                                className="block text-[#5E5950] transition-colors hover:text-[#151412]"
                              >
                                {cat.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="border-l border-[#151412]/10 pl-6">
                        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                          Curated Edits
                        </p>
                        <ul className="space-y-2.5 text-sm normal-case tracking-normal">
                          <li>
                            <Link
                              href="/shop?sort=popular"
                              className="block text-[#5E5950] transition-colors hover:text-[#151412]"
                            >
                              Best Sellers
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/products/annapurna-ridge-trekking-boot"
                              className="block text-[#5E5950] transition-colors hover:text-[#151412]"
                            >
                              Annapurna Ridge Flagship
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/journal/how-to-choose-the-right-trekking-shoes-in-nepal"
                              className="block text-[#5E5950] transition-colors hover:text-[#151412]"
                            >
                              Nepal Trekking Fit Guide
                            </Link>
                          </li>
                          <li>
                            <Link
                              href="/faq"
                              className="block text-[#5E5950] transition-colors hover:text-[#151412]"
                            >
                              Sizing &amp; Care FAQ
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/about"
              className="transition-colors hover:text-[#A67C3B]"
            >
              Our Story
            </Link>
            <Link
              href="/journal"
              className="transition-colors hover:text-[#A67C3B]"
            >
              Journal
            </Link>
            <Link
              href="/contact"
              className="transition-colors hover:text-[#A67C3B]"
            >
              Contact
            </Link>
          </nav>

          {/* Center Brand Logo (Official Preserved PAILA Mark) */}
          <Link
            href="/"
            aria-label="PAILA Home — Every Step Tells a Story"
            className="flex items-center justify-center transition-opacity hover:opacity-90"
          >
            <BrandLogo variant={useLightText ? "light" : "dark"} size="sm" />
          </Link>

          {/* Right Utility Actions */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              id="nav-search-btn"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search PAILA footwear"
              className="inline-flex items-center gap-2 p-1.5 text-[12px] uppercase tracking-[0.15em] transition-colors hover:text-[#A67C3B]"
            >
              <Search className="h-[18px] w-[18px]" />
              <span className="hidden xl:inline">Search</span>
            </button>

            <Link
              href="/wishlist"
              id="nav-wishlist-link"
              aria-label={`Wishlist (${wishlist.length} items)`}
              className="relative p-1.5 transition-colors hover:text-[#A67C3B]"
            >
              <Heart className="h-[18px] w-[18px]" />
              {wishlist.length > 0 && (
                <span className="absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#A67C3B] px-1 text-[10px] font-semibold text-[#FAF8F4]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              id="nav-cart-btn"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className="relative inline-flex items-center gap-2 p-1.5 transition-colors hover:text-[#A67C3B]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              <span className="hidden sm:inline text-[12px] uppercase tracking-[0.15em]">
                Bag
              </span>
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A67C3B] px-1.5 text-[10px] font-semibold text-[#FAF8F4]"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile Navigation"
              className="fixed inset-y-0 left-0 z-50 flex w-[84vw] max-w-sm flex-col bg-[#F6F3EC] p-6 text-[#151412] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#151412]/10 pb-5">
                <BrandLogo variant="dark" size="sm" />
                <button
                  type="button"
                  aria-label="Close mobile navigation"
                  onClick={() => setMobileOpen(false)}
                  className="p-2 text-[#151412]/70 hover:text-[#151412]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-6 flex-1 overflow-y-auto space-y-6">
                <div>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                    Footwear Collections
                  </p>
                  <ul className="space-y-3 text-lg font-serif">
                    <li>
                      <Link href="/shop" className="block hover:text-[#A67C3B]">
                        Shop All Footwear
                      </Link>
                    </li>
                    {Object.values(CATEGORY_META).map((cat) => (
                      <li key={cat.slug}>
                        <Link
                          href={`/shop?category=${cat.slug}`}
                          className="block text-[#5E5950] hover:text-[#151412]"
                        >
                          {cat.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#151412]/10 pt-6">
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                    Explore PAILA
                  </p>
                  <ul className="space-y-3 text-sm uppercase tracking-[0.14em]">
                    <li>
                      <Link href="/about" className="block hover:text-[#A67C3B]">
                        Our Story
                      </Link>
                    </li>
                    <li>
                      <Link href="/journal" className="block hover:text-[#A67C3B]">
                        Mountain Journal
                      </Link>
                    </li>
                    <li>
                      <Link href="/contact" className="block hover:text-[#A67C3B]">
                        Contact Studio
                      </Link>
                    </li>
                    <li>
                      <Link href="/faq" className="block hover:text-[#A67C3B]">
                        FAQ &amp; Sizing
                      </Link>
                    </li>
                    <li>
                      <Link href="/wishlist" className="block hover:text-[#A67C3B]">
                        Wishlist ({wishlist.length})
                      </Link>
                    </li>
                    <li>
                      <Link href="/admin" className="block text-[#5E5950] hover:text-[#A67C3B]">
                        Catalog Studio (Admin)
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="border-t border-[#151412]/10 pt-4 text-xs italic font-serif text-[#5E5950]">
                Every Step Tells a Story. — Kathmandu, Nepal
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Subtle Floating Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 right-6 z-50 max-w-sm border border-[#C9A363]/40 bg-[#151412] px-5 py-3.5 text-sm text-[#F6F3EC] shadow-2xl"
          >
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#C9A363] align-middle" />
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
