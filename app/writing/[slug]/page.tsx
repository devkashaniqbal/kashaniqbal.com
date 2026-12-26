import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Image from "next/image";
import Footer from "@/components/sections/Footer";
import PostCover from "@/components/blog/PostCover";
import ReadingProgress from "@/components/blog/ReadingProgress";
import { NewsletterInline } from "@/components/Newsletter";
import { BLOG_POSTS, getPostBySlug, getSortedPosts } from "@/lib/blog";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/writing/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `https://kashaniqbal.com/writing/${post.slug}`,
      publishedTime: post.date,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const sorted = getSortedPosts();
  const idx = sorted.findIndex((p) => p.slug === post.slug);
  const newer = idx > 0 ? sorted[idx - 1] : undefined;
  const older = idx < sorted.length - 1 ? sorted[idx + 1] : undefined;

  const url = `https://kashaniqbal.com/writing/${post.slug}`;
  const shareText = encodeURIComponent(post.title);
  const shareUrl = encodeURIComponent(url);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    author: { "@type": "Person", name: "Kashan Iqbal", url: "https://kashaniqbal.com" },
    url,
  };

  const [lead, ...restParas] = post.content;

  return (
    <>
      <ReadingProgress />
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg pb-24">
        {/* header */}
        <header className="relative isolate overflow-hidden pt-40 sm:pt-48">
          <PostCover
            slug={post.slug}
            className="absolute inset-0 -z-10 opacity-45"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bold-bg/50 via-bold-bg/80 to-bold-bg" />
          <div className="mx-auto w-full max-w-[820px] px-6 pb-14 sm:px-10">
            <Link
              href="/writing"
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold uppercase tracking-wide text-bold-ink-dim transition-colors hover:text-bold-lime"
            >
              ← Writing
            </Link>

            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-bold-line-strong px-3 py-1 text-[10.5px] font-medium uppercase tracking-wide text-bold-lime"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="mt-5 font-sans font-[900] uppercase leading-[1.0] tracking-tight text-bold-ink" style={{ fontSize: "clamp(2rem, 4.6vw, 3.4rem)" }}>
              {post.title}
            </h1>

            <div className="mt-8 flex items-center gap-4">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-bold-line-strong">
                <Image
                  src="/portrait.png"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover object-top"
                />
              </span>
              <div className="leading-tight">
                <p className="text-[14.5px] font-semibold text-bold-ink">Kashan Iqbal</p>
                <p className="mt-1 text-[12px] font-medium uppercase tracking-wide text-bold-ink-dim">
                  {formatDate(post.date)} · {post.readTime} read
                </p>
              </div>
            </div>
          </div>
        </header>

        <article className="mx-auto w-full max-w-[820px] px-6 sm:px-10">
          <div className="border-t border-bold-line-strong pt-12">
            <div className="max-w-[68ch]">
              {lead && (
                <p className="mb-8 font-sans text-[clamp(1.15rem,2.1vw,1.4rem)] font-semibold leading-[1.55] tracking-tight text-bold-ink">
                  {lead}
                </p>
              )}
              {restParas.map((para, i) => (
                <p key={i} className="mb-7 text-[17px] leading-[1.85] text-bold-ink-dim last:mb-0">
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* share */}
          <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-bold-line-strong pt-8">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-bold-ink-dim">
              Share
            </span>
            {[
              { label: "X", href: `https://twitter.com/intent/tweet?text=${shareText}&url=${shareUrl}` },
              { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}` },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-bold-line-strong px-4 py-1.5 text-[13px] text-bold-ink-dim transition-colors hover:border-bold-lime hover:text-bold-lime"
              >
                {s.label}
              </a>
            ))}
          </div>

          {/* newsletter */}
          <div className="mt-14">
            <NewsletterInline source={`post-${post.slug}`.slice(0, 40)} />
          </div>

          {/* author */}
          <div className="mt-8 flex items-start gap-5 rounded-sm border border-bold-line-strong bg-bold-bg-raised p-6 sm:p-7">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-bold-line-strong">
              <Image
                src="/portrait.png"
                alt="Kashan Iqbal"
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </span>
            <div>
              <p className="font-sans text-[16px] font-[800] text-bold-ink">Kashan Iqbal</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-bold-ink-dim">
                AI engineer and full-stack developer. I build AI products and
                automation, and write about what actually happens when they
                hit production.
              </p>
              <Link
                href="/about"
                className="mt-3 inline-flex text-[13.5px] font-semibold text-bold-lime hover:opacity-80"
              >
                More about me →
              </Link>
            </div>
          </div>

          {/* prev / next */}
          {(newer || older) && (
            <nav aria-label="More posts" className="mt-8 grid gap-4 sm:grid-cols-2">
              {older ? (
                <Link
                  href={`/writing/${older.slug}`}
                  className="group rounded-sm border border-bold-line-strong bg-bold-bg-raised p-6 transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-bold-ink-dim">
                    ← Previous
                  </p>
                  <p className="mt-2 text-[15.5px] font-[800] leading-snug text-bold-ink transition-colors group-hover:text-bold-lime">
                    {older.title}
                  </p>
                </Link>
              ) : (
                <span />
              )}
              {newer ? (
                <Link
                  href={`/writing/${newer.slug}`}
                  className="group rounded-sm border border-bold-line-strong bg-bold-bg-raised p-6 text-right transition-transform duration-300 hover:-translate-y-1"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-bold-ink-dim">
                    Next →
                  </p>
                  <p className="mt-2 text-[15.5px] font-[800] leading-snug text-bold-ink transition-colors group-hover:text-bold-lime">
                    {newer.title}
                  </p>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </article>
      </main>
      <Footer theme="bold" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
