"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNPR } from "@/types/store";

const FREE_SHIPPING_THRESHOLD = 15000;

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - cartSubtotal
  );
  const hasConceptItems = cart.some((item) => item.isConcept);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-[#FAF8F4] text-[#151412] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#151412]/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#A67C3B]" />
                <h2 className="font-serif text-xl tracking-wide">
                  Your Bag{" "}
                  <span className="text-sm font-sans text-[#5E5950]">
                    ({cartCount})
                  </span>
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close shopping bag"
                onClick={() => setIsCartOpen(false)}
                className="p-2 text-[#151412]/70 transition-colors hover:text-[#151412]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Shipping Threshold Bar */}
            {cart.length > 0 && (
              <div className="border-b border-[#151412]/10 bg-[#F6F3EC] px-6 py-3 text-xs text-[#5E5950]">
                {remainingForFreeShipping === 0 ? (
                  <p className="font-medium text-[#1F3126]">
                    Complimentary tracked delivery across Nepal unlocked.
                  </p>
                ) : (
                  <p>
                    Add{" "}
                    <span className="font-semibold text-[#151412]">
                      {formatNPR(remainingForFreeShipping)}
                    </span>{" "}
                    more for complimentary Nepal delivery.
                  </p>
                )}
                <div className="mt-2 h-1 w-full overflow-hidden bg-[#151412]/10">
                  <div
                    className="h-full bg-[#A67C3B] transition-all duration-500"
                    style={{
                      width: `${Math.min(
                        100,
                        (cartSubtotal / FREE_SHIPPING_THRESHOLD) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#151412]/10 bg-[#F6F3EC]">
                    <ShoppingBag className="h-6 w-6 text-[#A67C3B]" />
                  </div>
                  <p className="font-serif text-2xl">Your bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-[#5E5950]">
                    Explore Himalayan-inspired trekking, hiking, outdoor, and
                    everyday silhouettes crafted for every trail.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 bg-[#151412] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
                  >
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#151412]/10">
                  {cart.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                      <Link
                        href={`/products/${item.slug}`}
                        onClick={() => setIsCartOpen(false)}
                        className="relative h-24 w-24 shrink-0 overflow-hidden bg-[#EAE3D6]"
                      >
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </Link>
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/products/${item.slug}`}
                              onClick={() => setIsCartOpen(false)}
                              className="font-serif text-lg leading-tight hover:text-[#A67C3B]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-[#5E5950]">
                              {item.color} · EU {item.size}
                            </p>
                            {item.isConcept && (
                              <span className="mt-1 inline-block border border-[#A67C3B]/35 bg-[#F6F3EC] px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.14em] text-[#805C27]">
                                Concept Prototype
                              </span>
                            )}
                          </div>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeFromCart(item.key)}
                            className="p-1 text-[#5E5950] transition-colors hover:text-[#151412]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#151412]/15 bg-[#F6F3EC]">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity - 1)
                              }
                              className="px-2.5 py-1 text-[#151412] hover:bg-[#EAE3D6]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-7 text-center text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() =>
                                updateQuantity(item.key, item.quantity + 1)
                              }
                              className="px-2.5 py-1 text-[#151412] hover:bg-[#EAE3D6]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <p className="text-sm font-medium">
                            {formatNPR(item.priceNpr * item.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#151412]/10 bg-[#F6F3EC] px-6 py-5">
                {hasConceptItems && (
                  <p className="mb-3 border-l-2 border-[#A67C3B] pl-3 text-[11px] leading-relaxed text-[#5E5950]">
                    Concept Edition items are submitted as pre-production
                    reservations; our team confirms final specs &amp; stock before
                    payment collection.
                  </p>
                )}

                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#5E5950]">Subtotal</span>
                  <span className="font-serif text-xl font-medium">
                    {formatNPR(cartSubtotal)}
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#5E5950]">
                  Delivery calculated at checkout.
                </p>

                <div className="mt-5 grid grid-cols-1 gap-2.5">
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center gap-2 bg-[#151412] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
                  >
                    Proceed to Checkout
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center border border-[#151412]/20 px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#151412] transition-colors hover:border-[#151412]"
                  >
                    View Full Bag
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
