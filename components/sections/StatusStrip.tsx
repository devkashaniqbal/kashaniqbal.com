"use client";

import { useEffect, useState } from "react";
import { STATUS_SITES } from "@/lib/content";

const WRAP = "mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-16";

type StatusResult = { name: string; url: string; up: boolean; latencyMs: number | null };

export default function StatusStrip() {
  const [results, setResults] = useState<StatusResult[] | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/status")
      .then((r) => r.json())
      .then((data) => {
        if (!cancelled) setResults(data.results);
      })
      .catch(() => {
        if (!cancelled) setResults(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <section className="relative border-t border-bold-line bg-bold-bg py-10">
      <div className={WRAP}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-ink-dim">
            Shipped work, checked live
          </p>
          <div className="flex flex-wrap gap-x-7 gap-y-3">
            {(results ?? STATUS_SITES.map((s) => ({ ...s, up: null, latencyMs: null }))).map(
              (site) => (
                <a
                  key={site.name}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[13.5px] font-medium text-bold-ink-dim transition-colors hover:text-bold-ink"
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      site.up === null
                        ? "bg-bold-ink-dim/40"
                        : site.up
                        ? "bg-bold-lime"
                        : "bg-bold-signal"
                    }`}
                  />
                  {site.name}
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
