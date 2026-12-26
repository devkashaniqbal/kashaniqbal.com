import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar theme="bold" />
      <main className="relative isolate flex min-h-screen flex-col items-center justify-center overflow-hidden bg-bold-bg px-6 pb-24 pt-40 text-center">
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-[-20%] -z-10 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-bold-signal opacity-[0.16] blur-[140px]"
        />
        {/* ghost numeral */}
        <span
          aria-hidden
          className="pointer-events-none absolute -z-10 select-none font-sans font-[900] leading-none tracking-[-0.05em]"
          style={{
            fontSize: "clamp(14rem, 42vw, 34rem)",
            WebkitTextStroke: "1px rgba(244,243,239,0.08)",
            color: "transparent",
          }}
        >
          404
        </span>

        <div className="relative">
          <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-bold-lime">
            Page not found
          </p>
          <h1 className="mt-5 font-sans text-[clamp(2.2rem,5vw,3.8rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
            This page doesn&rsquo;t exist.
            <br />
            <span className="text-bold-signal">Yet.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[40ch] text-[16px] leading-relaxed text-bold-ink-dim">
            The link may be old, or the page may not be built yet. Head back
            home or see what I&rsquo;ve shipped.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/"
              className="inline-flex h-[52px] items-center rounded-full bg-bold-signal px-8 text-[15px] font-semibold text-bold-ink shadow-[0_18px_50px_-12px_rgba(163,32,63,0.8)] transition-transform hover:-translate-y-0.5"
            >
              Back home
            </Link>
            <Link
              href="/projects"
              className="inline-flex h-[52px] items-center rounded-full border border-bold-line-strong px-7 text-[15px] font-medium text-bold-ink transition-colors hover:border-bold-lime hover:text-bold-lime"
            >
              See projects
            </Link>
          </div>
        </div>
      </main>
      <Footer theme="bold" />
    </>
  );
}
