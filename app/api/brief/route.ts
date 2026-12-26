import { NextResponse } from "next/server";
import { SERVICES } from "@/lib/services";
import { BUDGETS, TIMELINES } from "@/lib/site";

export const runtime = "nodejs";

/**
 * Project brief form (/start) → email via Resend.
 *
 * Env (.env.local and your host):
 *   RESEND_API_KEY   required  — from resend.com/api-keys
 *   BRIEF_TO_EMAIL   required  — where briefs are delivered (your inbox)
 *   BRIEF_FROM_EMAIL optional  — verified sender, e.g. "Kashan Iqbal <hello@kashaniqbal.com>".
 *                                Defaults to Resend's test sender, which can only
 *                                deliver to the email your Resend account uses.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const fail = (message: string, status: number) => NextResponse.json({ ok: false, message }, { status });

const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return fail("Too many submissions. Try again in a few minutes.", 429);

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  // honeypot
  if (str(body.website_url, 200)) return NextResponse.json({ ok: true });

  const validSlugs = new Set(SERVICES.map((s) => s.slug));
  const services = Array.isArray(body.services)
    ? body.services.filter((s): s is string => typeof s === "string" && validSlugs.has(s)).slice(0, 20)
    : [];
  const budget = BUDGETS.includes(str(body.budget, 40)) ? str(body.budget, 40) : "";
  const timeline = TIMELINES.includes(str(body.timeline, 40)) ? str(body.timeline, 40) : "";
  const name = str(body.name, 120);
  const email = str(body.email, 254).toLowerCase();
  const company = str(body.company, 160);
  const website = str(body.website, 300);
  const country = str(body.country, 80);
  const details = str(body.details, 5000);

  if (!name) return fail("Please add your name.", 400);
  if (!EMAIL_RE.test(email)) return fail("Please add a valid email.", 400);
  if (details.length < 20) return fail("Tell me a bit more about the project (a couple of sentences).", 400);

  const key = process.env.RESEND_API_KEY;
  const to = process.env.BRIEF_TO_EMAIL;
  if (!key || !to) {
    console.error("[brief] RESEND_API_KEY or BRIEF_TO_EMAIL missing; brief not delivered");
    return fail("The form isn't connected yet. Please email me directly instead.", 503);
  }

  const serviceNames = services.map((s) => SERVICES.find((x) => x.slug === s)?.name ?? s);
  const rows: [string, string][] = [
    ["Name", name],
    ["Email", email],
    ["Company", company || "—"],
    ["Website", website || "—"],
    ["Country", country || "—"],
    ["Services", serviceNames.join(", ") || "—"],
    ["Budget", budget || "—"],
    ["Timeline", timeline || "—"],
  ];

  const html = `
    <div style="font-family:system-ui,sans-serif;max-width:620px">
      <h2 style="margin:0 0 16px">New project brief: ${esc(name)}${company ? ` (${esc(company)})` : ""}</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="padding:6px 12px 6px 0;color:#666;width:110px;vertical-align:top">${k}</td><td style="padding:6px 0">${esc(v)}</td></tr>`
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px">Project details</h3>
      <p style="white-space:pre-wrap;line-height:1.6">${esc(details)}</p>
    </div>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.BRIEF_FROM_EMAIL || "Project Brief <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New brief: ${name}${budget ? ` · ${budget}` : ""}${serviceNames[0] ? ` · ${serviceNames[0]}` : ""}`,
      html,
    }),
  });

  if (!res.ok) {
    console.error("[brief] Resend error", res.status, await res.text().catch(() => ""));
    return fail("Couldn't send right now. Please try again or email me directly.", 502);
  }

  return NextResponse.json({ ok: true });
}
