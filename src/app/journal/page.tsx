import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getJournalPosts } from "@/lib/db";
import { buildBreadcrumbJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Mountain Journal — Nepal Trekking & Footwear Guides",
  description:
    "In-depth guides on choosing trekking shoes in Nepal, inspecting hiking boot craftsmanship, maintaining suede and nubuck footwear, and preparing for Himalayan trails.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const posts = getJournalPosts();
  const [featured, ...rest] = posts;
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Journal", path: "/journal" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <div className="mx-auto max-w-7xl px-4 pb-24 pt-28 sm:px-6 lg:px-10 lg:pt-36">
        <div className="max-w-2xl border-b border-[#151412]/12 pb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#A67C3B]">
            The PAILA Journal
          </p>
          <h1 className="mt-2 font-serif text-5xl font-normal text-[#151412] sm:text-6xl">
            Field Notes &amp; Trail Guides
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#5E5950]">
            Practical guidance on Himalayan trekking footwear, materials, trail
            preparation, and caring for leather and suede across Nepal&apos;s
            seasons.
          </p>
        </div>

        {/* Featured Article */}
        {featured && (
          <article className="mt-12 grid grid-cols-1 items-center gap-8 border border-[#151412]/10 bg-[#FAF8F4] lg:grid-cols-12">
            <Link
              href={`/journal/${featured.slug}`}
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE3D6] lg:col-span-7 lg:aspect-auto lg:h-full lg:min-h-[380px]"
            >
              <Image
                src={featured.coverImage}
                alt={featured.coverAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 720px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </Link>
            <div className="p-7 sm:p-10 lg:col-span-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                Featured Guide · {featured.category} · {featured.readingTime}
              </p>
              <h2 className="mt-3 font-serif text-3xl leading-snug text-[#151412] sm:text-4xl">
                <Link
                  href={`/journal/${featured.slug}`}
                  className="hover:text-[#A67C3B]"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#5E5950]">
                {featured.excerpt}
              </p>
              <Link
                href={`/journal/${featured.slug}`}
                className="mt-7 inline-flex items-center gap-2 bg-[#151412] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] transition-colors hover:bg-[#A67C3B]"
              >
                Read Full Guide
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </article>
        )}

        {/* Remaining Articles */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {rest.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col border border-[#151412]/10 bg-[#FAF8F4]"
            >
              <Link
                href={`/journal/${post.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE3D6]"
              >
                <Image
                  src={post.coverImage}
                  alt={post.coverAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </Link>
              <div className="flex flex-1 flex-col justify-between p-7">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
                    {post.category} · {post.readingTime}
                  </p>
                  <h2 className="mt-2.5 font-serif text-3xl leading-snug text-[#151412] group-hover:text-[#A67C3B]">
                    <Link href={`/journal/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E5950]">
                    {post.excerpt}
                  </p>
                </div>
                <Link
                  href={`/journal/${post.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#151412] hover:text-[#A67C3B]"
                >
                  Read Article
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
