import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { VOICE_AGENTS, VOICE_AGENT_LIMITS } from "@/lib/voiceAgents";

export const runtime = "nodejs";

/**
 * Free-tier voice agent: speech-to-text and text-to-speech both happen in
 * the browser via the free Web Speech API (see VoiceAgentDemo.tsx) — this
 * route only handles the actual thinking, via Google's Gemini API, which
 * has a genuinely free tier for light use (see GEMINI_API_KEY below).
 *
 * NOTE ON THE MODEL NAME: Google renames/retires model ids periodically —
 * if this route starts erroring with a "model not found" style message,
 * check https://ai.google.dev/gemini-api/docs/models for the current
 * fast/free-tier model name and update MODEL below.
 */
const MODEL = "gemini-3.5-flash-lite";

type Turn = { role: "user" | "assistant"; content: string };

// tiny in-memory limiter: 20 turns / 10 min / IP (per server instance) —
// generous enough for a real demo session, tight enough to bound cost.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 20;
}

function fail(message: string, status: number) {
  return NextResponse.json({ ok: false, message }, { status });
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (limited(ip)) return fail("Too many messages right now — try again in a few minutes.", 429);

  const geminiKey = process.env.GEMINI_API_KEY;
  if (!geminiKey) {
    console.error("[voice-agent] missing GEMINI_API_KEY");
    return fail("The voice demo isn't configured yet. Please try again later.", 503);
  }

  let body: { personaId?: unknown; message?: unknown; history?: unknown };
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  const personaId = String(body.personaId ?? "");
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const persona = VOICE_AGENTS.find((p) => p.id === personaId);
  if (!persona) return fail("Unknown agent.", 400);
  if (!message) return fail("Didn't catch anything — please try again.", 400);
  if (message.length > 2000) return fail("That message is too long for the demo.", 400);

  let history: Turn[] = [];
  if (Array.isArray(body.history)) {
    history = body.history
      .filter(
        (t): t is Turn =>
          !!t &&
          typeof t === "object" &&
          (t.role === "user" || t.role === "assistant") &&
          typeof t.content === "string"
      )
      .slice(-VOICE_AGENT_LIMITS.historyWindow);
  }

  if (history.length >= VOICE_AGENT_LIMITS.maxTurns * 2) {
    return fail("Demo limit reached for this conversation — book a call to keep talking.", 429);
  }

  const ai = new GoogleGenAI({ apiKey: geminiKey });

  let reply = "";
  try {
    const chat = ai.chats.create({
      model: MODEL,
      history: history.map((t) => ({
        role: t.role === "assistant" ? "model" : "user",
        parts: [{ text: t.content }],
      })),
      config: {
        systemInstruction: persona.systemPrompt,
        maxOutputTokens: 300,
      },
    });
    const result = await chat.sendMessage({ message });
    reply = (result.text ?? "").trim();
  } catch (err) {
    console.error("[voice-agent] gemini reply failed", err);
    return fail("The agent couldn't respond just now — please try again.", 502);
  }

  if (!reply) {
    return fail("The agent didn't have a reply — please try again.", 502);
  }

  return NextResponse.json({ ok: true, reply });
}
