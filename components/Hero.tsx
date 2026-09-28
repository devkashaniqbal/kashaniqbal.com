"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ABOUT } from "@/lib/content";
import { PLATFORMS, type FeedItem } from "@/lib/feed";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HERO_PORTRAIT = "/portrait.png";

const CHIPS = [
  { label: "YouTube", sub: "Watch", href: PLATFORMS[0].href, pos: "right-[2%] top-[10%]", float: 0 },
  { label: "Instagram", sub: "Reels", href: PLATFORMS[1].href, pos: "left-[0%] top-[30%]", float: 1.2 },
  { label: "Medium", sub: "Read", href: PLATFORMS[3].href, pos: "right-[0%] top-[46%]", float: 2.1 },
];

const TICKER = [
  "AI Engineering",
  "Automation",
  "Full-Stack",
  "Building in public",
  "Shopify",
  "Videos every week",
  "Posts & postmortems",
];

function GoldButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
      <Link
        href={href}
        className="group relative inline-flex h-[52px] items-center gap-2.5 overflow-hidden rounded-full px-8 text-[15px] font-semibold text-navy-deep"
        style={{
          background: "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.4), 0 10px 30px -10px rgba(212,175,106,0.55)",
        }}
      >
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 -translate-x-[130%] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.35)_50%,transparent_65%)] transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
        />
        {children}
      </Link>
    </motion.div>
  );
}

export default function Hero({ latestVideo }: { latestVideo?: FeedItem }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden bg-bg">
      {/* ambient lighting */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="gold-glow absolute inset-x-0 top-0 h-[75%]" />
        <div
          className="absolute -right-[12%] top-[4%] h-[85%] w-[62%] rounded-full"
          style={{
            background:
              "radial-gradient(closest-side, rgba(24,38,88,0.95), transparent 72%)",
            filter: "blur(30px)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 50% 30%, #000, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 70% 60% at 50% 30%, #000, transparent 75%)",
          }}
        />
        <div className="grain absolute inset-0 opacity-[0.03] mix-blend-overlay" />
      </div>

      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 gap-0 px-6 pt-28 sm:px-10 sm:pt-32 lg:min-h-[min(860px,calc(100svh-56px))] lg:grid-cols-[1.08fr_1fr] lg:px-16">
        {/* — copy — */}
        <div className="relative z-20 flex flex-col justify-center pb-10 lg:pb-20">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE, delay: 0.2 }}
            className="mb-7 inline-flex w-fit items-center gap-2.5 rounded-full border border-hairline-strong bg-white/[0.04] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-soft backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
            </span>
            New videos every week
          </motion.p>

          <h1
            className="font-display font-extrabold leading-[0.96] tracking-[-0.035em] text-ink"
            style={{ fontSize: "clamp(2.9rem, 6.4vw, 5.5rem)" }}
          >
            {["I build AI.", "You watch"].map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.08em]">
                <motion.span
                  className="block"
                  initial={{ y: "112%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.span
                className="gold-text block"
                initial={{ y: "112%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1.1, ease: EASE, delay: 0.59 }}
              >
                me do it.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 0.85 }}
            className="mt-6 max-w-[46ch] text-[16.5px] leading-relaxed text-ink-soft"
          >
            I&rsquo;m <span className="text-ink">Kashan Iqbal</span> — an AI engineer
            and full-stack developer. I ship AI products and automation for real businesses, then share
            every build, mistake and lesson in videos and posts.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.05 }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <GoldButton href="/watch">Watch the latest →</GoldButton>
            <Link
              href="/contact"
              className="inline-flex h-[52px] items-center rounded-full border border-hairline-strong px-7 text-[15px] font-medium text-ink transition-colors hover:border-gold-soft hover:text-gold"
            >
              Book a Call
            </Link>
          </motion.div>

          {/* stats strip */}
          <motion.dl
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: EASE, delay: 1.25 }}
            className="glass-panel mt-11 grid max-w-[560px] grid-cols-3 divide-x divide-hairline"
            style={{ borderRadius: 18 }}
          >
            {ABOUT.stats.map((s) => (
              <div key={s.label} className="px-5 py-5">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-[26px] font-extrabold leading-none tracking-tight text-ink">
                  {s.value}
                </dd>
                <p className="mt-2 text-[11.5px] leading-snug text-ink-soft">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* — portrait — */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
          className="relative h-[480px] sm:h-[600px] lg:h-full lg:min-h-[680px]"
        >
          <div
            aria-hidden
            className="absolute inset-x-[6%] bottom-0 top-[6%] rounded-t-[999px] border border-hairline"
            style={{
              background:
                "linear-gradient(180deg, rgba(212,175,106,0.14), rgba(10,17,40,0) 72%)",
            }}
          />
          <Image
            src={HERO_PORTRAIT}
            alt={`Portrait of ${ABOUT.name}`}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-contain object-bottom"
            style={{
              filter: "drop-shadow(0 30px 50px rgba(0,0,0,0.55)) contrast(1.04)",
            }}
          />

          {/* floating platform chips */}
          {CHIPS.map((b) => (
            <motion.a
              key={b.label}
              href={b.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={
                reduce
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 1, scale: 1, y: [0, -8, 0] }
              }
              transition={{
                opacity: { duration: 0.8, delay: 1.3 + b.float * 0.15 },
                scale: { duration: 0.8, delay: 1.3 + b.float * 0.15, ease: EASE },
                y: { duration: 5 + b.float, repeat: Infinity, ease: "easeInOut", delay: b.float },
              }}
              className={`glass-panel absolute z-20 hidden items-center gap-3 px-4 py-3 sm:flex ${b.pos}`}
              style={{ borderRadius: 16 }}
            >
              <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_10px_var(--color-gold)]" />
              <span className="leading-tight">
                <span className="block text-[13px] font-semibold text-ink">{b.label}</span>
                <span className="block font-mono text-[9.5px] uppercase tracking-[0.2em] text-ink-soft">
                  {b.sub}
                </span>
              </span>
            </motion.a>
          ))}

          {/* latest video card */}
          {latestVideo && (
            <motion.a
              href={latestVideo.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: EASE, delay: 1.6 }}
              className="glass-panel group absolute bottom-4 left-0 z-30 flex w-[min(320px,86%)] items-center gap-3 p-2.5 sm:bottom-8"
              style={{ borderRadius: 16, background: "rgba(8,12,24,0.78)" }}
            >
              <div className="relative h-[58px] w-[92px] shrink-0 overflow-hidden rounded-[10px]">
                {latestVideo.thumbnail && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={latestVideo.thumbnail}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                )}
                <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-[12px] text-gold">
                  ▶
                </span>
              </div>
              <div className="min-w-0 pr-2">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold">
                  Latest video
                </p>
                <p className="mt-1 line-clamp-2 text-[12.5px] font-semibold leading-snug text-ink">
                  {latestVideo.title}
                </p>
              </div>
            </motion.a>
          )}
        </motion.div>
      </div>

      {/* ticker */}
      <div className="relative overflow-hidden border-y border-hairline bg-navy-deep/70 py-4">
        <div className="ticker flex w-max gap-12 whitespace-nowrap">
          {[...TICKER, ...TICKER, ...TICKER, ...TICKER].map((t, i) => (
            <span
              key={i}
              className="flex items-center gap-12 font-mono text-[11px] uppercase tracking-[0.26em] text-ink-soft"
            >
              {t}
              <span className="h-1 w-1 rounded-full bg-gold" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
