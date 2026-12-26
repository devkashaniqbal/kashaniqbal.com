import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import BriefForm from "@/components/BriefForm";

export const metadata: Metadata = {
  title: "Start a project",
  description:
    "Tell me what you're building. Share a short brief, then book a free 30-minute call. AI agents, automation, SaaS, mobile apps and more, for clients worldwide.",
  alternates: { canonical: "/start" },
};

const WRAP = "mx-auto w-full max-w-[1100px] px-6 sm:px-10 lg:px-16";

const POINTS = [
  "Reply within one business day",
  "Free 30-minute discovery call",
  "Fixed-scope proposal with a clear price",
  "NDA on request, before we talk details",
];

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;

  return (
    <>
      <Navbar theme="bold" />
      <main className="relative overflow-hidden bg-bold-bg pb-24 pt-36 sm:pt-44">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-[0.18] blur-[140px]"
          style={{ background: "radial-gradient(circle, #a3203f 0%, transparent 70%)" }}
          aria-hidden
        />
        <div className={`relative ${WRAP}`}>
          <p className="flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.28em] text-bold-ink-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-bold-signal-soft" />
            Start a project
          </p>
          <h1 className="mt-6 font-sans text-[clamp(2.6rem,6.5vw,5.2rem)] font-[800] leading-[0.95] tracking-[-0.045em] text-bold-ink">
            Let&rsquo;s build{" "}
            <span className="font-display font-[500] italic tracking-[-0.03em] text-bold-signal-soft">something</span>{" "}
            real.
          </h1>
          <p className="mt-6 max-w-[56ch] text-[17px] leading-relaxed text-bold-ink-dim">
            Two minutes. Tell me what you need and roughly what you have to spend, then pick a time to talk.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {POINTS.map((p) => (
              <li key={p} className="flex items-start gap-2.5 text-[13.5px] text-bold-ink-dim">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bold-lime" />
                {p}
              </li>
            ))}
          </ul>

          <div className="mt-12">
            <BriefForm initialService={service} />
          </div>
        </div>
      </main>
      <Footer theme="bold" />
    </>
  );
}
