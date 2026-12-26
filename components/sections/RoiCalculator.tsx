"use client";

import { useState } from "react";
import Link from "next/link";

const WRAP = "mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-16";

const AUTOMATION_RATE = 0.75;

export default function RoiCalculator() {
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [hourlyCost, setHourlyCost] = useState(35);

  const hoursSavedPerWeek = hoursPerWeek * AUTOMATION_RATE;
  const hoursSavedPerYear = Math.round(hoursSavedPerWeek * 52);
  const dollarsSavedPerYear = Math.round(hoursSavedPerYear * hourlyCost);

  return (
    <section className="relative border-t border-bold-line bg-bold-bg-raised py-20 sm:py-28">
      <div className={WRAP}>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="font-sans text-[clamp(2rem,4.2vw,3.4rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
              What&rsquo;s the manual work costing you?
            </h2>
            <p className="mt-5 max-w-[48ch] text-[15.5px] leading-relaxed text-bold-ink-dim">
              Rough estimate based on engagements like Meridian Ops, where
              automating order routing, support triage, and reporting cut
              out roughly three-quarters of the manual hours involved.
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="hours" className="text-[13.5px] font-medium uppercase tracking-wide text-bold-ink-dim">
                    Hours/week on the manual task
                  </label>
                  <span className="font-sans text-[20px] font-[800] text-bold-ink">{hoursPerWeek}</span>
                </div>
                <input
                  id="hours"
                  type="range"
                  min={1}
                  max={60}
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Number(e.target.value))}
                  className="mt-3 w-full accent-bold-signal"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label htmlFor="cost" className="text-[13.5px] font-medium uppercase tracking-wide text-bold-ink-dim">
                    Blended hourly cost of that time
                  </label>
                  <span className="font-sans text-[20px] font-[800] text-bold-ink">${hourlyCost}</span>
                </div>
                <input
                  id="cost"
                  type="range"
                  min={10}
                  max={150}
                  step={5}
                  value={hourlyCost}
                  onChange={(e) => setHourlyCost(Number(e.target.value))}
                  className="mt-3 w-full accent-bold-signal"
                />
              </div>
            </div>
          </div>

          <div className="rounded-sm border border-bold-line-strong bg-bold-bg p-10">
            <p className="text-[13px] font-semibold uppercase tracking-wide text-bold-ink-dim">
              Estimated impact, automated
            </p>

            <div className="mt-8 grid grid-cols-2 gap-8">
              <div>
                <p className="font-sans text-[2.6rem] font-[900] leading-none text-bold-lime">
                  {Math.round(hoursSavedPerWeek)}
                </p>
                <p className="mt-2 text-[13px] text-bold-ink-dim">hours saved / week</p>
              </div>
              <div>
                <p className="font-sans text-[2.6rem] font-[900] leading-none text-bold-ink">
                  {hoursSavedPerYear.toLocaleString()}
                </p>
                <p className="mt-2 text-[13px] text-bold-ink-dim">hours saved / year</p>
              </div>
            </div>

            <div className="mt-8 border-t border-bold-line-strong pt-8">
              <p className="font-sans text-[3rem] font-[900] leading-none text-bold-ink">
                ${dollarsSavedPerYear.toLocaleString()}
              </p>
              <p className="mt-2 text-[13px] text-bold-ink-dim">estimated value recovered per year</p>
            </div>

            <Link
              href="/contact"
              className="mt-9 inline-flex h-[52px] w-full items-center justify-center rounded-full bg-bold-signal px-8 text-[15px] font-semibold text-bold-ink transition-colors hover:bg-bold-signal-soft"
            >
              Get a real scope and number
            </Link>
            <p className="mt-3 text-center text-[12px] text-bold-ink-dim">
              A rough estimate, not a quote — every engagement gets a fixed
              scope after a call.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
