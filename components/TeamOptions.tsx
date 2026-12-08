import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { team } from "@/lib/team";
import { useCarouselInteraction } from "@/hooks/use-carousel-interaction";

export function TeamOptions() {
  const [playing, setPlaying] = useState(true);
  const interaction = useCarouselInteraction();
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const section = useRef<HTMLElement>(null);
  const autoplay = useRef(Autoplay({ delay: 4000, playOnInit: false, stopOnInteraction: false, stopOnFocusIn: false }));
  const [carouselRef, carousel] = useEmblaCarousel({ loop: true, align: "start", duration: 45 }, [autoplay.current]);
  const advance = (direction: number) => {
    if (direction < 0) carousel?.scrollPrev(reducedMotion);
    else carousel?.scrollNext(reducedMotion);
    if (autoplay.current.isPlaying()) autoplay.current.reset();
  };

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    const updateTab = () => setTabVisible(!document.hidden);
    updateTab();
    document.addEventListener("visibilitychange", updateTab);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? false), { threshold: 0.15 });
    if (section.current) observer.observe(section.current);
    return () => { preference.removeEventListener("change", update); document.removeEventListener("visibilitychange", updateTab); observer.disconnect(); };
  }, []);

  useEffect(() => {
    if (!carousel) return;
    const player = autoplay.current;
    const syncPlayback = () => {
      if (playing && !interaction.active && !focused && visible && tabVisible && !reducedMotion) player.play();
      else player.stop();
    };
    syncPlayback();
    carousel.on("reInit", syncPlayback);
    carousel.on("pointerDown", interaction.hold);
    carousel.on("pointerUp", interaction.release);
    return () => {
      carousel.off("reInit", syncPlayback);
      carousel.off("pointerDown", interaction.hold);
      carousel.off("pointerUp", interaction.release);
      player.stop();
    };
  }, [carousel, playing, interaction.active, interaction.hold, interaction.release, focused, visible, tabVisible, reducedMotion]);

  return (
    <section ref={section} id="our-team" aria-label="Global Ocean team" aria-roledescription="carousel" className="bg-ink py-20 text-ink-foreground md:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-8">
          <div><p className="eyebrow text-brand-sky">Our people</p><h2 className="mt-5 text-4xl md:text-5xl">Expertise has a human side.</h2></div>
          <Button asChild variant="link" className="h-auto max-w-full whitespace-normal rounded-none border-b border-ink-foreground/40 px-0 pb-3 text-ink-foreground hover:no-underline">
            <Link to="/team">Meet the rest of the team<ArrowUpRight /></Link>
          </Button>
        </div>
        <div>
          <div ref={carouselRef} className="overflow-hidden [overscroll-behavior-x:contain]" onPointerMove={e => { if (e.buttons === 0) interaction.move(); }} onPointerLeave={interaction.release}
            onFocusCapture={() => setFocused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false); }}>
          <ul className="-ml-4 flex touch-pan-y" aria-live="off">
            {team.map((person, index) => {
              return <li key={person.name} aria-label={`${index + 1} of ${team.length}: ${person.name}`} aria-roledescription="slide" className="min-w-0 shrink-0 grow-0 basis-full pl-4 sm:basis-1/3">
                <div className="relative overflow-hidden bg-ink">
                <img src={person.portrait} alt={person.name} loading="eager" decoding="async" draggable={false} className="aspect-[4/5] w-full object-cover object-top" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink via-ink/80 to-transparent px-6 pb-6 pt-20">
                  <h3 className="text-2xl">{person.name}</h3>{person.role && <p className="mt-2 text-xs text-ink-foreground/80">{person.role}</p>}
                </div>
                </div>
              </li>;
            })}
          </ul>
          </div>
          <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink-foreground/20 pt-5">
            <a href="/start-project" className="eyebrow inline-flex items-center gap-3 border-b border-ink-foreground/40 pb-2 transition-colors hover:border-brand-sky hover:text-brand-sky">Work with this team<ArrowUpRight className="size-4" aria-hidden="true" /></a>
            <div className="flex shrink-0 items-center gap-2">
              <Button variant="ghost" size="icon" aria-label="Previous team member" title="Previous team member" onClick={() => advance(-1)}><ArrowLeft /></Button>
              {!reducedMotion && <Button variant="ghost" size="icon" aria-label={playing ? "Pause team rotation" : "Play team rotation"} title={playing ? "Pause team rotation" : "Play team rotation"} onClick={() => setPlaying(p => !p)}>{playing ? <Pause /> : <Play />}</Button>}
              <Button variant="ghost" size="icon" aria-label="Next team member" title="Next team member" onClick={() => advance(1)}><ArrowRight /></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
