import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import PostCover from "@/components/blog/PostCover";
import { NewsletterCard } from "@/components/Newsletter";
import { FeedCard } from "@/components/sections/Latest";
import { getSortedPosts, type BlogPost } from "@/lib/blog";
import { getExternalPosts, PLATFORMS } from "@/lib/feed";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes on what I'm building — AI engineering, automation, and Shopify — written from whatever broke or shipped that week.",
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
          className="rounded-full border border-bold-line-strong px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-bold-ink-dim"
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
      className="group grid overflow-hidden rounded-sm border border-bold-line-strong bg-bold-bg-raised transition-transform duration-300 hover:-translate-y-1 lg:grid-cols-[1.1fr_1fr]"
    >
      <PostCover
        slug={post.slug}
        label="Latest"
        large
        className="min-h-[240px] lg:min-h-[400px]"
      />
      <div className="flex flex-col justify-center p-8 sm:p-12">
        <p className="text-[12.5px] font-semibold uppercase tracking-wide text-bold-lime">
          {formatDate(post.date)} · {post.readTime} read
        </p>
        <h2 className="mt-4 font-sans text-[clamp(1.5rem,3vw,2.1rem)] font-[800] uppercase leading-[1.05] tracking-tight text-bold-ink transition-colors group-hover:text-bold-lime">
          {post.title}
        </h2>
        <p className="mt-4 text-[15px] leading-relaxed text-bold-ink-dim">{post.excerpt}</p>
        <div className="mt-6">
          <Tags tags={post.tags} />
        </div>
        <span className="mt-8 text-[14px] font-semibold text-bold-lime">Read the post →</span>
      </div>
    </Link>
  );
}

function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/writing/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-sm border border-bold-line-strong bg-bold-bg-raised transition-transform duration-300 hover:-translate-y-1"
    >
      <PostCover slug={post.slug} className="aspect-[16/9] w-full" />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11.5px] font-semibold uppercase tracking-wide text-bold-ink-dim">
          {formatDate(post.date)} · {post.readTime}
        </p>
        <h3 className="mt-3 font-sans text-[18px] font-[800] leading-snug tracking-tight text-bold-ink transition-colors group-hover:text-bold-lime">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-bold-ink-dim">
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
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg pb-24 pt-40 sm:pt-48">
        <div className={`${WRAP} relative`}>
          <h1 className="max-w-[18ch] font-sans text-[clamp(2.4rem,5.5vw,4.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
            What I&rsquo;m building, <span className="text-bold-signal">written down.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-[16.5px] leading-relaxed text-bold-ink-dim">
            No content calendar — I write when something ships, breaks, or
            teaches me something worth keeping.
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
                <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
                  Elsewhere
                </p>
                <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-[900] uppercase leading-[1.02] tracking-tight text-bold-ink">
                  Also on Medium
                </h2>
              </div>
              <a
                href={PLATFORMS[3].href}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden text-[14px] font-semibold text-bold-ink-dim transition-colors hover:text-bold-lime sm:block"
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
                  className="col-span-full flex min-h-[160px] items-center justify-center rounded-sm border border-bold-line-strong bg-bold-bg-raised p-8 text-[14px] text-bold-ink-dim transition-colors hover:text-bold-lime"
                >
                  Read more on Medium →
                </a>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer theme="bold" />
    </>
  );
}
