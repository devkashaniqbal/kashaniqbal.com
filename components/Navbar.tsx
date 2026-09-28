"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const LINKS = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/projects" },
  { label: "Watch", href: "/watch" },
  { label: "Read", href: "/writing" },
];

const DRAWER_LINKS = [...LINKS, { label: "About", href: "/about" }, { label: "Contact", href: "/contact" }];

function NavLink({ label, href }: { label: string; href: string }) {
  return (
    <Link
      href={href}
      className="group relative whitespace-nowrap px-1 py-1 text-[13.5px] font-medium text-ink-soft transition-colors duration-300 hover:text-ink"
    >
      {label}
      <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-gold transition-transform duration-300 ease-out group-hover:scale-x-100" />
    </Link>
  );
}

function CTAButton({ compact = false }: { compact?: boolean }) {
  return (
    <motion.a
      href="/contact"
      className="group relative inline-flex items-center justify-center overflow-hidden rounded-full px-5 font-medium text-navy-deep"
      style={{
        height: compact ? 44 : 38,
        fontSize: 13.5,
        background: "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.4), 0 4px 16px -4px rgba(212,175,106,0.45)",
      }}
      whileHover={{
        scale: 1.03,
        boxShadow:
          "inset 0 1px 0 rgba(255,255,255,0.45), 0 10px 28px -6px rgba(212,175,106,0.6)",
      }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-0 -translate-x-[130%] bg-[linear-gradient(105deg,transparent_35%,rgba(255,255,255,0.35)_50%,transparent_65%)] transition-transform duration-700 ease-out group-hover:translate-x-[130%]"
      />
      Book a Call
    </motion.a>
  );
}

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { scrollY } = useScroll();

  // 0 → resting full-width bar, 1 → floating pill.
  const raw = useTransform(scrollY, [0, 160], [0, 1], { clamp: true });
  const p = useSpring(raw, { stiffness: 190, damping: 26, mass: 0.85 });

  const hover = useMotionValue(0);
  const hoverS = useSpring(hover, { stiffness: 260, damping: 30 });

  const maxWidth = useTransform(p, [0, 1], [1480, 920]);
  const height = useTransform(p, [0, 1], [76, 56]);
  const radius = useTransform(p, [0, 1], [0, 28]);
  const top = useTransform(p, [0, 1], [0, 10]);
  const padX = useTransform(p, [0, 1], [32, 18]);
  const gap = useTransform(p, [0, 1], [32, 22]);

  const bgAlpha = useTransform(p, [0, 1], [0, 0.68]);
  const background = useMotionTemplate`rgba(11,15,26,${bgAlpha})`;

  const borderAlpha = useTransform(p, [0, 1], [0, 0.15]);
  const border = useMotionTemplate`1px solid rgba(255,255,255,${borderAlpha})`;

  const blurPx = useTransform<number, number>(
    [p, hoverS],
    ([v, h]) => v * 18 + h * 6
  );
  const backdropFilter = useMotionTemplate`blur(${blurPx}px) saturate(1.4)`;

  const shadow = useTransform(
    p,
    (v) =>
      `0 ${v * 20}px ${30 + v * 20}px -${10 + v * 10}px rgba(0,0,0,${
        v * 0.5
      }), 0 0 0 1px rgba(212,175,106,${v * 0.08})`
  );

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center">
        <motion.nav
          aria-label="Primary"
          initial={{ y: -32, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.1 }}
          onHoverStart={() => hover.set(1)}
          onHoverEnd={() => hover.set(0)}
          className="pointer-events-auto relative flex w-full items-center justify-between"
          style={{
            maxWidth,
            height,
            borderRadius: radius,
            marginTop: top,
            paddingLeft: padX,
            paddingRight: padX,
            background,
            border,
            backdropFilter,
            WebkitBackdropFilter: backdropFilter,
            boxShadow: shadow,
          }}
        >
          {/* — logo — */}
          <Link href="/" className="flex shrink-0 items-center">
            <span
              className="font-display text-[16px] font-bold tracking-tight text-ink"
            >
              Kashan Iqbal
            </span>
          </Link>

          {/* — center links (desktop) — */}
          <motion.ul
            className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex"
            style={{ gap }}
          >
            {LINKS.map((l) => (
              <li key={l.label}>
                <NavLink {...l} />
              </li>
            ))}
          </motion.ul>

          {/* — right side — */}
          <div className="flex shrink-0 items-center gap-3">
            <div className="hidden sm:block">
              <CTAButton />
            </div>

            {/* hamburger */}
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
              className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/5 lg:hidden"
            >
              <span className="absolute h-[1.5px] w-[18px] -translate-y-[3.5px] rounded-full bg-ink" />
              <span className="absolute h-[1.5px] w-[18px] translate-y-[3.5px] rounded-full bg-ink" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* — slide-in drawer (mobile) — */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="fixed inset-y-0 right-0 z-[70] flex w-[86%] max-w-sm flex-col border-l border-hairline bg-surface p-6 lg:hidden"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[16px] font-bold tracking-tight text-ink">
                  Kashan Iqbal
                </span>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setDrawerOpen(false)}
                  className="relative flex h-10 w-10 items-center justify-center rounded-full transition-colors hover:bg-white/5"
                >
                  <span className="absolute h-[1.5px] w-[18px] rotate-45 rounded-full bg-ink" />
                  <span className="absolute h-[1.5px] w-[18px] -rotate-45 rounded-full bg-ink" />
                </button>
              </div>

              <ul className="mt-10 flex flex-col gap-1">
                {DRAWER_LINKS.map((l, i) => (
                  <motion.li
                    key={l.label}
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, ease: EASE, delay: 0.1 + i * 0.05 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setDrawerOpen(false)}
                      className="block rounded-xl px-3 py-3.5 text-[17px] font-medium text-ink transition-colors hover:bg-white/5 hover:text-gold"
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <CTAButton compact />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
