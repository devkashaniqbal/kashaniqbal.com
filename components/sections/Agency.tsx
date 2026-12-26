"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ABOUT, CASE_STUDIES, FAQS, PRESS, RESULTS, UPCOMING_PROJECTS } from "@/lib/content";
import { SERVICES, PROCESS } from "@/lib/services";
import ServiceIcon from "@/components/ServiceIcon";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const WRAP = "mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-16";

/* ————————————————————— hero ————————————————————— */

const MorphParticles = dynamic(() => import("@/components/three/MorphParticles"), {
  ssr: false,
});

const CLOCKS = [
  { city: "Lahore", tz: "Asia/Karachi" },
  { city: "London", tz: "Europe/London" },
  { city: "Dubai", tz: "Asia/Dubai" },
  { city: "New York", tz: "America/New_York" },
];

function useClocks() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  return CLOCKS.map((c) => ({
    ...c,
    time: now
      ? now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: c.tz })
      : "--:--",
  }));
}

export function AgencyHero() {
  const root = useRef<HTMLDivElement>(null);
  const clocks = useClocks();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-chip",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.7, ease: "power3.out" }
      );
      gsap.fromTo(
        ".hero-line",
        { yPercent: 115 },
        { yPercent: 0, duration: 1.1, ease: "power4.out", stagger: 0.12, delay: 0.2 }
      );
      gsap.fromTo(
        ".hero-sub, .hero-cta, .hero-clocks",
        { opacity: 0, y: 16 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.1, delay: 0.7 }
      );
      gsap.fromTo(
        ".hero-canvas",
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 2, ease: "power2.out", delay: 0.3 }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-bold-bg pt-32 sm:pt-36"
    >
      {/* warm glow behind the particle field */}
      <div
        className="pointer-events-none absolute right-[-10%] top-[8%] z-0 h-[760px] w-[760px] rounded-full opacity-[0.22] blur-[150px] lg:right-[4%]"
        style={{ background: "radial-gradient(circle, #a3203f 0%, #3d0714 55%, transparent 75%)" }}
        aria-hidden
      />

      {/* morphing particles: network → brain → AI chip */}
      <div className="hero-canvas pointer-events-none absolute inset-0 z-0 opacity-45 lg:left-[30%] lg:opacity-100">
        <MorphParticles className="h-full w-full" />
      </div>

      <div className={`relative z-10 ${WRAP} flex flex-1 flex-col`}>
        <div className="hero-chip flex items-center gap-3 font-mono text-[11.5px] uppercase tracking-[0.28em] text-bold-ink-dim">
          <span className="h-1.5 w-1.5 rounded-full bg-bold-signal shadow-[0_0_10px_2px_rgba(210,74,107,0.7)]" />
          AI Engineer &amp; Full-Stack Developer
        </div>

        <h1 className="mt-8 font-sans text-[clamp(3.2rem,9.2vw,8.4rem)] font-[800] leading-[0.92] tracking-[-0.045em] text-bold-ink">
          <span className="block overflow-hidden pb-[0.06em]">
            <span className="hero-line block">Ideas into</span>
          </span>
          <span className="block overflow-hidden pb-[0.14em]">
            <span className="hero-line block">
              <span className="pr-[0.08em] font-display font-[500] italic tracking-[-0.03em] text-bold-signal-soft">
                intelligent
              </span>{" "}
              reality.
            </span>
          </span>
        </h1>

        <p className="hero-sub mt-8 max-w-[44ch] text-[17px] leading-[1.75] text-bold-ink-dim sm:text-[19px]">
          I&rsquo;m Kashan Iqbal. I design and ship AI agents, automations and
          full-stack software for operating companies, from voice agents to
          production web platforms, and keep them running long after launch.
        </p>

        <div className="hero-cta mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/start"
            className="group inline-flex h-[60px] items-center gap-4 rounded-full bg-bold-signal pl-8 pr-3 text-[15.5px] font-semibold text-bold-ink shadow-[0_18px_50px_-12px_rgba(163,32,63,0.8)] transition-transform hover:-translate-y-0.5"
          >
            Start a project
            <span className="grid h-9 w-9 place-items-center rounded-full bg-bold-bg text-bold-lime transition-transform group-hover:translate-x-0.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex h-[60px] items-center rounded-full border border-bold-line-strong px-8 text-[15.5px] font-semibold text-bold-ink transition-colors hover:border-bold-lime hover:text-bold-lime"
          >
            See my work
          </Link>
        </div>

        <div className="hero-clocks mt-auto pb-8 pt-16">
          <div className="flex max-w-[640px] flex-wrap gap-x-9 gap-y-3 border-t border-bold-line pt-6 font-mono text-[11.5px] uppercase tracking-[0.18em]">
            {clocks.map((c) => (
              <span key={c.city} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                <span className="font-medium text-bold-ink">{c.city}</span>
                <span className="text-bold-ink-dim tabular-nums">{c.time}</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* rotating scroll badge */}
      <div className="pointer-events-none absolute bottom-8 right-8 z-10 hidden h-24 w-24 lg:block" aria-hidden>
        <svg viewBox="0 0 100 100" className="h-full w-full animate-[spin_14s_linear_infinite]">
          <defs>
            <path id="hero-circle" d="M50 50 m-38 0 a38 38 0 1 1 76 0 a38 38 0 1 1 -76 0" />
          </defs>
          <text className="fill-bold-ink-dim font-mono text-[9.5px] uppercase tracking-[0.32em]">
            <textPath href="#hero-circle">Scroll to explore · Scroll to explore ·</textPath>
          </text>
        </svg>
        <span className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bold-signal" />
      </div>
    </section>
  );
}

