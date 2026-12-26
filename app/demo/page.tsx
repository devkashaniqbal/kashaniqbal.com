import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import VoiceAgentDemo from "@/components/VoiceAgentDemo";

export const metadata: Metadata = {
  title: "Talk to an AI Agent",
  description:
    "A live voice AI demo — pick an agent, hold the button, and have a real spoken conversation powered by Gemini.",
  alternates: { canonical: "/demo" },
};

const WRAP = "mx-auto w-full max-w-[900px] px-6 sm:px-10";

export default function DemoPage() {
  return (
    <>
      <Navbar theme="bold" />
      <main className="relative bg-bold-bg pb-24 pt-40 sm:pt-48">
        <div className={`${WRAP} pb-16`}>
          <h1 className="font-sans text-[clamp(2.2rem,5vw,3.8rem)] font-[900] uppercase leading-[0.98] tracking-tight text-bold-ink">
            Talk to an <span className="text-bold-signal">AI agent.</span>
          </h1>
          <p className="mt-6 text-[16px] leading-relaxed text-bold-ink-dim">
            This is the same kind of voice agent behind the{" "}
            <Link href="/work/ai-voice-receptionist" className="text-bold-lime hover:opacity-80">
              AI Voice Receptionist
            </Link>{" "}
            case study — pick a persona, hold the button, and speak. It really
            listens, really thinks, and really talks back.
          </p>
        </div>

        <section>
          <div className={WRAP}>
            <VoiceAgentDemo />

            <p className="mt-6 text-center text-[12.5px] text-bold-ink-dim">
              Voice recognition and speech by your browser · conversation by
              Gemini · built by Kashan Iqbal. Nothing you say here is stored
              beyond this session.
            </p>

            <div className="mt-12 text-center">
              <p className="text-[15px] text-bold-ink-dim">
                Want one of these built for your business?
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex h-[50px] items-center rounded-full bg-bold-signal px-8 text-[14.5px] font-semibold text-bold-ink transition-colors hover:bg-bold-signal-soft"
              >
                See Services →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer theme="bold" />
    </>
  );
}
