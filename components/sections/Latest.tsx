import Link from "next/link";
import type { FeedItem } from "@/lib/feed";
import { PLATFORMS } from "@/lib/feed";

function fmt(iso?: string) {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function FeedCard({ item }: { item: FeedItem }) {
  const isVideo = item.kind === "video";
  const external = item.url.startsWith("http");
  return (
    <a
      href={item.url}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="glass-panel group flex flex-col overflow-hidden transition-transform duration-500 hover:-translate-y-1"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-navy">
        {item.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.thumbnail}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <div className="gold-glow h-full w-full" />
        )}
        {isVideo && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-black/40 text-gold backdrop-blur transition-transform duration-300 group-hover:scale-110">
              ▶
            </span>
          </span>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-black/55 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink backdrop-blur">
          {item.platform}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-sans text-[17px] font-[800] leading-snug tracking-tight text-bold-ink transition-colors group-hover:text-bold-lime">
          {item.title}
        </h3>
        {item.excerpt && (
          <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-ink-soft">
            {item.excerpt}
          </p>
        )}
        {item.date && (
          <p className="mt-auto pt-4 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint">
            {fmt(item.date)}
          </p>
        )}
      </div>
    </a>
  );
}

function Empty({ label, href }: { label: string; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="glass-panel flex min-h-[220px] items-center justify-center p-8 text-center text-[14px] text-ink-soft transition-colors hover:text-gold"
    >
      {label} →
    </a>
  );
}

export default function Latest({
  videos,
  posts,
}: {
  videos: FeedItem[];
  posts: FeedItem[];
}) {
  return (
    <section className="relative bg-bg py-24 sm:py-32">
      <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16">
        {/* videos */}
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-bold-lime">
              Watch
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-sans font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              Latest videos
            </h2>
          </div>
          <Link
            href="/watch"
            className="hidden text-[14px] font-medium text-ink-soft transition-colors hover:text-gold sm:block"
          >
            All videos →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {videos.length > 0 ? (
            videos.slice(0, 3).map((v) => <FeedCard key={v.id} item={v} />)
          ) : (
            <Empty label="Watch on YouTube" href={PLATFORMS[0].href} />
          )}
        </div>

        {/* posts */}
        <div className="mt-24 flex items-end justify-between gap-6">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-bold-lime">
              Read
            </p>
            <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-sans font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              Latest writing
            </h2>
          </div>
          <Link
            href="/writing"
            className="hidden text-[14px] font-medium text-ink-soft transition-colors hover:text-gold sm:block"
          >
            All posts →
          </Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.length > 0 ? (
            posts.slice(0, 3).map((p) => <FeedCard key={p.id} item={p} />)
          ) : (
            <Empty label="Read on Medium" href={PLATFORMS[3].href} />
          )}
        </div>
      </div>
    </section>
  );
}
