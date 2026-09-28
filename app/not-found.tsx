import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bg px-6 text-center">
      <div
        aria-hidden
        className="gold-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[60%]"
      />
      {/* ghost numeral */}
      <span
        aria-hidden
        className="pointer-events-none absolute -z-10 select-none font-display font-extrabold leading-none tracking-[-0.05em]"
        style={{
          fontSize: "clamp(14rem, 42vw, 34rem)",
          WebkitTextStroke: "1px rgba(212,175,106,0.16)",
          color: "transparent",
        }}
      >
        404
      </span>

      <div className="relative">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.3em] text-gold">
          Page not found
        </p>
        <h1
          className="mt-5 font-display font-extrabold leading-[1.04] tracking-[-0.03em] text-ink"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.6rem)" }}
        >
          This page doesn&rsquo;t exist.
          <br />
          <span className="gold-text">Yet.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-[38ch] text-[15.5px] leading-relaxed text-ink-soft">
          The link may be old, or the page may not be built yet. Try the latest
          videos and posts instead.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="inline-flex h-[50px] items-center rounded-full px-8 text-[14.5px] font-semibold text-navy-deep"
            style={{
              background:
                "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
              boxShadow:
                "inset 0 1px 0 rgba(255,255,255,0.4), 0 10px 30px -10px rgba(212,175,106,0.55)",
            }}
          >
            Back home
          </Link>
          <Link
            href="/watch"
            className="inline-flex h-[50px] items-center rounded-full border border-hairline-strong px-7 text-[14.5px] font-medium text-ink transition-colors hover:border-gold-soft hover:text-gold"
          >
            Watch
          </Link>
        </div>
      </div>
    </main>
  );
}