/* ————————————————————— tech ticker ————————————————————— */

const TECH_STACK = [
  "NEXT.JS",
  "TYPESCRIPT",
  "CLAUDE / OPENAI API",
  "N8N",
  "POSTGRES",
  "STRIPE",
  "TWILIO",
  "AWS / VERCEL",
  "IBM WATSONX",
  "REACT",
];

export function AgencyTechTicker() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = root.current?.querySelector<HTMLElement>(".tech-track");
      if (track) {
        gsap.fromTo(
          track,
          { xPercent: -50 },
          { xPercent: 0, duration: 26, ease: "linear", repeat: -1 }
        );
      }
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative border-b border-bold-line bg-bold-bg py-5">
      <div className="overflow-hidden">
        <div className="tech-track flex w-max items-center gap-10 whitespace-nowrap">
          {[...TECH_STACK, ...TECH_STACK].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-10 font-sans text-[13.5px] font-semibold uppercase tracking-[0.1em] text-bold-ink-dim"
            >
              {item}
              <span className="h-1 w-1 rounded-full bg-bold-ink-dim" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ————————————————————— work / case studies ————————————————————— */

// Bento layout on lg+: tile 0 is the large feature (8 cols × 2 rows), the rest are 4 cols.
const BENTO_SPAN = [
  "lg:col-span-8 lg:row-span-2",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
];

export function AgencyWork() {
  const section = useRef<HTMLElement>(null);
  const featured = CASE_STUDIES.filter((c) => c.image).slice(0, 6);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".work-tile").forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            delay: (i % 3) * 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: tile, start: "top 90%", once: true },
          }
        );
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={section}
      className="relative overflow-hidden border-t border-bold-line bg-bold-bg py-20 sm:py-28"
    >
      <div className={WRAP}>
        <div className="mb-10 flex flex-col gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-sans text-[clamp(2rem,4.2vw,3.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
            Selected work
          </h2>
          <Link
            href="/projects"
            className="text-[14px] font-semibold uppercase tracking-wide text-bold-lime hover:opacity-80"
          >
            All projects →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {featured.map((c, i) => {
            const big = i === 0;
            return (
              <Link
                key={c.slug}
                href={`/work/${c.slug}`}
                className={`work-tile group flex flex-col overflow-hidden rounded-md border border-bold-line bg-bold-bg-raised transition-colors duration-300 hover:border-bold-line-strong ${
                  big ? "md:col-span-2" : ""
                } ${BENTO_SPAN[i] ?? "lg:col-span-4"}`}
              >
                <div
                  className={`relative overflow-hidden border-b border-bold-line ${
                    big ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/10]"
                  }`}
                >
                  <Image
                    src={c.image!}
                    alt={`${c.name} — screenshot`}
                    fill
                    sizes={big ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"}
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute left-4 top-4 rounded-full bg-bold-bg/80 px-3 py-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-bold-ink backdrop-blur">
                    {c.category.split(" · ")[0]}
                  </span>
                </div>

                <div className={`flex flex-col ${big ? "p-7 sm:p-8" : "p-6"}`}>
                  <div className="flex items-start justify-between gap-4">
                    <p
                      className={`font-sans font-[800] uppercase leading-[1.02] tracking-tight text-bold-ink ${
                        big ? "text-[clamp(1.6rem,2.6vw,2.2rem)]" : "text-[20px]"
                      }`}
                    >
                      {c.name}
                    </p>
                    <span
                      className="shrink-0 text-[18px] text-bold-lime transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    >
                      ↗
                    </span>
                  </div>
                  {big && (
                    <p className="mt-3 max-w-[60ch] text-[14.5px] leading-relaxed text-bold-ink-dim">
                      {c.description}
                    </p>
                  )}
                  <p className="mt-3 text-[14px] font-semibold text-bold-lime">
                    {c.metric}{" "}
                    <span className="font-normal text-bold-ink-dim">{c.metricLabel}</span>
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        {UPCOMING_PROJECTS.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 animate-pulse rounded-full bg-bold-lime" aria-hidden />
              <h3 className="font-sans text-[13px] font-semibold uppercase tracking-[0.18em] text-bold-ink-dim">
                On the bench — building next
              </h3>
            </div>
            <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {UPCOMING_PROJECTS.map((p) => (
                <li
                  key={p.name}
                  className="work-tile rounded-md border border-dashed border-bold-line-strong p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-wide text-bold-ink-dim">
                      {p.category}
                    </span>
                    <span className="rounded-full border border-bold-line px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wide text-bold-lime">
                      In progress
                    </span>
                  </div>
                  <p className="mt-4 font-sans text-[18px] font-[800] uppercase tracking-tight text-bold-ink">
                    {p.name}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-bold-ink-dim">
                    {p.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li
                        key={s}
                        className="rounded-full border border-bold-line px-2.5 py-0.5 text-[11px] text-bold-ink-dim"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

/* ————————————————————— stats ————————————————————— */

function StatValue({ value, prefix, suffix, decimals }: (typeof RESULTS)[number]) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const counter = { n: 0 };
    const ctx = gsap.context(() => {
      gsap.to(counter, {
        n: value,
        duration: 1.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 90%",
          once: true,
        },
        onUpdate: () => {
          el.textContent = `${prefix ?? ""}${counter.n.toLocaleString(
            undefined,
            { maximumFractionDigits: decimals ?? 0, minimumFractionDigits: decimals ?? 0 }
          )}${suffix ?? ""}`;
        },
      });
    });
    return () => ctx.revert();
  }, [value, prefix, suffix, decimals]);

  return <span ref={ref}>0</span>;
}

export function AgencyStats() {
  return (
    <section className="relative overflow-hidden border-t border-bold-line bg-bold-bg-raised py-20 sm:py-28">
      <div
        className="pointer-events-none absolute left-[-10%] top-[-30%] h-[460px] w-[460px] rounded-full bg-bold-signal opacity-[0.14] blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-30%] right-[-6%] h-[380px] w-[380px] rounded-full bg-bold-lime opacity-[0.1] blur-[120px]"
        aria-hidden
      />
      <div className={`relative ${WRAP}`}>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {RESULTS.map((s) => (
            <div key={s.label}>
              <p className="font-sans text-[clamp(2.4rem,5vw,3.6rem)] font-[900] leading-none tracking-tight text-bold-ink">
                <StatValue {...s} />
              </p>
              <p className="mt-3 text-[13.5px] uppercase tracking-wide text-bold-ink-dim">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— about + intro video ————————————————————— */

export function AgencyAbout() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative border-t border-bold-line bg-bold-bg py-20 sm:py-28">
      <div className={WRAP}>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-bold-line-strong bg-bold-bg-raised">
            {playing ? (
              <video
                src="/intro.mp4"
                controls
                autoPlay
                className="h-full w-full object-cover"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className="group relative h-full w-full"
                aria-label="Play intro video"
              >
                <Image
                  src={ABOUT.portrait ?? "/avatar-memoji.png"}
                  alt={ABOUT.name}
                  fill
                  className="object-cover object-top opacity-80 transition-opacity group-hover:opacity-60"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-bold-bg/70 via-transparent to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-bold-lime transition-transform group-hover:scale-110">
                    <span className="ml-1 h-0 w-0 border-y-[10px] border-l-[16px] border-y-transparent border-l-bold-bg" />
                  </span>
                </span>
                <span className="absolute bottom-5 left-5 text-[13px] font-semibold uppercase tracking-wide text-bold-ink">
                  Watch a quick intro
                </span>
              </button>
            )}
          </div>

          <div>
            <h2 className="font-sans text-[clamp(2rem,4.2vw,3.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              {ABOUT.name}
            </h2>
            <p className="mt-2 text-[14px] font-semibold uppercase tracking-wide text-bold-lime">
              {ABOUT.title}
            </p>
            <p className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-bold-ink-dim">
              {ABOUT.line}
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 border-t border-bold-line-strong pt-6">
              {ABOUT.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-sans text-[22px] font-[800] text-bold-ink">{s.value}</p>
                  <p className="mt-1 text-[12.5px] leading-snug text-bold-ink-dim">{s.label}</p>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="mt-8 inline-flex h-[48px] items-center rounded-full border border-bold-line-strong px-7 text-[14px] font-semibold text-bold-ink transition-colors hover:border-bold-lime hover:text-bold-lime"
            >
              More about me
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— why ————————————————————— */

export function AgencyWhy() {
  return (
    <section className="relative border-t border-bold-line bg-bold-bg-raised py-20 sm:py-28">
      <div className={WRAP}>
        <h2 className="font-sans text-[clamp(2rem,4.2vw,3.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
          Why work with me
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-sm bg-bold-line sm:grid-cols-2">
          {ABOUT.inclusions.map((item) => (
            <div key={item} className="flex items-start gap-4 bg-bold-bg p-7">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-bold-lime" />
              <p className="text-[15.5px] leading-relaxed text-bold-ink">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— signature band ————————————————————— */

export function AgencySignatureBand() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-bold-plum via-bold-signal to-bold-plum py-20 sm:py-28">
      <div
        className="pointer-events-none absolute -left-[10%] top-[-20%] h-[420px] w-[420px] rounded-full bg-bold-lime opacity-[0.18] blur-[130px]"
        aria-hidden
      />
      <div className={WRAP}>
        <p className="max-w-[26ch] font-sans text-[clamp(1.8rem,4vw,3.2rem)] font-[900] uppercase leading-[1.05] tracking-tight text-bold-ink">
          No fluff, no hand-offs — just work that&rsquo;s still running when
          you check on it six months later.
        </p>
      </div>
    </section>
  );
}

/* ————————————————————— services ————————————————————— */

export function AgencyServices() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".service-row").forEach((row) => {
        gsap.fromTo(
          row,
          { opacity: 0, x: -24 },
          {
            opacity: 1,
            x: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: row, start: "top 90%" },
          }
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const featured = SERVICES.filter((s) => s.featured);

  return (
    <section ref={root} id="services" className="relative border-t border-bold-line bg-bold-bg py-20 sm:py-28">
      <div className={WRAP}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11.5px] uppercase tracking-[0.28em] text-bold-lime">Services</p>
            <h2 className="mt-3 font-sans text-[clamp(2.2rem,5vw,4rem)] font-[800] leading-[0.95] tracking-[-0.045em] text-bold-ink">
              What I{" "}
              <span className="font-display font-[500] italic tracking-[-0.03em] text-bold-signal-soft">build</span>{" "}
              for you
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex h-[50px] w-fit items-center rounded-full border border-bold-line-strong px-6 text-[14px] font-semibold text-bold-ink transition-colors hover:border-bold-lime hover:text-bold-lime"
          >
            All {SERVICES.length} services →
          </Link>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="service-row group relative flex min-h-[280px] flex-col overflow-hidden rounded-2xl border border-bold-line-strong bg-bold-bg-raised p-7 transition-all duration-300 hover:-translate-y-1 hover:border-bold-signal-soft"
            >
              <span
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-bold-signal opacity-0 blur-[60px] transition-opacity duration-500 group-hover:opacity-50"
                aria-hidden
              />
              <span className="relative grid h-12 w-12 place-items-center rounded-xl border border-bold-line-strong text-bold-signal-soft">
                <ServiceIcon name={s.icon} />
              </span>
              <p className="relative mt-7 text-[19px] font-semibold leading-snug text-bold-ink">{s.name}</p>
              <p className="relative mt-2 flex-1 text-[13.5px] leading-relaxed text-bold-ink-dim">{s.tagline}</p>
              <div className="relative mt-6 flex items-center justify-between border-t border-bold-line pt-4 text-[13px]">
                <span className="text-bold-ink-dim">
                  from <span className="font-semibold text-bold-ink">{s.startingAt}</span>
                </span>
                <span className="text-bold-ink-dim transition-colors group-hover:text-bold-lime">→</span>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-2">
          {SERVICES.filter((s) => !s.featured).map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="rounded-full border border-bold-line-strong px-4 py-2 text-[13px] text-bold-ink-dim transition-colors hover:border-bold-signal-soft hover:text-bold-ink"
            >
              {s.name}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— process ————————————————————— */

export function AgencyProcess() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".process-step",
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: "top 82%" },
        }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="relative border-t border-bold-line bg-bold-bg-raised py-20 sm:py-28">
      <div className={WRAP}>
        <h2 className="font-sans text-[clamp(2rem,4.2vw,3.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
          How it runs
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map((p) => (
            <div key={p.step} className="process-step border-t-2 border-bold-signal pt-5">
              <p className="font-sans text-[34px] font-[900] text-bold-ink-dim">{p.step}</p>
              <p className="mt-2 text-[17px] font-semibold text-bold-ink">{p.title}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-bold-ink-dim">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— faq ————————————————————— */

export function AgencyFAQ() {
  return (
    <section className="relative border-t border-bold-line bg-bold-bg py-20 sm:py-28">
      <div className={WRAP}>
        <h2 className="font-sans text-[clamp(2rem,4.2vw,3.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
          Questions
        </h2>

        <div className="mt-12 border-t border-bold-line-strong">
          {FAQS.map((faq) => (
            <details
              key={faq.question}
              className="group border-b border-bold-line-strong py-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-sans text-[17px] font-semibold text-bold-ink marker:content-none">
                {faq.question}
                <span className="relative h-4 w-4 shrink-0">
                  <span className="absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-bold-ink-dim" />
                  <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-bold-ink-dim transition-transform duration-300 group-open:rotate-90 group-open:opacity-0" />
                </span>
              </summary>
              <p className="mt-4 max-w-[64ch] text-[14.5px] leading-relaxed text-bold-ink-dim">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— press ————————————————————— */

export function AgencyPress() {
  if (PRESS.length === 0) return null;
  return (
    <section className="relative border-t border-bold-line bg-bold-bg py-14">
      <div className={WRAP}>
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:justify-center sm:gap-16">
          {PRESS.map((p) => (
            <a
              key={p.outlet}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-semibold uppercase tracking-wide text-bold-ink-dim transition-colors hover:text-bold-ink"
            >
              {p.outlet}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ————————————————————— final CTA ————————————————————— */

export function AgencyFinalCTA() {
  return (
    <section className="relative border-t border-bold-line bg-bold-signal py-24 sm:py-32">
      <div className={WRAP}>
        <div className="flex flex-col items-start gap-8 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="font-sans max-w-[18ch] text-[clamp(2.2rem,5vw,4rem)] font-[900] uppercase leading-[0.96] tracking-tight text-bold-ink">
            Build something that doesn&rsquo;t break.
          </h2>
          <Link
            href="/start"
            className="inline-flex h-[56px] shrink-0 items-center rounded-full bg-bold-ink px-8 text-[15px] font-semibold text-bold-bg transition-colors hover:bg-bold-signal-soft hover:text-bold-ink"
          >
            Start a project
          </Link>
        </div>
      </div>
    </section>
  );
}
