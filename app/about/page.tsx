import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import PageHeader from "@/components/PageHeader";
import Icon from "@/components/Icon";
import { NewsletterCard } from "@/components/Newsletter";
import {
  PressStrip,
  FollowBand,
  BookCTA,
} from "@/components/sections/HomeSections";
import { ABOUT } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kashan Iqbal — AI engineer and full-stack developer building AI products, automation systems, and Shopify stores, and sharing it all in public.",
  alternates: { canonical: "/about" },
};

const WRAP = "mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16";

const DISCIPLINES = [
  {
    field: "AI Engineering",
    proof: "Production LLM systems, agents, and evals — shipped, not demoed.",
    icon: "spark",
  },
  {
    field: "Full-Stack Development",
    proof: "Next.js and TypeScript products, from first schema to deploy.",
    icon: "code",
  },
  {
    field: "Automation",
    proof: "Operations that run themselves for six- and seven-figure businesses.",
    icon: "bolt",
  },
  {
    field: "Content",
    proof: "Videos, build logs and postmortems on what shipped, and what broke.",
    icon: "play",
  },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="relative bg-bg">
        <PageHeader
          eyebrow="About"
          title="Engineer by trade."
          accent="Creator by habit."
        >
          <p>{ABOUT.line}</p>
        </PageHeader>

        {/* story */}
        <section className="py-20 sm:py-28">
          <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
            <div className="glass-panel relative aspect-[4/5] overflow-hidden">
              <Image
                src="/gallery/kashan-iqbal-editorial-portrait.jpg"
                alt={`${ABOUT.name} — editorial portrait`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-transparent" />
            </div>

            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
                The short version
              </p>
              <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight tracking-tight text-ink">
                I build it, then I show you how.
              </h2>
              <p className="mt-5 text-[16.5px] leading-relaxed text-ink-soft">
                I&rsquo;m {ABOUT.name} — an AI engineer and full-stack developer.
                By day I ship AI products and automation for real businesses.
                The rest of the time I&rsquo;m documenting it — videos on
                YouTube and Instagram, posts here and on Medium — including
                the parts that break.
              </p>

              <ul className="mt-8 space-y-3">
                {ABOUT.inclusions.map((i) => (
                  <li key={i} className="flex gap-3 text-[15px] text-ink-soft">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                    {i}
                  </li>
                ))}
              </ul>

              <dl className="glass-panel mt-10 grid grid-cols-3 divide-x divide-hairline" style={{ borderRadius: 18 }}>
                {ABOUT.stats.map((s) => (
                  <div key={s.label} className="px-5 py-5">
                    <dd className="font-display text-[26px] font-extrabold leading-none tracking-tight text-ink">
                      {s.value}
                    </dd>
                    <dt className="mt-2 text-[11.5px] leading-snug text-ink-soft">
                      {s.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* disciplines */}
        <section className="pb-20 sm:pb-28">
          <div className={WRAP}>
            <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
              What I do
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight tracking-tight text-ink">
              Four things, done properly.
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DISCIPLINES.map((d) => (
                <article
                  key={d.field}
                  className="glass-panel group p-7 transition-transform duration-500 hover:-translate-y-1"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-[13px] border border-gold-dim bg-gold-dim/30 text-gold">
                    <Icon name={d.icon} size={20} />
                  </span>
                  <h3 className="mt-6 font-display text-[18px] font-bold text-ink">
                    {d.field}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
                    {d.proof}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* banner — shown whole at its native 4:1, never cropped or overlaid */}
        <section className="pb-24 sm:pb-32">
          <div className={WRAP}>
            <div className="relative aspect-[4/1] w-full overflow-hidden rounded-[22px] border border-hairline-strong">
              <Image
                src="/gallery/kashan-iqbal-banner.png"
                alt={`${ABOUT.name} — turning ideas into reality: AI, Blockchain, SaaS`}
                fill
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <PressStrip />

        <section className="py-24 sm:py-28">
          <div className={WRAP}>
            <NewsletterCard source="about" />
          </div>
        </section>

        <FollowBand />
        <BookCTA />
      </main>
      <Footer />
    </>
  );
}
