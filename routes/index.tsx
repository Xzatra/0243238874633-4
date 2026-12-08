import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef } from "react";
import hero from "@/assets/hero.jpg";
import oceanHero from "@/assets/ocean-hero.mp4.asset.json";
import workboat from "@/assets/workboat.jpg";
import { HomeFootprint } from "@/components/HomeFootprint";
import { WhatWeDo } from "@/components/WhatWeDo";
import { WhoWeAre } from "@/components/WhoWeAre";
import { Intelligence } from "@/components/Intelligence";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { OurCompanies } from "@/components/OurCompanies";
import { LogoColourStory } from "@/components/LogoColourStory";
import { ServicesReveal } from "@/components/ServicesReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Global Ocean | Supporting life, above and below the water" },
      {
        name: "description",
        content:
          "Vessel design, shipbuilding, marine systems, aquaculture infrastructure, engineering and lifecycle support under one accountable team.",
      },
      { property: "og:title", content: "Global Ocean | Complete Marine Solutions" },
      {
        property: "og:description",
        content: "Supporting life, above and below the water. Vessel design, shipbuilding, marine systems, aquaculture infrastructure, engineering and lifecycle support under one accountable team.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

function Cta({ children, href = "/start-project", solid = false, light = false }: { children: React.ReactNode; href?: string; solid?: boolean; light?: boolean }) {
  if (solid)
    return (
      <a href={href} className="group eyebrow inline-flex items-center gap-4 bg-brand-red px-7 py-5 text-accent-foreground transition-colors hover:bg-brand-deep">
        {children}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </a>
    );
  return (
    <a
      href={href}
      className={`group eyebrow inline-flex items-center gap-3 border-b pb-2 transition-colors ${
        light ? "border-ink-foreground/40 text-ink-foreground hover:border-brand-sky" : "border-foreground/30 hover:border-accent"
      }`}
    >
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Eyebrow({ n, children, light = false }: { n: string; children: React.ReactNode; light?: boolean }) {
  return (
    <p className={`eyebrow flex items-center gap-4 ${light ? "text-brand-sky" : "text-accent"}`}>
      <span className="text-brand-red">{n}</span>
      <span className={`h-px w-10 ${light ? "bg-ink-foreground/30" : "bg-foreground/20"}`} />
      {children}
    </p>
  );
}

function Index() {

  const heroVideo = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = heroVideo.current;
    if (!video) return;
    // Mobile browsers only autoplay when the muted property is set before play().
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const play = () => {
      if (!reduced.matches && video.paused) void video.play().catch(() => {});
    };
    const apply = () => (reduced.matches ? video.pause() : play());
    apply();
    video.addEventListener("loadeddata", play);
    video.addEventListener("canplay", play);
    document.addEventListener("visibilitychange", play);
    // Fallback for devices that block autoplay (e.g. low power mode): start on first touch.
    window.addEventListener("touchstart", play, { once: true, passive: true });
    reduced.addEventListener("change", apply);
    return () => {
      video.removeEventListener("loadeddata", play);
      video.removeEventListener("canplay", play);
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("touchstart", play);
      reduced.removeEventListener("change", apply);
    };
  }, []);

  return (
    <main className="bg-background text-foreground">
      <SiteHeader overlay />

      {/* 1 — Hero */}
      <section className="relative overflow-hidden bg-ink text-ink-foreground">
        <video
          ref={heroVideo}
          className="absolute inset-0 h-full w-full object-cover opacity-75 animate-in fade-in duration-[2000ms]"
          src={oceanHero.url}
          poster={hero}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/40" />
        <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-3 text-[10px] tracking-[0.3em] opacity-60 lg:flex">
          <span>ABOVE</span><span className="h-12 w-px bg-ink-foreground/40" /><span>ON</span><span className="h-12 w-px bg-ink-foreground/40" /><span>BELOW</span>
        </div>
        <div className={`${wrap} relative flex min-h-[85svh] flex-col justify-end pb-14 pt-40 md:min-h-[100svh]`}>
          <p className="eyebrow mb-6 text-brand-sky">Above. On. Below.</p>
          <h1 className="max-w-5xl text-5xl leading-[0.95] sm:text-7xl lg:text-[8.5rem]">
            Complete <em className="text-brand-sky">Marine</em> Solutions.
          </h1>
          <div className="mt-10 flex flex-col gap-8 border-t border-ink-foreground/20 pt-8 md:flex-row md:items-center md:justify-between">
            <p className="font-display text-xl opacity-90 md:text-2xl">Supporting life, above and below the water</p>
            <div className="flex flex-wrap items-center gap-8">
              <Cta solid>Start a project</Cta>
              <Cta light href="#solutions">Explore</Cta>
            </div>
          </div>
        </div>
      </section>

      <WhoWeAre />
      <ServicesReveal />
      <WhatWeDo />
      <LogoColourStory />
      <OurCompanies />
      <HomeFootprint />
      <Intelligence />

      {/* Final CTA */}
      <section id="start" className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={workboat} alt="" aria-hidden loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/50" />
        <div className={`${wrap} relative py-32 md:py-44`}>
          <p className="eyebrow text-brand-sky">Start a project</p>
          <h2 className="mt-6 max-w-3xl text-4xl leading-[1.02] md:text-6xl">Planning your next <em className="text-brand-sky">marine project?</em></h2>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-foreground/80">The best time to talk is before the project is fully defined.</p>
          <div className="mt-12 flex flex-wrap items-center gap-8">
            <Cta solid>Start a project</Cta>
            <Cta light href="/talk-to-a-specialist">Talk to a marine specialist</Cta>
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
