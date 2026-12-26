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
      <Navbar theme="bold" />
      <main className="relative min-h-screen bg-bold-bg pb-24 pt-40 sm:pt-48">
        <div className="mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16">
          <h1 className="font-sans text-[clamp(2.4rem,5.5vw,4.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
            Building AI, <span className="text-bold-signal">on camera.</span>
          </h1>
          <p className="mt-6 max-w-[52ch] text-[16.5px] leading-relaxed text-bold-ink-dim">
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
                className="col-span-full flex min-h-[220px] items-center justify-center rounded-sm border border-bold-line-strong bg-bold-bg-raised p-8 text-[14px] text-bold-ink-dim transition-colors hover:text-bold-lime"
              >
                Watch on YouTube →
              </a>
            )}
          </div>
        </div>
      </main>
      <Footer theme="bold" />
    </>
  );
}
