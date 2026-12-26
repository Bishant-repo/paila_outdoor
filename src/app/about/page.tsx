import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Compass, Mountain, ShieldCheck } from "lucide-react";
import {
  FootprintTrail,
  MountainRidgeLine,
  Reveal,
} from "@/components/MotionPrimitives";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Our Story — The Meaning Behind PAILA (पाइLA)",
  description:
    "Discover the philosophy behind PAILA: Nepal's Himalayan-inspired footwear brand built around craftsmanship, mountain heritage, and the belief that Every Step Tells a Story.",
  alternates: { canonical: "/about" },
};

const MILESTONES = [
  {
    phase: "01 · Origin",
    title: "Born Between Valley & Peak",
    body: "PAILA began in Kathmandu with a simple question: why do trekkers walking the world's most iconic trails rarely wear footwear conceived from those very mountains?",
  },
  {
    phase: "02 · Identity",
    title: "पाइLA — Heritage Meets Architecture",
    body: "Our emblem pairs Devanagari script (पाइ) with contemporary Latin structure (LA), crowned by a Himalayan crest and twin golden footprints—honoring where we come from and where every trail leads.",
  },
  {
    phase: "03 · Prototyping",
    title: "Concept-First Material Discipline",
    body: "Before scaling production, we openly present our launch silhouettes as Concept Editions—refining nubuck weights, lug depths, rubber scree rands, and anatomical lasts alongside Nepal's outdoor community.",
  },
];

export default function AboutPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Our Story", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* Editorial Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-10 lg:pt-36">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
              About PAILA · पाइLA
            </p>
            <h1 className="mt-3 font-serif text-5xl font-normal leading-[1.06] text-[#151412] sm:text-6xl">
              Every Step Tells a Story.
            </h1>
            <MountainRidgeLine className="mt-6 h-10 w-56" />
            <p className="mt-6 text-base leading-relaxed text-[#5E5950] sm:text-lg">
              In Nepali, <em className="font-serif text-xl text-[#151412]">Paila</em>{" "}
              means a single step—and the footprint it leaves behind. It is how
              villages connect across ridgelines, how high passes are earned at
              first light, and how quiet daily rituals turn into a lifetime of
              exploration.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#5E5950]">
              PAILA is a Nepalese footwear house dedicated to crafting honest,
              enduring trekking, hiking, outdoor, and everyday silhouettes with
              the quiet poise of an international design atelier.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="border border-[#151412]/10 bg-[#EAE3D6] p-3.5 sm:p-5">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src="/brand/paila-logo-official.webp"
                  alt="Official PAILA (पाइLA) wall emblem — Every Step Tells a Story"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mountain Connection Banner */}
      <section className="bg-[#1F3126] py-20 text-[#F6F3EC] lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#FAF8F4]/15">
              <Image
                src="/images/campaign/himalayan-trekking-boot-hero.webp"
                alt="Himalayan mountain landscape and PAILA Annapurna Ridge trekking boots"
                fill
                sizes="(max-width: 1024px) 100vw, 680px"
                className="object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C9A363]">
              Inspired by the Himalayas
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-[#FAF8F4]">
              Shaped by Stone Steps, Thin Air &amp; Shifting Weather
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-[#EAE3D6]/80 sm:text-base">
              Nepal&apos;s geography demands versatility without theatrics. In a
              single week, a pair of boots crosses humid valley steps, wet
              monsoon roots, wind-scoured Mustang sandstone, and frosty alpine
              granite. That reality guides every proportion we sketch—from
              protective charcoal rubber rands to brushed bronze speed-hooks and
              breathable suede-and-mesh quarters.
            </p>
            <FootprintTrail className="mt-8 h-9 w-40" />
          </Reveal>
        </div>
      </section>

      {/* Brand Journey */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
              Our Journey
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#151412] sm:text-5xl">
              Building a Lasting Nepalese Footwear House
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {MILESTONES.map((m, idx) => (
            <Reveal key={m.phase} delay={idx * 0.1}>
              <div className="h-full border border-[#151412]/10 bg-[#FAF8F4] p-8">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                  {m.phase}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-[#151412]">
                  {m.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5E5950]">
                  {m.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Commitment to Quality & Honesty */}
      <section className="border-t border-[#151412]/10 bg-[#FAF8F4] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="flex gap-4">
              <Mountain className="mt-1 h-6 w-6 shrink-0 text-[#A67C3B]" />
              <div>
                <h3 className="font-serif text-2xl">Purpose Over Ornament</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5950]">
                  Every seam, eyelet, and outsole lug earns its place. We avoid
                  fleeting trends and neon decoration in favor of calm,
                  earth-rooted forms that age with dignity.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#A67C3B]" />
              <div>
                <h3 className="font-serif text-2xl">Transparent Craft</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5950]">
                  We clearly distinguish pre-production Concept Editions from
                  confirmed physical stock, publishing only verified
                  specifications and honest delivery timelines.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <Compass className="mt-1 h-6 w-6 shrink-0 text-[#A67C3B]" />
              <div>
                <h3 className="font-serif text-2xl">For Every Journey</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5E5950]">
                  Whether you are setting off on an Annapurna circuit or walking
                  through Kathmandu at dusk, PAILA is built to move quietly and
                  dependably beneath you.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4 border-t border-[#151412]/10 pt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 bg-[#151412] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
            >
              Explore the Collection
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[#151412]/25 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#151412] transition-colors hover:border-[#151412]"
            >
              Visit Kathmandu Studio
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
