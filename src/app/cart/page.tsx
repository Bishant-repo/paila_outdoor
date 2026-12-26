"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatNPR } from "@/types/store";

export default function CartPage() {
  const { cart, cartSubtotal, updateQuantity, removeFromCart } = useStore();
  const shipping = cart.length === 0 ? 0 : cartSubtotal >= 15000 ? 0 : 250;
  const total = cartSubtotal + shipping;

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pt-36">
      <div className="border-b border-[#151412]/12 pb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
          Shopping Bag
        </p>
        <h1 className="mt-2 font-serif text-4xl font-normal sm:text-5xl">
          Your Selection
        </h1>
      </div>

      {cart.length === 0 ? (
        <div className="mt-14 border border-[#151412]/10 bg-[#FAF8F4] p-14 text-center">
          <ShoppingBag className="mx-auto h-10 w-10 text-[#A67C3B]" />
          <h2 className="mt-4 font-serif text-3xl">Your bag is currently empty</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5E5950]">
            Discover our Himalayan trekking boots, day hikers, approach shoes,
            and everyday silhouettes.
          </p>
          <Link
            href="/shop"
            className="mt-7 inline-flex items-center gap-2 bg-[#151412] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] hover:bg-[#A67C3B]"
          >
            Explore Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#151412]/10 border-b border-[#151412]/10">
              {cart.map((item) => (
                <li
                  key={item.key}
                  className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    className="relative h-28 w-36 shrink-0 overflow-hidden bg-[#EAE3D6]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="144px"
                      className="object-cover"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between sm:flex-row sm:items-center gap-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A67C3B]">
                        {item.categoryLabel}
                      </p>
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-serif text-2xl hover:text-[#A67C3B]"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-xs text-[#5E5950]">
                        Color: {item.color} · Size: EU {item.size}
                      </p>
                      {item.isConcept && (
                        <span className="mt-2 inline-block border border-[#A67C3B]/40 bg-[#FAF8F4] px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[#805C27]">
                          Concept Edition Prototype
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="inline-flex items-center border border-[#151412]/20 bg-[#FAF8F4]">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          className="px-3 py-2 hover:bg-[#EAE3D6]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-8 text-center text-sm font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          className="px-3 py-2 hover:bg-[#EAE3D6]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="min-w-28 text-right">
                        <p className="text-sm font-semibold">
                          {formatNPR(item.priceNpr * item.quantity)}
                        </p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.key)}
                          className="mt-1 inline-flex items-center gap-1 text-xs text-[#5E5950] hover:text-red-800"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <aside className="lg:col-span-4">
            <div className="border border-[#151412]/10 bg-[#FAF8F4] p-7">
              <h2 className="font-serif text-2xl">Order Summary</h2>
              <dl className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-[#5E5950]">Subtotal</dt>
                  <dd className="font-medium">{formatNPR(cartSubtotal)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5E5950]">Nepal Delivery</dt>
                  <dd className="font-medium">
                    {shipping === 0 ? "Complimentary" : formatNPR(shipping)}
                  </dd>
                </div>
                <div className="flex justify-between border-t border-[#151412]/12 pt-3 text-base">
                  <dt className="font-medium">Estimated Total</dt>
                  <dd className="font-serif text-2xl">{formatNPR(total)}</dd>
                </div>
              </dl>

              <Link
                href="/checkout"
                className="mt-7 flex w-full items-center justify-center gap-2 bg-[#151412] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
              >
                Continue to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop"
                className="mt-3 block text-center text-xs uppercase tracking-[0.16em] text-[#5E5950] hover:text-[#151412]"
              >
                Continue Shopping
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
