"use client";

import { useEffect, useRef, useState } from "react";
import { VOICE_AGENTS, VOICE_AGENT_LIMITS, type VoiceAgentPersona } from "@/lib/voiceAgents";

type Turn = { role: "user" | "assistant"; content: string };
type Status = "idle" | "recording" | "thinking" | "speaking" | "error" | "unsupported" | "limit";

/** Minimal shape of the (non-standard, vendor-prefixed) Web Speech API —
 *  it isn't in lib.dom.d.ts, so we type just what we use. Free, built into
 *  the browser: no API key, no per-message cost. Chrome/Edge only for
 *  recognition; most browsers support the synthesis (speaking) half. */
type SpeechRecognitionResultLike = { transcript: string };
type SpeechRecognitionEventLike = {
  results: { [i: number]: { [j: number]: SpeechRecognitionResultLike }; length: number };
};
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  maxAlternatives: number;
  onresult: ((e: SpeechRecognitionEventLike) => void) | null;
  onerror: ((e: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};

function getSpeechRecognitionCtor():
  | (new () => SpeechRecognitionLike)
  | undefined {
  if (typeof window === "undefined") return undefined;
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition) as
    | (new () => SpeechRecognitionLike)
    | undefined;
}

export default function VoiceAgentDemo({ compact = false }: { compact?: boolean }) {
  const [persona, setPersona] = useState<VoiceAgentPersona>(VOICE_AGENTS[0]);
  const [turns, setTurns] = useState<Turn[]>([]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const recognition = useRef<SpeechRecognitionLike | null>(null);
  const stopRequested = useRef(false);
  const heardSomething = useRef(false);

  useEffect(() => {
    const Ctor = getSpeechRecognitionCtor();
    const canSpeak = typeof window !== "undefined" && "speechSynthesis" in window;
    if (!Ctor || !canSpeak) setStatus("unsupported");
    return () => {
      recognition.current?.abort();
      window.speechSynthesis?.cancel();
    };
  }, []);

  function switchPersona(p: VoiceAgentPersona) {
    if (status === "recording") return;
    setPersona(p);
    setTurns([]);
    setError("");
    setStatus((s) => (s === "unsupported" ? s : "idle"));
  }

  function startRecording() {
    if (status === "recording" || status === "thinking" || status === "speaking") return;
    if (turns.length >= VOICE_AGENT_LIMITS.maxTurns * 2) {
      setStatus("limit");
      return;
    }
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setStatus("unsupported");
      return;
    }
    setError("");
    stopRequested.current = false;
    heardSomething.current = false;

    const rec = new Ctor();
    rec.lang = "en-US";
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    rec.onresult = (e) => {
      heardSomething.current = true;
      const transcript = e.results[e.results.length - 1]?.[0]?.transcript?.trim();
      if (transcript) void handleTranscript(transcript);
    };
    rec.onerror = (e) => {
      if (stopRequested.current) return;
      setStatus("error");
      setError(
        e.error === "not-allowed" || e.error === "permission-denied"
          ? "Microphone access was denied — check your browser's permission settings."
          : "Didn't catch that — check your microphone and try again."
      );
    };
    rec.onend = () => {
      if (!heardSomething.current && !stopRequested.current) {
        setStatus("idle");
      }
    };

    recognition.current = rec;
    try {
      rec.start();
      setStatus("recording");
    } catch {
      setStatus("error");
      setError("Couldn't start listening — please try again.");
    }
  }

  function stopRecording() {
    stopRequested.current = true;
    recognition.current?.stop();
  }

  async function handleTranscript(message: string) {
    setStatus("thinking");
    try {
      const res = await fetch("/api/voice-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ personaId: persona.id, message, history: turns }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        reply?: string;
        message?: string;
      };

      if (!res.ok || !data.ok) {
        if (res.status === 429 && /limit/i.test(data.message ?? "")) {
          setStatus("limit");
        } else {
          setStatus("error");
        }
        setError(data.message ?? "Something went wrong. Please try again.");
        return;
      }

      const reply = data.reply ?? "";
      setTurns((prev) => [
        ...prev,
        { role: "user", content: message },
        { role: "assistant", content: reply },
      ]);

      if (reply && "speechSynthesis" in window) {
        setStatus("speaking");
        const utter = new SpeechSynthesisUtterance(reply);
        utter.rate = persona.speechRate;
        utter.pitch = persona.speechPitch;
        utter.onend = () => setStatus("idle");
        utter.onerror = () => setStatus("idle");
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utter);
      } else {
        setStatus("idle");
      }
    } catch {
      setStatus("error");
      setError("Network error — please try again.");
    }
  }

  function reset() {
    stopRecording();
    window.speechSynthesis?.cancel();
    setTurns([]);
    setStatus("idle");
    setError("");
  }

  const busy = status === "recording" || status === "thinking" || status === "speaking";
  const atLimit = status === "limit" || turns.length >= VOICE_AGENT_LIMITS.maxTurns * 2;

  return (
    <div className={compact ? "" : "glass-panel p-6 sm:p-9"}>
      {/* persona picker */}
      <div className="flex flex-wrap gap-2">
        {VOICE_AGENTS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => switchPersona(p)}
            disabled={status === "recording"}
            className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${
              p.id === persona.id
                ? "border-gold-soft bg-gold-dim/30 text-gold"
                : "border-hairline-strong text-ink-soft hover:text-ink"
            }`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <p className="mt-2 text-[13px] text-ink-soft">{persona.tagline}</p>

      {/* conversation */}
      <div
        className={`mt-6 space-y-3 overflow-y-auto rounded-2xl border border-hairline bg-black/20 p-4 ${
          compact ? "max-h-[220px]" : "max-h-[340px]"
        }`}
      >
        {turns.length === 0 ? (
          <p className="text-[14px] italic text-ink-soft">&ldquo;{persona.greeting}&rdquo;</p>
        ) : (
          turns.map((t, i) => (
            <div
              key={i}
              className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-[14px] leading-relaxed ${
                t.role === "user"
                  ? "ml-auto bg-gold-dim/30 text-ink"
                  : "bg-white/[0.05] text-ink-soft"
              }`}
            >
              {t.content}
            </div>
          ))
        )}
      </div>

      {/* controls */}
      {status === "unsupported" ? (
        <p className="mt-6 text-[14px] text-ink-soft">
          Your browser doesn&rsquo;t support voice recognition for this demo. Try
          Chrome or Edge — or{" "}
          <a href="/contact" className="text-gold hover:opacity-80">
            book a call
          </a>{" "}
          instead.
        </p>
      ) : atLimit ? (
        <div className="mt-6 flex flex-col items-center gap-3 text-center">
          <p className="text-[14px] text-ink-soft">
            That&rsquo;s the demo limit for one conversation.
          </p>
          <div className="flex gap-3">
            <a
              href="/contact"
              className="inline-flex h-11 items-center rounded-full px-6 text-[14px] font-semibold text-navy-deep"
              style={{
                background:
                  "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
              }}
            >
              Book a Call
            </a>
            <button
              type="button"
              onClick={reset}
              className="inline-flex h-11 items-center rounded-full border border-hairline-strong px-6 text-[14px] font-medium text-ink-soft transition-colors hover:text-ink"
            >
              Start over
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 flex flex-col items-center gap-3">
          <button
            type="button"
            onMouseDown={startRecording}
            onMouseUp={stopRecording}
            onMouseLeave={() => status === "recording" && stopRecording()}
            onTouchStart={(e) => {
              e.preventDefault();
              startRecording();
            }}
            onTouchEnd={(e) => {
              e.preventDefault();
              stopRecording();
            }}
            disabled={status === "thinking" || status === "speaking"}
            className={`flex h-16 w-16 select-none items-center justify-center rounded-full border transition-all disabled:opacity-50 ${
              status === "recording"
                ? "scale-110 border-red-400/60 bg-red-500/20"
                : "border-gold-soft bg-gold-dim/20 hover:bg-gold-dim/30"
            }`}
            aria-label="Hold to talk"
          >
            <span
              className={`h-4 w-4 rounded-full ${
                status === "recording" ? "bg-red-400" : "bg-gold"
              }`}
            />
          </button>
          <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-ink-faint">
            {status === "recording"
              ? "Listening — release to send"
              : status === "thinking"
              ? "Thinking…"
              : status === "speaking"
              ? "Speaking…"
              : "Hold to talk"}
          </p>
          {turns.length > 0 && !busy && (
            <button
              type="button"
              onClick={reset}
              className="text-[12.5px] text-ink-faint underline-offset-2 hover:text-ink-soft hover:underline"
            >
              Start over
            </button>
          )}
        </div>
      )}

      {status === "error" && error && (
        <p className="mt-4 text-center text-[13px] text-[#f0a3a3]">{error}</p>
      )}
    </div>
  );
}
