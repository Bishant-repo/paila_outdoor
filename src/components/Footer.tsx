"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { SITE_CONFIG } from "@/lib/seo";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setFeedback("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to subscribe.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Subscribed to the PAILA dispatch.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <footer className="bg-[#151412] text-[#EAE3D6]">
      {/* Top Band */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-10 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link href="/" aria-label="PAILA Home">
              <BrandLogo variant="light" size="md" showTagline />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EAE3D6]/70">
              Born beneath the Himalayas in Kathmandu, PAILA crafts purposeful
              trekking, hiking, outdoor, and everyday footwear honoring every
              step of the journey.
            </p>
            <div className="mt-6 space-y-2.5 text-xs text-[#EAE3D6]/70">
              <p className="flex items-center gap-2.5">
                <MapPin className="h-3.5 w-3.5 text-[#C9A363]" />
                {SITE_CONFIG.location}
              </p>
              <p className="flex items-center gap-2.5">
                <Mail className="h-3.5 w-3.5 text-[#C9A363]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-[#F6F3EC]"
                >
                  {SITE_CONFIG.email}
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <Phone className="h-3.5 w-3.5 text-[#C9A363]" />
                <a
                  href={`tel:${SITE_CONFIG.phone}`}
                  className="hover:text-[#F6F3EC]"
                >
                  {SITE_CONFIG.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Shop Links */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A363]">
              Collections
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EAE3D6]/75">
              <li>
                <Link href="/shop" className="hover:text-[#F6F3EC]">
                  All Footwear
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=trekking-shoes"
                  className="hover:text-[#F6F3EC]"
                >
                  Trekking Shoes
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=hiking-shoes"
                  className="hover:text-[#F6F3EC]"
                >
                  Hiking Shoes
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=outdoor-footwear"
                  className="hover:text-[#F6F3EC]"
                >
                  Outdoor Footwear
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=lifestyle-footwear"
                  className="hover:text-[#F6F3EC]"
                >
                  Everyday / Lifestyle
                </Link>
              </li>
            </ul>
          </div>

          {/* Brand & Support Links */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A363]">
              Brand &amp; Care
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EAE3D6]/75">
              <li>
                <Link href="/about" className="hover:text-[#F6F3EC]">
                  Our Story &amp; Philosophy
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#F6F3EC]">
                  Mountain Journal
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#F6F3EC]">
                  Contact &amp; Showroom
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-[#F6F3EC]">
                  FAQ &amp; Size Guide
                </Link>
              </li>
              <li>
                <Link href="/policies/shipping" className="hover:text-[#F6F3EC]">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-[#F6F3EC]">
                  Return &amp; Refund Policy
                </Link>
              </li>
              <li>
                <Link href="/admin" className="text-[#C9A363]/85 hover:text-[#C9A363]">
                  Catalog Studio (Admin)
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C9A363]">
              The PAILA Dispatch
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#EAE3D6]/70">
              Receive seasonal release dates, prototype field testing updates,
              and Himalayan trail guides.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4">
              <label htmlFor="footer-newsletter-email" className="sr-only">
                Email address
              </label>
              <div className="flex border border-[#EAE3D6]/20 bg-white/5 focus-within:border-[#C9A363]">
                <input
                  id="footer-newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  className="w-full bg-transparent px-3.5 py-2.5 text-sm text-[#F6F3EC] placeholder:text-[#EAE3D6]/45 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  aria-label="Subscribe to newsletter"
                  className="flex items-center justify-center bg-[#A67C3B] px-4 text-[#FAF8F4] transition-colors hover:bg-[#C9A363] disabled:opacity-60"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              {feedback && (
                <p
                  className={`mt-2 text-xs ${
                    status === "error" ? "text-amber-300" : "text-[#C9A363]"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </form>

            <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.16em] text-[#EAE3D6]/60">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C9A363]"
              >
                Instagram
              </a>
              <span>·</span>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C9A363]"
              >
                Facebook
              </a>
              <span>·</span>
              <a
                href={SITE_CONFIG.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#C9A363]"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#EAE3D6]/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-[#EAE3D6]/55 sm:flex-row sm:px-6 lg:px-10">
          <p>
            © {new Date().getFullYear()} PAILA (पाइLA) Footwear Nepal. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/policies/privacy" className="hover:text-[#F6F3EC]">
              Privacy Policy
            </Link>
            <Link href="/policies/terms" className="hover:text-[#F6F3EC]">
              Terms &amp; Conditions
            </Link>
            <Link href="/sitemap.xml" className="hover:text-[#F6F3EC]">
              Sitemap
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
