import Image from "next/image";
import Link from "next/link";
import { ABOUT, CASE_STUDIES, PRESS } from "@/lib/content";
import { PLATFORMS } from "@/lib/feed";

const WRAP = "mx-auto w-full max-w-[1280px] px-6 sm:px-10 lg:px-16";

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-mono text-[10.5px] uppercase tracking-[0.26em] text-gold">
      {children}
    </p>
  );
}

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mt-3 font-display text-[clamp(1.9rem,4vw,3rem)] font-extrabold leading-tight tracking-tight text-ink">
      {children}
    </h2>
  );
}

/* ————— as featured in ————— */
export function PressStrip() {
  return (
    <section className="relative border-y border-hairline bg-navy-deep/60 py-16">
      <div className={WRAP}>
        <Eyebrow>As featured in</Eyebrow>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {PRESS.map((p) => (
            <a
              key={p.outlet}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-panel group flex items-center gap-6 overflow-hidden p-4 transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-xl">
                <Image
                  src={p.image}
                  alt={`${ABOUT.name} featured in ${p.outlet}`}
                  fill
                  sizes="96px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="font-display text-[18px] font-bold text-ink transition-colors group-hover:text-gold">
                  {p.outlet}
                </p>
                <p className="mt-2 line-clamp-3 text-[13.5px] leading-relaxed text-ink-soft">
                  {p.headline}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————— selected work ————— */
export function WorkPreview() {
  return (
    <section className="relative bg-bg py-24 sm:py-32">
      <div className={WRAP}>
        <div className="flex items-end justify-between gap-6">
          <div>
            <Eyebrow>Work</Eyebrow>
            <H2>Things I&rsquo;ve shipped</H2>
          </div>
          <Link
            href="/projects"
            className="hidden text-[14px] font-medium text-ink-soft transition-colors hover:text-gold sm:block"
          >
            All projects →
          </Link>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {CASE_STUDIES.map((c) => (
            <article
              key={c.name}
              className="glass-panel group flex flex-col p-7 transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">
                  {c.index} · {c.category}
                </span>
              </div>
              <p className="gold-text mt-8 font-display text-[3rem] font-extrabold leading-none tracking-tight">
                {c.metric}
              </p>
              <p className="mt-2 text-[13px] text-ink-soft">{c.metricLabel}</p>
              <h3 className="mt-8 font-display text-[20px] font-bold text-ink">
                {c.name}
              </h3>
              <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
                {c.description}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2 pt-1">
                {c.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-hairline px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————— about teaser ————— */
export function AboutTeaser() {
  return (
    <section className="relative bg-bg pb-24 sm:pb-32">
      <div className={WRAP}>
        <div className="glass-panel grid overflow-hidden lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative min-h-[360px] lg:min-h-[480px]">
            <Image
              src="/gallery/kashan-iqbal-editorial-portrait.jpg"
              alt={`${ABOUT.name} — editorial portrait`}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          </div>
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <Eyebrow>About</Eyebrow>
            <H2>Engineer by trade. Creator by habit.</H2>
            <p className="mt-5 max-w-[52ch] text-[16px] leading-relaxed text-ink-soft">
              {ABOUT.line}
            </p>
            <ul className="mt-8 space-y-3">
              {ABOUT.inclusions.map((i) => (
                <li key={i} className="flex gap-3 text-[14.5px] text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                  {i}
                </li>
              ))}
            </ul>
            <Link
              href="/about"
              className="mt-9 inline-flex w-fit text-[14px] font-medium text-gold transition-opacity hover:opacity-80"
            >
              Read the full story →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ————— follow everywhere ————— */
export function FollowBand() {
  return (
    <section className="relative border-t border-hairline bg-navy-deep/60 py-24">
      <div className={WRAP}>
        <div className="text-center">
          <Eyebrow>Follow along</Eyebrow>
          <H2>New videos and posts, every week.</H2>
          <p className="mx-auto mt-4 max-w-[48ch] text-[15.5px] text-ink-soft">
            Pick your platform — it&rsquo;s the same build-in-public story
            everywhere.
          </p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {PLATFORMS.map((p) => (
            <li key={p.key}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel group flex h-full flex-col items-center justify-center gap-3 px-4 py-8 text-center transition-transform duration-500 hover:-translate-y-1"
                style={{ borderRadius: 16 }}
              >
                <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_var(--color-gold)]" />
                <span className="font-display text-[15px] font-bold text-ink transition-colors group-hover:text-gold">
                  {p.label}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ————— closing CTA ————— */
export function BookCTA() {
  return (
    <section className="relative isolate overflow-hidden bg-bg py-28 text-center">
      <div aria-hidden className="gold-glow absolute inset-0 -z-10 rotate-180" />
      <div className={WRAP}>
        <h2 className="mx-auto max-w-[18ch] font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold leading-[1.02] tracking-tight text-ink">
          Have something to <span className="gold-text">build?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-[46ch] text-[16px] text-ink-soft">
          I take on a few select AI and automation projects. Book a call and
          we&rsquo;ll see if it&rsquo;s a fit.
        </p>
        <Link
          href="/contact"
          className="mt-9 inline-flex h-[54px] items-center rounded-full px-9 text-[15px] font-semibold text-navy-deep"
          style={{
            background:
              "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.4), 0 12px 34px -10px rgba(212,175,106,0.55)",
          }}
        >
          Book a Call
        </Link>
      </div>
    </section>
  );
}
