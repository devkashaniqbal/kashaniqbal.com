import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import PostCover from "@/components/blog/PostCover";
import { NewsletterCard } from "@/components/Newsletter";
import { FeedCard } from "@/components/sections/Latest";
import { getSortedPosts, type BlogPost } from "@/lib/blog";
import { getExternalPosts, PLATFORMS } from "@/lib/feed";
import { EBOOKS } from "@/lib/ebooks";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on what I'm building — AI engineering, automation, and Shopify — plus ebooks, written from whatever broke or shipped that week.",
  alternates: { canonical: "/writing" },
};

export const revalidate = 3600;

const WRAP = "mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="rounded-full border border-hairline-strong px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-ink-soft"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function Featured({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className="glass-panel group grid overflow-hidden transition-transform duration-500 hover:-translate-y-1 lg:grid-cols-[1.1fr_1fr]"
    >
      <PostCover
        slug={post.slug}
        label="Latest"
        large
        className="min-h-[240px] lg:min-h-[400px]"
      />
      <div className="flex flex-col justify-center p-8 sm:p-12">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-gold">
          {formatDate(post.date)} · {post.readTime} read
        </p>
        <h2 className="mt-4 font-display text-[clamp(1.6rem,3vw,2.3rem)] font-extrabold leading-[1.1] tracking-tight text-ink transition-colors group-hover:text-gold">
          {post.title}
        </h2>
        <p className="mt-4 text-[15.5px] leading-relaxed text-ink-soft">
          {post.excerpt}
        </p>
        <div className="mt-6">
          <Tags tags={post.tags} />
        </div>
        <span className="mt-8 text-[14px] font-medium text-gold">
          Read the post →
        </span>
      </div>
    </Link>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className="glass-panel group flex flex-col overflow-hidden transition-transform duration-500 hover:-translate-y-1"
    >
      <PostCover slug={post.slug} className="aspect-[16/9] w-full" />
      <div className="flex flex-1 flex-col p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
          {formatDate(post.date)} · {post.readTime}
        </p>
        <h3 className="mt-3 font-display text-[19px] font-bold leading-snug tracking-tight text-ink transition-colors group-hover:text-gold">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-ink-soft">
          {post.excerpt}
        </p>
        <div className="mt-auto pt-5">
          <Tags tags={post.tags} />
        </div>
      </div>
    </Link>
  );
}

export default async function WritingIndex() {
  const posts = getSortedPosts();
  const [featured, ...rest] = posts;
  const external = await getExternalPosts(6);

  return (
    <>
      <Navbar />
      <main className="relative bg-bg pb-24 pt-36 sm:pt-40">
        <div
          aria-hidden
          className="gold-glow pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        />
        <div className={`${WRAP} relative`}>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
            Writing
          </p>
          <h1
            className="mt-4 max-w-[18ch] font-display font-extrabold leading-[1.02] tracking-[-0.03em] text-ink"
            style={{ fontSize: "clamp(2.4rem, 5.6vw, 4.4rem)" }}
          >
            What I&rsquo;m building,{" "}
            <span className="gold-text">written down.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-[16.5px] leading-relaxed text-ink-soft">
            No content calendar — I write when something ships, breaks, or
            teaches me something worth keeping. Longer breakdowns live in the
            ebooks below.
          </p>

          {featured && (
            <div className="mt-14">
              <Featured post={featured} />
            </div>
          )}

          {rest.length > 0 && (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          )}

          {/* newsletter */}
          <div className="mt-24">
            <NewsletterCard source="blog" />
          </div>

          {/* also on other platforms */}
          <div className="mt-28">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
                  Elsewhere
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-extrabold leading-tight tracking-tight text-ink">
                  Also on Medium
                </h2>
              </div>
              <a
                href={PLATFORMS[3].href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden text-[14px] font-medium text-ink-soft transition-colors hover:text-gold sm:block"
              >
                Follow on Medium →
              </a>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {external.length > 0 ? (
                external.map((p) => <FeedCard key={p.id} item={p} />)
              ) : (
                <a
                  href={PLATFORMS[3].href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel col-span-full flex min-h-[160px] items-center justify-center p-8 text-[14px] text-ink-soft transition-colors hover:text-gold"
                >
                  Read more on Medium →
                </a>
              )}
            </div>
          </div>

          {/* ebooks */}
          <div className="mt-28">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
              Ebooks
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,3.6vw,2.6rem)] font-extrabold leading-tight tracking-tight text-ink">
              Longer breakdowns, <span className="text-ink-soft">worth the read.</span>
            </h2>
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {EBOOKS.map((book) => (
                <a
                  key={book.slug}
                  href={book.href}
                  className="glass-panel group flex flex-col p-7 transition-transform duration-500 hover:-translate-y-1"
                >
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-[19px] font-bold tracking-tight text-ink transition-colors group-hover:text-gold">
                      {book.title}
                    </h3>
                    <span
                      className="shrink-0 rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-navy-deep"
                      style={{
                        background:
                          "linear-gradient(135deg, #e8c98a, #d4af6a 60%, #a3854f)",
                      }}
                    >
                      {book.price}
                    </span>
                  </div>
                  <p className="mt-3 flex-1 text-[14.5px] leading-relaxed text-ink-soft">
                    {book.description}
                  </p>
                  <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-faint">
                    {book.pages} pages
                  </p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
