import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/sections/Footer";
import PageHeader from "@/components/PageHeader";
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
      <Navbar />
      <main className="relative bg-bg pb-24">
        <PageHeader eyebrow="Live Demo" title="Talk to an" accent="AI agent.">
          <p>
            This is the same kind of voice agent behind the{" "}
            <Link href="/projects" className="text-gold hover:opacity-80">
              AI Voice Receptionist
            </Link>{" "}
            case study — pick a persona, hold the button, and speak. It really
            listens, really thinks, and really talks back.
          </p>
        </PageHeader>

        <section className="pt-16">
          <div className={WRAP}>
            <VoiceAgentDemo />

            <p className="mt-6 text-center text-[12.5px] text-ink-faint">
              Voice recognition and speech by your browser · conversation by
              Gemini · built by Kashan Iqbal. Nothing you say here is stored
              beyond this session.
            </p>

            <div className="mt-12 text-center">
              <p className="text-[15px] text-ink-soft">
                Want one of these built for your business?
              </p>
              <Link
                href="/services"
                className="mt-4 inline-flex h-[50px] items-center rounded-full px-8 text-[14.5px] font-semibold text-navy-deep"
                style={{
                  background:
                    "linear-gradient(135deg, #e8c98a 0%, #d4af6a 60%, #a3854f 100%)",
                }}
              >
                See Services →
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
