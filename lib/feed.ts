/**
 * Content feed — videos and posts published on other platforms.
 *
 * Two sources are merged:
 *  1. FEATURED — hand-picked items you edit below (pinned first).
 *  2. RSS      — latest YouTube uploads + Medium posts, pulled at request
 *                time and cached for an hour, so new content appears
 *                without touching code.
 *
 * Every fetch fails soft: if a feed is down the page still renders.
 */

export type FeedItem = {
  id: string;
  kind: "video" | "post";
  platform: string;
  title: string;
  url: string;
  thumbnail?: string;
  /** ISO date */
  date?: string;
  excerpt?: string;
  featured?: boolean;
};

/* ————— 1. hand-picked / pinned items ————— */
// Add anything here — TikTok, Instagram Reels, dev.to, Substack, LinkedIn…
// Example:
// { id: "ig-1", kind: "video", platform: "Instagram", title: "…",
//   url: "https://www.instagram.com/reel/…", thumbnail: "/feed/ig-1.jpg",
//   date: "2026-09-01", featured: true },
export const FEATURED: FeedItem[] = [];

/* ————— 2. RSS sources ————— */
const YOUTUBE_HANDLE = "devkashaniqbal";
/** Optional: paste your UC… channel id to skip the lookup. */
const YOUTUBE_CHANNEL_ID: string | null = null;
const MEDIUM_HANDLE = "kashaniqbal";

const REVALIDATE = 3600;
const UA = "Mozilla/5.0 (compatible; kashaniqbal.com feed)";

const ENTITIES: Record<string, string> = {
  "&amp;": "&",
  "&lt;": "<",
  "&gt;": ">",
  "&quot;": '"',
  "&#39;": "'",
  "&apos;": "'",
};

function decode(s: string) {
  return s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&(amp|lt|gt|quot|apos|#39);/g, (m) => ENTITIES[m] ?? m)
    .trim();
}

function tag(block: string, name: string) {
  const m = block.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : "";
}

async function fetchText(url: string, headers?: Record<string, string>) {
  const res = await fetch(url, {
    headers: { "User-Agent": UA, ...headers },
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) throw new Error(`${url} → ${res.status}`);
  return res.text();
}

async function resolveChannelId(): Promise<string | null> {
  if (YOUTUBE_CHANNEL_ID) return YOUTUBE_CHANNEL_ID;
  try {
    const html = await fetchText(`https://www.youtube.com/@${YOUTUBE_HANDLE}`, {
      "Accept-Language": "en-US,en;q=0.9",
    });
    const m =
      html.match(/feeds\/videos\.xml\?channel_id=(UC[\w-]{22})/) ??
      html.match(/"channelId":"(UC[\w-]{22})"/);
    return m ? m[1] : null;
  } catch {
    return null;
  }
}

export async function getYouTubeVideos(limit = 12): Promise<FeedItem[]> {
  try {
    const id = await resolveChannelId();
    if (!id) return [];
    const xml = await fetchText(
      `https://www.youtube.com/feeds/videos.xml?channel_id=${id}`
    );
    return xml
      .split("<entry>")
      .slice(1, limit + 1)
      .map((entry) => {
        const vid = tag(entry, "yt:videoId");
        return {
          id: `yt-${vid}`,
          kind: "video" as const,
          platform: "YouTube",
          title: tag(entry, "title"),
          url: `https://www.youtube.com/watch?v=${vid}`,
          thumbnail: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
          date: tag(entry, "published"),
        };
      })
      .filter((v) => v.title);
  } catch {
    return [];
  }
}

export async function getMediumPosts(limit = 12): Promise<FeedItem[]> {
  try {
    const xml = await fetchText(`https://medium.com/feed/@${MEDIUM_HANDLE}`);
    return xml
      .split("<item>")
      .slice(1, limit + 1)
      .map((item) => {
        const link = tag(item, "link").split("?")[0];
        const html = tag(item, "content:encoded");
        const img = html.match(/<img[^>]+src="([^"]+)"/)?.[1];
        const text = html
          .replace(/<figure[\s\S]*?<\/figure>/g, "")
          .replace(/<[^>]+>/g, " ")
          .replace(/\s+/g, " ")
          .trim();
        const pub = tag(item, "pubDate");
        return {
          id: `md-${link}`,
          kind: "post" as const,
          platform: "Medium",
          title: tag(item, "title"),
          url: link,
          thumbnail: img,
          date: pub ? new Date(pub).toISOString() : undefined,
          excerpt: text.length > 160 ? `${text.slice(0, 157)}…` : text,
        };
      })
      .filter((p) => p.title && p.url);
  } catch {
    return [];
  }
}

/* ————— merged views ————— */
function byDateDesc(a: FeedItem, b: FeedItem) {
  return (b.date ?? "").localeCompare(a.date ?? "");
}

function merge(kind: FeedItem["kind"], fetched: FeedItem[]) {
  const pinned = FEATURED.filter((i) => i.kind === kind);
  const seen = new Set(pinned.map((i) => i.url));
  const rest = fetched.filter((i) => !seen.has(i.url)).sort(byDateDesc);
  return [
    ...pinned.map((i) => ({ ...i, featured: true })).sort(byDateDesc),
    ...rest,
  ];
}

export async function getVideos(limit = 12) {
  return merge("video", await getYouTubeVideos(limit)).slice(0, limit);
}

export async function getExternalPosts(limit = 12) {
  return merge("post", await getMediumPosts(limit)).slice(0, limit);
}

/* ————— platforms shown in the hero + footer ————— */
export const PLATFORMS = [
  { key: "youtube", label: "YouTube", href: "https://www.youtube.com/@devkashaniqbal" },
  { key: "instagram", label: "Instagram", href: "https://www.instagram.com/whynot.kashan" },
  { key: "x", label: "X", href: "https://x.com/mkashaniqbaldev" },
  { key: "medium", label: "Medium", href: "https://medium.com/@kashaniqbal" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/kashan-zafar-2b4909397" },
  { key: "github", label: "GitHub", href: "https://github.com/devkashaniqbal" },
] as const;
