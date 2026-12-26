"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Compass,
  Footprints,
  Layers,
  Mountain,
  ShieldCheck,
  Star,
} from "lucide-react";
import {
  FootprintTrail,
  MountainRidgeLine,
  Reveal,
} from "@/components/MotionPrimitives";
import { ProductCard } from "@/components/ProductCard";
import {
  CATEGORY_META,
  type JournalPost,
  type Product,
} from "@/types/store";
import { SAMPLE_REVIEWS } from "@/lib/seed-data";

interface HomeSectionsProps {
  bestSellers: Product[];
  journalPosts: JournalPost[];
}

const CAMPAIGN_SLIDES = [
  {
    id: "ridge",
    eyebrow: "01 · High Altitude",
    title: "Built Where Stone Meets Sky",
    caption:
      "The Annapurna Ridge Concept framed on weathered Himalayan granite at golden hour.",
    image: "/images/campaign/annapurna-ridge-on-foot-himalaya.webp",
    alt: "PAILA Annapurna Ridge olive nubuck trekking boots on a Himalayan rock ledge",
    href: "/products/annapurna-ridge-trekking-boot",
  },
  {
    id: "craft",
    eyebrow: "02 · Material Tactility",
    title: "Brushed Bronze & Weatherproof Nubuck",
    caption:
      "Double-needle seams, antique bronze speed-hooks, and 360-degree rubber scree rands.",
    image: "/images/products/annapurna-ridge-trekking-boot-detail.webp",
    alt: "Close-up of PAILA nubuck leather grain, double stitching, and brushed bronze hardware",
    href: "/products/annapurna-ridge-trekking-boot",
  },
  {
    id: "peaks",
    eyebrow: "03 · Horizon",
    title: "Dawn Above the Valley Mist",
    caption:
      "Every contour of PAILA draws inspiration from Nepal's ridgelines and ancient footpaths.",
    image: "/images/campaign/himalayan-peaks-golden-hour.webp",
    alt: "Snow-dusted Himalayan peaks rising through golden morning mist in Nepal",
    href: "/about",
  },
  {
    id: "traction",
    eyebrow: "04 · Outsole Geometry",
    title: "Grounded Through Every Descent",
    caption:
      "Multi-directional deep braking lugs designed for wet granite, scree, and forest switchbacks.",
    image: "/images/products/annapurna-ridge-trekking-boot-rear.webp",
    alt: "Rear and lugged rubber outsole studio photograph of Annapurna Ridge trekking boots",
    href: "/shop?category=trekking-shoes",
  },
];

const BRAND_PILLARS = [
  {
    icon: Footprints,
    title: "Anatomical Trail Comfort",
    description:
      "Contoured heel counters, generous forefoot toe splay for altitude swelling, and dual-density cushioning conceived for long hours on foot.",
  },
  {
    icon: ShieldCheck,
    title: "Purpose-Built Durability",
    description:
      "Full nubuck and suede uppers reinforced with protective perimeter rubber rands, metal lacing hardware, and clean double-stitched seams.",
  },
  {
    icon: Mountain,
    title: "Himalayan Terrain Grip",
    description:
      "Outsole lug depths tailored by silhouette—from 5.5 mm mountain braking lugs on trekking boots to agile urban-trail tread for everyday wear.",
  },
  {
    icon: Layers,
    title: "Restrained Contemporary Form",
    description:
      "Earth-derived palettes of olive, slate, sandstone, pine, and travertine ivory—free from visual noise so craftsmanship speaks first.",
  },
];

