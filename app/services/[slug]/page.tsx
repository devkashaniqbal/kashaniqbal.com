import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import ServiceIcon from "@/components/ServiceIcon";
import Testimonials from "@/components/Testimonials";
import { SERVICES, SERVICE_CATEGORIES, PROCESS, getService } from "@/lib/services";
import { CASE_STUDIES } from "@/lib/content";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.name} Services, from ${s.startingAt}`,
    description: `${s.tagline} ${s.description}`.slice(0, 300),
    alternates: { canonical: `/services/${s.slug}` },
  };
}

const WRAP = "mx-auto w-full max-w-[1240px] px-6 sm:px-10 lg:px-16";
const EYEBROW = "font-mono text-[11.5px] uppercase tracking-[0.28em]";
const H2 = "font-sans text-[clamp(1.8rem,3.6vw,2.8rem)] font-[800] leading-[1.02] tracking-[-0.03em] text-bold-ink";

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const category = SERVICE_CATEGORIES.find((c) => c.id === s.category);
  const work = s.related
    .map((r) => CASE_STUDIES.find((c) => c.slug === r))
    .filter((c): c is (typeof CASE_STUDIES)[number] => !!c);
  const others = SERVICES.filter((x) => x.category === s.category && x.slug !== s.slug).slice(0, 3);
  const startHref = `/start?service=${s.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: s.name,
        description: s.description,
        serviceType: s.name,
        areaServed: "Worldwide",
        url: `https://kashaniqbal.com/services/${s.slug}`,
        provider: { "@id": "https://kashaniqbal.com/#person" },
        offers: {
          "@type": "Offer",
          priceCurrency: "USD",
          price: s.startingAt.replace(/[^0-9.]/g, ""),
          description: `Starting at ${s.startingAt}`,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg">
        {/* hero */}
        <section className="relative overflow-hidden border-b border-bold-line pb-16 pt-36 sm:pb-24 sm:pt-44">
          <div
            className="pointer-events-none absolute right-[-10%] top-[-10%] h-[620px] w-[620px] rounded-full opacity-[0.2] blur-[140px]"
            style={{ background: "radial-gradient(circle, #a3203f 0%, transparent 70%)" }}
            aria-hidden
          />
          <div className={`relative ${WRAP}`}>
            <nav className={`${EYEBROW} flex flex-wrap items-center gap-2 text-bold-ink-dim`}>
              <Link href="/services" className="hover:text-bold-ink">
                Services
              </Link>
              <span>/</span>
              <span className="text-bold-lime">{category?.label}</span>
            </nav>

            <div className="mt-10 grid gap-12 lg:grid-cols-[1.4fr_0.8fr] lg:items-end">
              <div>
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-bold-line-strong bg-bold-bg-raised text-bold-signal-soft">
                  <ServiceIcon name={s.icon} size={26} />
                </span>
                <h1 className="mt-7 font-sans text-[clamp(2.6rem,6.2vw,5rem)] font-[800] leading-[0.95] tracking-[-0.045em] text-bold-ink">
                  {s.name}
                </h1>
                <p className="mt-6 max-w-[34ch] font-display text-[clamp(1.3rem,2.4vw,1.75rem)] italic leading-snug text-bold-signal-soft">
                  {s.tagline}
                </p>
                <p className="mt-6 max-w-[60ch] text-[16.5px] leading-relaxed text-bold-ink-dim">{s.description}</p>
              </div>

              <aside className="rounded-3xl border border-bold-line-strong bg-bold-bg-raised p-7 sm:p-8">
                <p className={`${EYEBROW} text-bold-ink-dim`}>Starting at</p>
                <p className="mt-2 font-sans text-[3rem] font-[800] leading-none tracking-[-0.04em] text-bold-ink">
                  {s.startingAt}
                </p>
                <p className="mt-3 text-[14px] text-bold-ink-dim">Typical timeline · {s.timeline}</p>
                <Link
                  href={startHref}
                  className="mt-7 flex h-[54px] items-center justify-center gap-2 rounded-full bg-bold-signal text-[15px] font-semibold text-bold-ink shadow-[0_18px_50px_-12px_rgba(163,32,63,0.8)] transition-transform hover:-translate-y-0.5"
                >
                  Start this project <ArrowUpRight size={17} />
                </Link>
                <p className="mt-4 text-center text-[12.5px] leading-relaxed text-bold-ink-dim">
                  Fixed-scope quote after a free call. No surprises.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* problems */}
        <section className="border-b border-bold-line py-20 sm:py-24">
          <div className={WRAP}>
            <p className={`${EYEBROW} text-bold-lime`}>Sound familiar?</p>
            <h2 className={`${H2} mt-3`}>The problems this solves</h2>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {s.problems.map((p, i) => (
                <div key={p} className="rounded-2xl border border-bold-line-strong bg-bold-bg-raised p-7">
                  <span className="font-mono text-[12px] text-bold-signal-soft">0{i + 1}</span>
                  <p className="mt-4 text-[17px] font-medium leading-snug text-bold-ink">{p}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* deliverables + fit */}
        <section className="border-b border-bold-line bg-bold-bg-raised py-20 sm:py-24">
          <div className={`${WRAP} grid gap-14 lg:grid-cols-2`}>
            <div>
              <p className={`${EYEBROW} text-bold-lime`}>What you get</p>
              <h2 className={`${H2} mt-3`}>Deliverables</h2>
              <ul className="mt-9 space-y-4">
                {s.deliverables.map((d) => (
                  <li key={d} className="flex items-start gap-3.5 text-[16px] text-bold-ink">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-bold-signal/90 text-bold-ink">
                      <Check size={13} strokeWidth={3} />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className={`${EYEBROW} text-bold-lime`}>Who it&rsquo;s for</p>
              <h2 className={`${H2} mt-3`}>A good fit if</h2>
              <ul className="mt-9 space-y-4">
                {s.goodFit.map((g) => (
                  <li key={g} className="flex items-start gap-3.5 text-[16px] text-bold-ink-dim">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full border border-bold-lime" />
                    {g}
                  </li>
                ))}
              </ul>
              <p className={`${EYEBROW} mt-12 text-bold-ink-dim`}>Typical stack</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {s.stack.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-bold-line-strong px-3.5 py-1.5 text-[12.5px] font-medium text-bold-ink-dim"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* proof */}
        {work.length > 0 && (
          <section className="border-b border-bold-line py-20 sm:py-24">
            <div className={WRAP}>
              <p className={`${EYEBROW} text-bold-lime`}>Proof</p>
              <h2 className={`${H2} mt-3`}>Related case studies</h2>
              <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {work.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/work/${c.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-bold-line-strong bg-bold-bg-raised transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-bold-bg">
                      {c.image ? (
                        <Image
                          src={c.image}
                          alt={c.name}
                          fill
                          sizes="(min-width: 1024px) 33vw, 100vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_30%_20%,#a3203f55,transparent_60%)]">
                          <span className="font-sans text-[2.4rem] font-[800] tracking-[-0.04em] text-bold-ink">
                            {c.metric}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-[12px] font-medium uppercase tracking-wide text-bold-ink-dim">{c.category}</p>
                      <p className="mt-2 text-[19px] font-semibold text-bold-ink group-hover:text-bold-lime">{c.name}</p>
                      <p className="mt-3 text-[13.5px] text-bold-ink-dim">
                        <span className="font-semibold text-bold-ink">{c.metric}</span> {c.metricLabel}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <Testimonials service={s.slug} />

        {/* process */}
        <section className="border-b border-bold-line bg-bold-bg-raised py-20 sm:py-24">
          <div className={WRAP}>
            <p className={`${EYEBROW} text-bold-lime`}>How it works</p>
            <h2 className={`${H2} mt-3`}>Four steps, no surprises</h2>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS.map((p) => (
                <div key={p.step} className="border-t-2 border-bold-signal pt-5">
                  <p className="font-mono text-[13px] text-bold-signal-soft">{p.step}</p>
                  <h3 className="mt-3 text-[17px] font-semibold text-bold-ink">{p.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-bold-ink-dim">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* faq */}
        <section className="border-b border-bold-line py-20 sm:py-24">
          <div className={`${WRAP} max-w-[880px]`}>
            <p className={`${EYEBROW} text-bold-lime`}>Questions</p>
            <h2 className={`${H2} mt-3`}>About {s.name}</h2>
            <div className="mt-10 border-t border-bold-line-strong">
              {s.faqs.map((f) => (
                <details key={f.question} className="group border-b border-bold-line-strong py-6">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[16.5px] font-semibold text-bold-ink marker:content-none">
                    {f.question}
                    <span className="relative h-4 w-4 shrink-0">
                      <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-bold-ink-dim" />
                      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-bold-ink-dim transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[64ch] text-[15px] leading-relaxed text-bold-ink-dim">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* other services */}
        {others.length > 0 && (
          <section className="border-b border-bold-line py-20 sm:py-24">
            <div className={WRAP}>
              <p className={`${EYEBROW} text-bold-lime`}>{category?.label}</p>
              <h2 className={`${H2} mt-3`}>Often paired with</h2>
              <div className="mt-10 grid gap-5 md:grid-cols-3">
                {others.map((o) => (
                  <Link
                    key={o.slug}
                    href={`/services/${o.slug}`}
                    className="group rounded-2xl border border-bold-line-strong bg-bold-bg-raised p-7 transition-colors hover:border-bold-signal-soft"
                  >
                    <div className="flex items-start justify-between">
                      <span className="text-bold-signal-soft">
                        <ServiceIcon name={o.icon} />
                      </span>
                      <ArrowUpRight size={18} className="text-bold-ink-dim transition-colors group-hover:text-bold-lime" />
                    </div>
                    <p className="mt-6 text-[18px] font-semibold text-bold-ink">{o.name}</p>
                    <p className="mt-2 text-[14px] text-bold-ink-dim">{o.tagline}</p>
                    <p className="mt-5 text-[13px] text-bold-ink-dim">
                      From <span className="font-semibold text-bold-ink">{o.startingAt}</span>
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* cta */}
        <section className="relative overflow-hidden bg-bold-signal py-24 sm:py-28">
          <div className={`${WRAP} flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between`}>
            <h2 className="max-w-[20ch] font-sans text-[clamp(2.2rem,5vw,3.8rem)] font-[800] leading-[0.98] tracking-[-0.04em] text-bold-ink">
              Ready to start your {s.name.toLowerCase()} project?
            </h2>
            <Link
              href={startHref}
              className="inline-flex h-[58px] shrink-0 items-center rounded-full bg-bold-ink px-9 text-[15.5px] font-semibold text-bold-bg transition-colors hover:bg-bold-signal-soft hover:text-bold-ink"
            >
              Start a project →
            </Link>
          </div>
        </section>
      </main>
      <Footer theme="bold" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
