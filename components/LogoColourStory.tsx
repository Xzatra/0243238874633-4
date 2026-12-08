import { useEffect, useRef, useState, type CSSProperties } from "react";

import waveIcon from "@/assets/global-ocean-five-wave-icon.png.asset.json";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { Button } from "@/components/ui/button";

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

const colourStories = [
  {
    name: "Pacific Blue",
    service: "Power Generation & Air Systems",
    colour: "var(--brand-deep)",
    description: "Reliable power generation and advanced air compression for demanding environments.",
  },
  {
    name: "Global Ocean Cyan",
    service: "Oxygen Systems",
    colour: "var(--brand-sky)",
    description: "Advanced oxygen generation, aeration and water quality systems that support life and performance.",
  },
  {
    name: "Global Ocean Red",
    service: "Service and Maintenance",
    colour: "var(--brand-red)",
    description: "Expert engineering, service and maintenance for safe, reliable operations.",
  },
  {
    name: "Global Ocean Navy",
    service: "Shipbuilding",
    colour: "var(--ink)",
    description: "High-quality vessel design and construction, built for the world's oceans.",
  },
  {
    name: "Ocean Blue",
    service: "Finance",
    colour: "var(--accent)",
    description: "Structured finance and commercial support to bring marine projects from ambition to operation.",
  },
] as const;

type StoryStyle = CSSProperties & { "--story-color": string };

/** The supplied five-wave mark, with an accessible interactive explanation of its colours. */
export function LogoColourStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const story = colourStories[active] ?? colourStories[0];

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.2 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible || paused || reducedMotion) return;
    const timer = window.setInterval(() => setActive((current) => (current + 1) % colourStories.length), 4200);
    return () => window.clearInterval(timer);
  }, [visible, paused, reducedMotion]);

  const sectionStyle: StoryStyle = { "--story-color": story.colour };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="logo-colour-story-title"
      className="relative overflow-hidden bg-ink pb-32 pt-24 text-ink-foreground md:pb-44 md:pt-32"
      style={sectionStyle}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      data-logo-colour-story
      data-visible={visible ? "true" : "false"}
      data-paused={paused || !visible || reducedMotion ? "true" : "false"}
    >
      <div className={wrap}>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <p className="eyebrow text-brand-sky">The story behind our logo</p>
            <h2 id="logo-colour-story-title" className="mt-6 max-w-3xl text-4xl leading-[1.04] md:text-6xl">
              Five flowing waves.<br /><em className="text-brand-sky">One Global Ocean.</em>
            </h2>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-ink-foreground/75 lg:col-span-5">
            Each wave carries a specialist capability. Different colours, one connected team, working together to deliver complete marine and aquaculture solutions.
          </p>
        </div>

        <div className="mt-14 grid items-center gap-14 lg:grid-cols-12 lg:gap-20">
          <div className="relative lg:col-span-6" data-colour-story-stage>
            <div className="relative flex min-h-[300px] items-center justify-center px-2 py-12 sm:min-h-[390px] sm:px-8">
              <div className="colour-story-entrance relative w-full max-w-lg">
              <img
                src={waveIcon.url}
                alt="Global Ocean five-wave icon"
                loading="lazy"
                className="colour-story-mark relative z-10 max-h-72 w-full max-w-lg object-contain"
              />
              </div>
            </div>
            <div className="relative mt-2 border-t border-ink-foreground/20 pt-6" aria-live="off">
              <div key={active} className="animate-in fade-in slide-in-from-bottom-2 duration-500">
                <p className="eyebrow text-ink-foreground/55">{story.name}</p>
                <p className="mt-3 font-display text-2xl md:text-3xl">{story.service}</p>
              </div>
              <div className="mt-6 h-px overflow-hidden bg-ink-foreground/15" aria-hidden="true">
                <div
                  key={active}
                  className="colour-story-progress h-full w-full origin-left bg-story"
                  style={{ animationPlayState: paused || !visible || reducedMotion ? "paused" : "running" }}
                />
              </div>
            </div>
            <div className="mt-8 grid grid-cols-5 gap-2" aria-hidden="true">
              {colourStories.map((item) => (
                <span key={item.name} className="h-1 bg-story" style={{ "--story-color": item.colour } as StoryStyle} />
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="border-t border-ink-foreground/20">
              {colourStories.map((item, index) => {
                const selected = active === index;
                return (
                  <Button
                    key={item.name}
                    variant="ghost"
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(index)}
                    className={`group grid h-auto w-full grid-cols-[2.5rem_1fr] gap-4 whitespace-normal rounded-none border-b border-ink-foreground/15 px-3 py-5 text-left font-normal text-ink-foreground transition-colors duration-300 hover:bg-ink-foreground/5 hover:text-ink-foreground sm:grid-cols-[3rem_1fr] sm:px-5 ${selected ? "bg-ink-foreground/8" : ""}`}
                    style={{ "--story-color": item.colour } as StoryStyle}
                  >
                    <span aria-hidden="true" className={`mt-1 size-7 border transition-all duration-300 sm:size-8 ${selected ? "scale-110 border-ink-foreground/70 bg-story" : "border-ink-foreground/45 bg-story/75 group-hover:scale-105"}`} />
                    <span>
                      <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                        <span className="font-display text-xl md:text-2xl">{item.service}</span>
                        <span className="eyebrow text-[0.6rem] text-ink-foreground/50">{item.name}</span>
                      </span>
                      <span className={`mt-2 block text-sm leading-relaxed transition-colors ${selected ? "text-ink-foreground/85" : "text-ink-foreground/60"}`}>
                        {item.description}
                      </span>
                    </span>
                  </Button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <WaveSweepNestedThin fillClassName="fill-background" />
    </section>
  );
}