export function HomeSections({
  bestSellers,
  journalPosts,
}: HomeSectionsProps) {
  const heroRef = useRef<HTMLElement>(null);
  const campaignScrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroImageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const heroImageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);
  const heroContentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  const [reviewIdx, setReviewIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [newsletterMsg, setNewsletterMsg] = useState("");

  const scrollCampaign = (dir: "left" | "right") => {
    if (!campaignScrollRef.current) return;
    campaignScrollRef.current.scrollBy({
      left: dir === "left" ? -420 : 420,
      behavior: "smooth",
    });
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterStatus("loading");
    setNewsletterMsg("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      if (!res.ok) {
        setNewsletterStatus("error");
        setNewsletterMsg(data.error || "Please enter a valid email address.");
        return;
      }
      setNewsletterStatus("success");
      setNewsletterMsg(data.message);
      setNewsletterEmail("");
    } catch {
      setNewsletterStatus("error");
      setNewsletterMsg("Connection error. Please try again.");
    }
  };

  const activeReview = SAMPLE_REVIEWS[reviewIdx];

  return (
    <>
      {/* 1. CINEMATIC FULL-SCREEN HERO */}
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#151412] text-[#F6F3EC]"
      >
        <motion.div
          style={{ y: heroImageY, scale: heroImageScale }}
          className="absolute inset-0"
        >
          <Image
            src="/images/campaign/himalayan-trekking-boot-hero.webp"
            alt="PAILA Annapurna Ridge trekking boots on a sunlit Himalayan granite ridge"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          {/* Subtle directional editorial scrim preserving natural sky and boots */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#151412]/80 via-[#151412]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151412]/85 via-transparent to-[#151412]/35" />
        </motion.div>

        <motion.div
          style={{ opacity: heroContentOpacity }}
          className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-16 pt-36 sm:px-6 sm:pb-24 lg:px-10"
        >
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C9A363]">
              Himalayan Footwear House · Nepal
            </p>
            <h1 className="mt-4 font-serif text-5xl font-normal leading-[1.04] tracking-[-0.015em] text-[#FAF8F4] sm:text-6xl lg:text-7xl">
              Every Step Tells a Story.
            </h1>
            <p className="mt-6 max-w-md text-base leading-relaxed text-[#EAE3D6]/85 sm:text-lg">
              Purposeful trekking boots, agile day hikers, technical outdoor
              shoes, and refined everyday footwear—shaped by the stone trails
              and serene elevations of the Himalayas.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/shop"
                id="hero-explore-cta"
                className="inline-flex items-center gap-2.5 bg-[#FAF8F4] px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#151412] transition-colors hover:bg-[#C9A363] hover:text-[#151412]"
              >
                Explore Collection
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/about"
                id="hero-story-cta"
                className="inline-flex items-center gap-2.5 border border-[#FAF8F4]/45 bg-[#151412]/30 px-7 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] backdrop-blur-xs transition-colors hover:border-[#C9A363] hover:text-[#C9A363]"
              >
                Discover Our Story
              </Link>
            </div>
          </motion.div>

          {/* Bottom Editorial Coordinate & Concept Disclosure Bar */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-[#FAF8F4]/15 pt-5 text-[11px] uppercase tracking-[0.2em] text-[#EAE3D6]/70">
            <span className="inline-flex items-center gap-2">
              <Compass className="h-3.5 w-3.5 text-[#C9A363]" />
              27°42&apos;N · 85°19&apos;E · Kathmandu Valley
            </span>
            <span>Pre-Production Concept Collection · Nepal</span>
          </div>
        </motion.div>
      </section>

      {/* 2. FEATURED COLLECTIONS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
                The Collection
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#151412] sm:text-5xl">
                Engineered for Every Elevation
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#151412] transition-colors hover:text-[#A67C3B]"
            >
              View All Silhouettes
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Object.values(CATEGORY_META).map((cat, idx) => (
            <Reveal key={cat.slug} delay={idx * 0.08}>
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group block border border-[#151412]/10 bg-[#FAF8F4] transition-colors hover:border-[#A67C3B]/60"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE3D6]">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                    {cat.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-[#151412] transition-colors group-hover:text-[#A67C3B]">
                    {cat.name}
                  </h3>
                  <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5E5950]">
                    {cat.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#151412] transition-transform group-hover:translate-x-1">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 text-[#A67C3B]" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 3. BEST SELLERS / SIGNATURE SILHOUETTES */}
      <section className="border-y border-[#151412]/10 bg-[#FAF8F4]">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
                  Signature Concepts
                </p>
                <h2 className="mt-2 font-serif text-4xl font-normal tracking-tight text-[#151412] sm:text-5xl">
                  Most Requested Silhouettes
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5E5950]">
                  Hover any silhouette to inspect alternate angles, open quick
                  view, or select your EU size. All launch designs are clearly
                  labeled as Concept Editions prior to production verification.
                </p>
              </div>
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 border border-[#151412]/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#151412] transition-colors hover:border-[#151412] hover:bg-[#151412] hover:text-[#FAF8F4]"
              >
                Shop All Footwear
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {bestSellers.map((product, idx) => (
              <Reveal key={product.id} delay={idx * 0.08}>
                <ProductCard product={product} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EDITORIAL BRAND STORY SECTION */}
      <section className="bg-stone-grain">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-10 lg:py-28">
          {/* Official Brand Wall Photograph */}
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden border border-[#151412]/10 bg-[#EAE3D6] p-3 sm:p-4">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src="/brand/paila-logo-official.webp"
                  alt="Official PAILA (पाइLA) brand emblem — Every Step Tells a Story"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 text-[10px] uppercase tracking-[0.2em] text-[#5E5950]">
                <span>Official Emblem · पाइLA</span>
                <span>Kathmandu, Nepal</span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Storytelling */}
          <Reveal delay={0.12} className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
              Brand Philosophy
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-[1.1] text-[#151412] sm:text-5xl">
              In Nepali, <span className="italic">Paila</span> Means a Step.
            </h2>

            <MountainRidgeLine className="mt-6 h-10 w-56" />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#5E5950]">
              <p>
                Across Nepal&apos;s mountain trails, journeys are rarely measured
                only in kilometers. They are counted in steady footsteps—paila
                by paila—climbing mist-wrapped granite staircases at dawn,
                crossing suspension bridges over glacial rivers, and walking
                quietly back through Kathmandu&apos;s brick courtyards.
              </p>
              <p>
                Our emblem carries that dual lineage: Devanagari heritage fused
                with modern architecture, twin golden footprints ascending
                toward Himalayan peaks. PAILA exists to bring international
                craftsmanship discipline to footwear born from the world&apos;s
                greatest mountains.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-[#151412]/12 pt-7">
              <Link
                href="/about"
                className="inline-flex items-center gap-2.5 bg-[#151412] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <FootprintTrail className="h-9 w-36" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. LIFESTYLE CAMPAIGN — HORIZONTAL EDITORIAL REEL */}
      <section className="bg-[#1F3126] py-20 text-[#F6F3EC] lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C9A363]">
                Autumn / High-Trail Campaign
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[#FAF8F4] sm:text-5xl">
                Footprints Across the Ridge
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                aria-label="Scroll campaign left"
                onClick={() => scrollCampaign("left")}
                className="flex h-11 w-11 items-center justify-center border border-[#FAF8F4]/25 text-[#FAF8F4] transition-colors hover:border-[#C9A363] hover:text-[#C9A363]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Scroll campaign right"
                onClick={() => scrollCampaign("right")}
                className="flex h-11 w-11 items-center justify-center border border-[#FAF8F4]/25 text-[#FAF8F4] transition-colors hover:border-[#C9A363] hover:text-[#C9A363]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={campaignScrollRef}
            className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
          >
            {CAMPAIGN_SLIDES.map((slide) => (
              <Link
                key={slide.id}
                href={slide.href}
                className="group relative w-[84vw] max-w-[460px] shrink-0 snap-start overflow-hidden border border-[#FAF8F4]/12 bg-[#151412]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <Image
                    src={slide.image}
                    alt={slide.alt}
                    fill
                    sizes="(max-width: 640px) 84vw, 460px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A363]">
                    {slide.eyebrow}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl text-[#FAF8F4] transition-colors group-hover:text-[#C9A363]">
                    {slide.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#EAE3D6]/75">
                    {slide.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE PAILA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
              Craft Principles
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#151412] sm:text-5xl">
              Designed Around Real Terrain
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5E5950] sm:text-base">
              No inflated claims—only honest footwear architecture focused on
              fit, material integrity, and trail composure.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={idx * 0.08}>
                <div className="h-full border border-[#151412]/10 bg-[#FAF8F4] p-7">
                  <div className="flex h-11 w-11 items-center justify-center border border-[#A67C3B]/35 bg-[#F6F3EC] text-[#A67C3B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-6 font-serif text-2xl text-[#151412]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5950]">
                    {pillar.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* 7. SAMPLE REVIEWS CAROUSEL (CLEARLY IDENTIFIED AS DEVELOPMENT PREVIEW) */}
      <section className="border-y border-[#151412]/10 bg-[#EAE3D6]/55">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6 lg:py-24">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
            Community Reflections
          </p>
          <h2 className="mt-2 font-serif text-3xl font-normal text-[#151412] sm:text-4xl">
            Voices From the Trail
          </h2>
          <p className="mx-auto mt-3 inline-block border border-[#A67C3B]/35 bg-[#FAF8F4] px-3.5 py-1 text-[11px] font-medium text-[#805C27]">
            Sample Preview Content · Verified customer reviews will publish once
            production inventory ships.
          </p>

          <div className="relative mt-10 min-h-[210px]">
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={activeReview.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="mx-auto max-w-2xl"
              >
                <div className="flex justify-center gap-1 text-[#A67C3B]">
                  {Array.from({ length: activeReview.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#A67C3B]" />
                  ))}
                </div>
                <p className="mt-6 font-serif text-2xl italic leading-relaxed text-[#151412] sm:text-3xl">
                  &ldquo;{activeReview.quote}&rdquo;
                </p>
                <footer className="mt-6 text-xs uppercase tracking-[0.18em] text-[#5E5950]">
                  <span className="font-semibold text-[#151412]">
                    {activeReview.name}
                  </span>{" "}
                  · {activeReview.location} · {activeReview.productName}
                </footer>
              </motion.blockquote>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            <button
              type="button"
              aria-label="Previous reflection"
              onClick={() =>
                setReviewIdx(
                  (prev) =>
                    (prev - 1 + SAMPLE_REVIEWS.length) % SAMPLE_REVIEWS.length
                )
              }
              className="flex h-10 w-10 items-center justify-center border border-[#151412]/20 bg-[#FAF8F4] text-[#151412] transition-colors hover:border-[#151412]"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <div className="flex gap-2">
              {SAMPLE_REVIEWS.map((r, i) => (
                <button
                  key={r.id}
                  type="button"
                  aria-label={`View reflection ${i + 1}`}
                  onClick={() => setReviewIdx(i)}
                  className={`h-2 transition-all ${
                    i === reviewIdx
                      ? "w-7 bg-[#A67C3B]"
                      : "w-2 bg-[#151412]/20 hover:bg-[#151412]/40"
                  }`}
                />
              ))}
            </div>
            <button
              type="button"
              aria-label="Next reflection"
              onClick={() =>
                setReviewIdx((prev) => (prev + 1) % SAMPLE_REVIEWS.length)
              }
              className="flex h-10 w-10 items-center justify-center border border-[#151412]/20 bg-[#FAF8F4] text-[#151412] transition-colors hover:border-[#151412]"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. JOURNAL HIGHLIGHTS */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
                The Mountain Journal
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[#151412] sm:text-5xl">
                Field Notes &amp; Footwear Guides
              </h2>
            </div>
            <Link
              href="/journal"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#151412] transition-colors hover:text-[#A67C3B]"
            >
              Read All Articles
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {journalPosts.slice(0, 3).map((post, idx) => (
            <Reveal key={post.id} delay={idx * 0.08}>
              <article className="group flex h-full flex-col border border-[#151412]/10 bg-[#FAF8F4]">
                <Link
                  href={`/journal/${post.slug}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE3D6]"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A67C3B]">
                      <span>{post.category}</span>
                      <span>·</span>
                      <span className="text-[#5E5950]">{post.readingTime}</span>
                    </div>
                    <h3 className="mt-2.5 font-serif text-2xl leading-snug text-[#151412] transition-colors group-hover:text-[#A67C3B]">
                      <Link href={`/journal/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-[#5E5950]">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/journal/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#151412] hover:text-[#A67C3B]"
                  >
                    Read Guide
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 9. NEWSLETTER SUBSCRIPTION SECTION */}
      <section className="border-t border-[#151412]/10 bg-[#EAE3D6]">
        <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:py-24">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
              Join the Dispatch
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#151412] sm:text-5xl">
              Walk With Us From the First Batch
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#5E5950] sm:text-base">
              Subscribe for early access to PAILA production drops, Kathmandu
              studio fittings, and new Himalayan trekking guides.
            </p>

            <form
              onSubmit={handleNewsletter}
              className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
            >
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 border border-[#151412]/20 bg-[#FAF8F4] px-4 py-3.5 text-sm text-[#151412] placeholder:text-[#5E5950]/70 focus:border-[#A67C3B] focus:outline-none"
              />
              <button
                type="submit"
                disabled={newsletterStatus === "loading"}
                className="bg-[#151412] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B] disabled:opacity-60"
              >
                {newsletterStatus === "loading" ? "Joining..." : "Subscribe"}
              </button>
            </form>

            {newsletterMsg && (
              <p
                role="status"
                className={`mt-4 text-sm ${
                  newsletterStatus === "error"
                    ? "text-red-800"
                    : "text-[#1F3126] font-medium"
                }`}
              >
                {newsletterMsg}
              </p>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
