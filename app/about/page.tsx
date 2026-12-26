import type { Metadata } from "next";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import Icon from "@/components/Icon";
import { NewsletterCard } from "@/components/Newsletter";
import { AgencyPress, AgencyFinalCTA } from "@/components/sections/Agency";
import { ABOUT } from "@/lib/content";
import { PLATFORMS } from "@/lib/feed";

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
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg">
        <section className="relative border-b border-bold-line pb-16 pt-40 sm:pb-20 sm:pt-48">
          <div className={WRAP}>
            <h1 className="font-sans text-[clamp(2.4rem,5.5vw,4.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              Engineer by trade. <span className="text-bold-signal">Creator by habit.</span>
            </h1>
            <p className="mt-6 max-w-[58ch] text-[16.5px] leading-relaxed text-bold-ink-dim">
              {ABOUT.line}
            </p>
          </div>
        </section>

        {/* story */}
        <section className="py-20 sm:py-28">
          <div className={`${WRAP} grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20`}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm border border-bold-line-strong">
              <Image
                src="/gallery/kashan-iqbal-editorial-portrait.jpg"
                alt={`${ABOUT.name} — editorial portrait`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bold-bg/60 via-transparent to-transparent" />
            </div>

            <div>
              <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
                The short version
              </p>
              <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-[900] uppercase leading-[1.02] tracking-tight text-bold-ink">
                I build it, then I show you how.
              </h2>
              <p className="mt-5 text-[16px] leading-relaxed text-bold-ink-dim">
                I&rsquo;m {ABOUT.name} — an AI engineer and full-stack developer.
                By day I ship AI products and automation for real businesses.
                The rest of the time I&rsquo;m documenting it — videos on
                YouTube and Instagram, posts here and on Medium — including
                the parts that break.
              </p>

              <ul className="mt-8 space-y-3">
                {ABOUT.inclusions.map((i) => (
                  <li key={i} className="flex gap-3 text-[15px] text-bold-ink-dim">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bold-lime" />
                    {i}
                  </li>
                ))}
              </ul>

              <dl className="mt-10 grid grid-cols-3 divide-x divide-bold-line-strong rounded-sm border border-bold-line-strong bg-bold-bg-raised">
                {ABOUT.stats.map((s) => (
                  <div key={s.label} className="px-5 py-5">
                    <dd className="font-sans text-[24px] font-[900] leading-none tracking-tight text-bold-ink">
                      {s.value}
                    </dd>
                    <dt className="mt-2 text-[11.5px] leading-snug text-bold-ink-dim">
                      {s.label}
                    </dt>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* disciplines */}
        <section className="border-t border-bold-line bg-bold-bg-raised pb-20 pt-20 sm:pb-28 sm:pt-28">
          <div className={WRAP}>
            <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
              What I do
            </p>
            <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-[900] uppercase leading-[1.02] tracking-tight text-bold-ink">
              Four things, done properly.
            </h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {DISCIPLINES.map((d) => (
                <article
                  key={d.field}
                  className="group rounded-sm border border-bold-line-strong bg-bold-bg p-7 transition-transform duration-300 hover:-translate-y-1"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-[13px] border border-bold-line-strong bg-bold-signal/10 text-bold-signal">
                    <Icon name={d.icon} size={20} />
                  </span>
                  <h3 className="mt-6 font-sans text-[17px] font-[800] uppercase tracking-tight text-bold-ink">
                    {d.field}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-bold-ink-dim">{d.proof}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* banner — shown whole, never cropped or overlaid */}
        <section className="border-t border-bold-line py-20 sm:py-28">
          <div className={WRAP}>
            <div className="relative aspect-[4/1] w-full overflow-hidden rounded-sm border border-bold-line-strong">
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

        <AgencyPress />

        {/* find me */}
        <section className="border-t border-bold-line bg-bold-bg-raised py-20 sm:py-28">
          <div className={WRAP}>
            <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
              Follow along
            </p>
            <h2 className="mt-3 font-sans text-[clamp(1.8rem,3.6vw,2.6rem)] font-[900] uppercase leading-[1.02] tracking-tight text-bold-ink">
              New videos and posts, every week.
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
              {PLATFORMS.map((p) => (
                <li key={p.key}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col items-center justify-center gap-3 rounded-sm border border-bold-line-strong bg-bold-bg px-4 py-8 text-center transition-transform duration-300 hover:-translate-y-1"
                  >
                    <span className="h-2 w-2 rounded-full bg-bold-lime" />
                    <span className="font-sans text-[14px] font-[800] uppercase tracking-tight text-bold-ink transition-colors group-hover:text-bold-lime">
                      {p.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-24 sm:py-28">
          <div className={WRAP}>
            <NewsletterCard source="about" />
          </div>
        </section>

        <AgencyFinalCTA />
      </main>
      <Footer theme="bold" />
    </>
  );
}
