import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import { AgencyFinalCTA } from "@/components/sections/Agency";
import { CASE_STUDIES } from "@/lib/content";
import { SERVICES } from "@/lib/services";
import ServiceIcon from "@/components/ServiceIcon";
import Testimonials from "@/components/Testimonials";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) return {};
  return {
    title: `${study.name} — Case Study`,
    description: study.description,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((c) => c.slug === slug);
  if (!study) notFound();

  const WRAP = "mx-auto w-full max-w-[1120px] px-6 sm:px-10 lg:px-16";
  const usedServices = SERVICES.filter((x) => x.related.includes(study.slug));
  const startHref = usedServices[0] ? `/start?service=${usedServices[0].slug}` : "/start";
  const idx = CASE_STUDIES.findIndex((c) => c.slug === study.slug);
  const next = CASE_STUDIES[(idx + 1) % CASE_STUDIES.length];

  return (
    <>
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg">
        <section className="relative overflow-hidden border-b border-bold-line pb-16 pt-40 sm:pb-20 sm:pt-48">
          <div className={WRAP}>
            <Link
              href="/#work"
              className="text-[13px] font-semibold uppercase tracking-wide text-bold-ink-dim hover:text-bold-lime"
            >
              ← All work
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="text-[13px] font-semibold uppercase tracking-wide text-bold-lime">
                {study.category}
              </span>
              <span className="text-[13px] text-bold-ink-dim">{study.index}</span>
            </div>

            <h1 className="mt-4 font-sans text-[clamp(2.6rem,6.5vw,5rem)] font-[800] leading-[0.95] tracking-[-0.045em] text-bold-ink">
              {study.name}
            </h1>

            <p className="mt-6 max-w-[62ch] text-[17px] leading-relaxed text-bold-ink-dim">
              {study.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              {study.url && (
                <a
                  href={study.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[50px] items-center rounded-full bg-bold-signal px-7 text-[14.5px] font-semibold text-bold-ink transition-colors hover:bg-bold-signal-soft"
                >
                  Visit live site →
                </a>
              )}
              <Link
                href={startHref}
                className="inline-flex h-[50px] items-center rounded-full border border-bold-line-strong px-7 text-[14.5px] font-semibold text-bold-ink transition-colors hover:border-bold-lime hover:text-bold-lime"
              >
                Build something like this
              </Link>
            </div>
          </div>
        </section>

        {study.image && (
          <section className="border-b border-bold-line bg-bold-bg-raised py-14">
            <div className={WRAP}>
              <div className="relative aspect-[16/10] overflow-hidden rounded-sm border border-bold-line-strong">
                <Image src={study.image} alt={study.name} fill className="object-cover object-top" />
              </div>
            </div>
          </section>
        )}

        <section className="border-b border-bold-line py-16 sm:py-20">
          <div className={`${WRAP} grid grid-cols-1 gap-14 lg:grid-cols-[1fr_0.7fr]`}>
            <div>
              <h2 className="font-sans text-[22px] font-[800] uppercase tracking-tight text-bold-ink">
                What it does
              </h2>
              {study.highlights ? (
                <ul className="mt-6 space-y-4">
                  {study.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-3 text-[15px] leading-relaxed text-bold-ink-dim">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-bold-lime" />
                      {h}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 max-w-[58ch] text-[15px] leading-relaxed text-bold-ink-dim">
                  {study.description}
                </p>
              )}
            </div>

            <div>
              <h2 className="font-sans text-[22px] font-[800] uppercase tracking-tight text-bold-ink">
                Result
              </h2>
              <p className="mt-4 font-sans text-[2.2rem] font-[900] leading-none text-bold-ink">
                {study.metric}
              </p>
              <p className="mt-2 max-w-[34ch] text-[14px] text-bold-ink-dim">{study.metricLabel}</p>

              <h2 className="mt-10 font-sans text-[22px] font-[800] uppercase tracking-tight text-bold-ink">
                Stack
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {study.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-bold-line-strong px-3 py-1.5 text-[12.5px] font-medium text-bold-ink-dim"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {usedServices.length > 0 && (
                <>
                  <h2 className="mt-10 font-sans text-[22px] font-[800] uppercase tracking-tight text-bold-ink">
                    Services used
                  </h2>
                  <div className="mt-4 flex flex-col gap-2.5">
                    {usedServices.map((x) => (
                      <Link
                        key={x.slug}
                        href={`/services/${x.slug}`}
                        className="group flex items-center gap-3 rounded-xl border border-bold-line-strong px-4 py-3 transition-colors hover:border-bold-signal-soft"
                      >
                        <span className="text-bold-signal-soft">
                          <ServiceIcon name={x.icon} size={18} />
                        </span>
                        <span className="flex-1 text-[14px] font-medium text-bold-ink">{x.name}</span>
                        <span className="text-[12.5px] text-bold-ink-dim group-hover:text-bold-lime">
                          from {x.startingAt} →
                        </span>
                      </Link>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </section>

        <Testimonials caseStudy={study.slug} title="What the client says" />

        <section className="border-b border-bold-line py-14">
          <div className={`${WRAP} flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between`}>
            <Link href={`/work/${next.slug}`} className="group">
              <span className="font-mono text-[11.5px] uppercase tracking-[0.28em] text-bold-ink-dim">
                Next case study
              </span>
              <span className="mt-2 block font-sans text-[clamp(1.6rem,3vw,2.4rem)] font-[800] tracking-[-0.03em] text-bold-ink transition-colors group-hover:text-bold-lime">
                {next.name} →
              </span>
            </Link>
            <Link
              href={startHref}
              className="inline-flex h-[52px] w-fit items-center rounded-full bg-bold-signal px-7 text-[14.5px] font-semibold text-bold-ink transition-colors hover:bg-bold-signal-soft"
            >
              Start a similar project
            </Link>
          </div>
        </section>

        <AgencyFinalCTA />
      </main>
      <Footer theme="bold" />
    </>
  );
}
