import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BrandWave } from "@/components/BrandWave";
import { SpecialistRequest } from "@/components/SpecialistRequest";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/talk-to-a-specialist")({
  head: () => ({ meta: [
    { title: "Talk to a Marine Specialist · Global Ocean" },
    { name: "description", content: "Request a conversation with a Global Ocean marine specialist. Share your project, location and preferred time of day." },
    { property: "og:title", content: "Talk to a Marine Specialist · Global Ocean" },
    { property: "og:description", content: "Tell us what you would like to discuss, your location and whether morning or afternoon suits you." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: TalkSpecialist,
});

function TalkSpecialist() {
  const [submitted, setSubmitted] = useState(false);
  return <><SiteHeader /><main className="relative min-h-screen bg-ink text-ink-foreground">
    <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
      <section className="border-t border-ink-foreground/20 pb-32 pt-16 md:pb-40 md:pt-20">
        {!submitted && <><p className="font-sans text-base font-semibold uppercase tracking-[0.22em] text-brand-sky">Let’s talk</p>
        <h1 className="mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">Talk to a <span className="text-brand-sky">marine specialist</span></h1>
        <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink-foreground/75">Bring your project at any stage, from first idea to tender. Our team will be in touch to arrange a conversation.</p></>}
        <SpecialistRequest onSubmitted={() => setSubmitted(true)} />
      </section>
      </div>
      <BrandWave />
    </main><SiteFooter /></>;
}
