import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import workboat from "@/assets/workboat.jpg";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { ProjectEnquiry } from "@/components/ProjectEnquiry";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/start-project")({
  head: () => ({ meta: [
    { title: "Start a Marine Project · Global Ocean" },
    { name: "description", content: "Discuss your vessel, engineering, marine systems or aquaculture infrastructure project with Global Ocean." },
    { property: "og:title", content: "Start a Marine Project · Global Ocean" },
    { property: "og:description", content: "Tell us what you are building. One connected team for marine design, construction and support." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: StartProject,
});

function StartProject() {
  const [submitted, setSubmitted] = useState(false);
  return <><SiteHeader /><main className="relative min-h-screen overflow-hidden bg-ink text-ink-foreground">
    <img src={workboat} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-20" />
    <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/60" />
    <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
      <section className="border-t border-ink-foreground/20 py-20 pb-44 md:py-28 md:pb-56">
        {!submitted && <>
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.28em] text-brand-sky">Start a project</p>
          <h1 className="mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">What are you <span className="text-brand-sky">building?</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-foreground/75">You don’t need a fully defined project to start the conversation.</p>
        </>}
        <ProjectEnquiry onSubmitted={() => setSubmitted(true)} />
      </section>
      </div>
      <WaveSweepNestedThin fillClassName="fill-background" />
    </main><SiteFooter /></>;
}
