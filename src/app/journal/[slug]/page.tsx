import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { getJournalPostBySlug, getJournalPosts } from "@/lib/db";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  SITE_CONFIG,
} from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `${SITE_CONFIG.url}/journal/${post.slug}`,
      publishedTime: post.publishedAt,
      images: [{ url: post.coverImage, alt: post.coverAlt }],
    },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getJournalPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = getJournalPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  const articleJsonLd = buildArticleJsonLd(post);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Journal", path: "/journal" },
    { name: post.title, path: `/journal/${post.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <article className="mx-auto max-w-4xl px-4 pb-24 pt-28 sm:px-6 lg:pt-36">
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-1.5 text-xs text-[#5E5950]"
        >
          <Link href="/" className="hover:text-[#151412]">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/journal" className="hover:text-[#151412]">
            Journal
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#151412]">{post.category}</span>
        </nav>

        <header>
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#A67C3B]">
            {post.category} · {post.readingTime} · {post.publishedAt}
          </p>
          <h1 className="mt-3 font-serif text-4xl font-normal leading-[1.1] text-[#151412] sm:text-5xl lg:text-6xl">
            {post.title}
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#5E5950] sm:text-lg">
            {post.excerpt}
          </p>
          <p className="mt-4 text-xs uppercase tracking-[0.16em] text-[#5E5950]">
            By {post.author}
          </p>
        </header>

        <div className="relative mt-10 aspect-[16/10] w-full overflow-hidden border border-[#151412]/10 bg-[#EAE3D6]">
          <Image
            src={post.coverImage}
            alt={post.coverAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-12 space-y-10">
          {post.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="font-serif text-3xl font-normal text-[#151412]">
                {section.heading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-[#262420]/90">
                {section.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-5 space-y-3 border-l-2 border-[#A67C3B] pl-5 text-sm leading-relaxed text-[#5E5950]">
                  {section.bullets.map((b, idx) => (
                    <li key={idx}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Shop Callout */}
        <div className="mt-14 border border-[#151412]/12 bg-[#FAF8F4] p-7 sm:p-9">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A67C3B]">
            Explore Footwear
          </p>
          <h3 className="mt-2 font-serif text-3xl">
            Ready to Compare Trekking &amp; Hiking Silhouettes?
          </h3>
          <p className="mt-2 text-sm text-[#5E5950]">
            Inspect PAILA&apos;s high-cut trekking boots, lightweight day hikers,
            and approach shoes built around Nepal&apos;s mountain terrain.
          </p>
          <Link
            href="/shop"
            className="mt-5 inline-flex items-center gap-2 bg-[#151412] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#FAF8F4] hover:bg-[#A67C3B]"
          >
            Browse the Collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Related Articles */}
        <div className="mt-16 border-t border-[#151412]/12 pt-10">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl">Continue Reading</h2>
            <Link
              href="/journal"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#5E5950] hover:text-[#151412]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              All Guides
            </Link>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {otherPosts.map((other) => (
              <Link
                key={other.id}
                href={`/journal/${other.slug}`}
                className="border border-[#151412]/10 bg-[#FAF8F4] p-6 transition-colors hover:border-[#A67C3B]"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#A67C3B]">
                  {other.category} · {other.readingTime}
                </p>
                <h3 className="mt-2 font-serif text-2xl leading-snug text-[#151412]">
                  {other.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </article>
    </>
  );
}
