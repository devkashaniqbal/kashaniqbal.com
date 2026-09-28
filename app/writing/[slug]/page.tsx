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
      <Navbar />
      <main className="relative bg-bg pb-24">
        {/* header */}
        <header className="relative isolate overflow-hidden pt-36 sm:pt-40">
          <PostCover
            slug={post.slug}
            className="absolute inset-0 -z-10 opacity-60"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-bg/40 via-bg/70 to-bg" />
          <div className="mx-auto w-full max-w-[820px] px-6 pb-14 sm:px-10">
            <Link
              href="/writing"
              className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-soft transition-colors hover:text-gold"
            >
              ← Writing
            </Link>

            <div className="mt-8 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-gold-dim bg-gold-dim/30 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-gold"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1
              className="mt-5 font-display font-extrabold leading-[1.06] tracking-[-0.03em] text-ink"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.7rem)" }}
            >
              {post.title}
            </h1>

            <div className="mt-8 flex items-center gap-4">
              <span className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full border border-hairline-strong bg-navy">
                <Image
                  src="/portrait.png"
                  alt=""
                  fill
                  sizes="44px"
                  className="object-cover object-top"
                />
              </span>
              <div className="leading-tight">
                <p className="text-[14.5px] font-semibold text-ink">Kashan Iqbal</p>
                <p className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink-soft">
                  {formatDate(post.date)} · {post.readTime} read
                </p>
              </div>
            </div>
          </div>
        </header>

        <article className="mx-auto w-full max-w-[820px] px-6 sm:px-10">
          <div className="border-t border-hairline pt-12">
            <div className="max-w-[68ch]">
              {lead && (
                <p className="mb-8 font-display text-[clamp(1.2rem,2.2vw,1.45rem)] font-semibold leading-[1.55] tracking-tight text-ink">
                  {lead}
                </p>
              )}
              {restParas.map((para, i) => (
                <p
                  key={i}
                  className="mb-7 text-[17.5px] leading-[1.85] text-[#b9bece] last:mb-0"
                >
                  {para}
                </p>
              ))}
            </div>
          </div>

          {/* share */}
          <div className="mt-14 flex flex-wrap items-center gap-3 border-t border-hairline pt-8">
            <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink-faint">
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
                className="rounded-full border border-hairline-strong px-4 py-1.5 text-[13px] text-ink-soft transition-colors hover:border-gold-soft hover:text-gold"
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
          <div className="glass-panel mt-8 flex items-start gap-5 p-6 sm:p-7">
            <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-hairline-strong bg-navy">
              <Image
                src="/portrait.png"
                alt="Kashan Iqbal"
                fill
                sizes="64px"
                className="object-cover object-top"
              />
            </span>
            <div>
              <p className="font-display text-[17px] font-bold text-ink">Kashan Iqbal</p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
                AI engineer and full-stack developer. I build AI products and
                automation, and write about what actually happens when they
                hit production.
              </p>
              <Link
                href="/about"
                className="mt-3 inline-flex text-[13.5px] font-medium text-gold hover:opacity-80"
              >
                More about me →
              </Link>
            </div>
          </div>

          {/* prev / next */}
          {(newer || older) && (
            <nav
              aria-label="More posts"
              className="mt-8 grid gap-4 sm:grid-cols-2"
            >
              {older ? (
                <Link
                  href={`/writing/${older.slug}`}
                  className="glass-panel group p-6 transition-transform duration-500 hover:-translate-y-1"
                  style={{ borderRadius: 18 }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                    ← Previous
                  </p>
                  <p className="mt-2 font-display text-[16px] font-bold leading-snug text-ink transition-colors group-hover:text-gold">
                    {older.title}
                  </p>
                </Link>
              ) : (
                <span />
              )}
              {newer ? (
                <Link
                  href={`/writing/${newer.slug}`}
                  className="glass-panel group p-6 text-right transition-transform duration-500 hover:-translate-y-1"
                  style={{ borderRadius: 18 }}
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                    Next →
                  </p>
                  <p className="mt-2 font-display text-[16px] font-bold leading-snug text-ink transition-colors group-hover:text-gold">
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
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
