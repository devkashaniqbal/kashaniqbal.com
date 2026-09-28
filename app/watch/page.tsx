import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { FeedCard } from "@/components/sections/Latest";
import { getVideos, PLATFORMS } from "@/lib/feed";

export const metadata: Metadata = {
  title: "Watch",
  description:
    "Videos on building AI products, automation and full-stack apps — every build, mistake and lesson.",
  alternates: { canonical: "/watch" },
};

export const revalidate = 3600;

export default async function WatchPage() {
  const videos = await getVideos(24);

  return (
    <>
      <Navbar />
      <main className="relative min-h-screen bg-bg pb-24 pt-40">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
            Watch
          </p>
          <h1 className="mt-3 font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-extrabold leading-[1.02] tracking-tight text-ink">
            Building AI, on camera.
          </h1>
          <p className="mt-5 max-w-[52ch] text-[16.5px] leading-relaxed text-ink-soft">
            Every build, mistake and lesson — across YouTube, Instagram and more.
          </p>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {videos.length > 0 ? (
              videos.map((v) => <FeedCard key={v.id} item={v} />)
            ) : (
              <a
                href={PLATFORMS[0].href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel col-span-full flex min-h-[220px] items-center justify-center p-8 text-[14px] text-ink-soft transition-colors hover:text-gold"
              >
                Watch on YouTube →
              </a>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
