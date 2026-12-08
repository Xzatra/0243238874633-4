import { useState } from "react";
import { ArrowUpRight, ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FootprintMap } from "@/components/FootprintMap";
import { footprintCountries, footprintLocations } from "@/lib/footprint";

export function GlobalFootprint() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = footprintLocations.find(item => item.id === selected);
  return (
    <section id="global-footprint" aria-labelledby="global-footprint-title" className="bg-ink py-16 text-ink-foreground md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="eyebrow text-brand-sky">Global footprint & shipyards</p>
            <h2 id="global-footprint-title" className="mt-5 max-w-2xl text-3xl leading-tight md:text-4xl">Connected across borders.<br /><span className="text-brand-sky">Close to the work.</span></h2>
          </div>
          <a href="/start-project" className="eyebrow inline-flex w-fit shrink-0 items-center gap-3 border-b border-ink-foreground/40 pb-2 transition-colors hover:text-brand-sky">
            Discuss your build<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
        <div className="mt-10 grid border-y border-ink-foreground/20 lg:grid-cols-[300px_minmax(0,1fr)]">
          <div className="min-w-0 py-6 lg:border-r lg:border-ink-foreground/20 lg:pr-7">
            <p className="eyebrow mb-5 text-ink-foreground/60">Our network</p>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-1">
              {footprintCountries.map(region => (
                <li key={region.country}>
                  <Button variant="ghost" aria-pressed={selected === region.focusId} onClick={() => setSelected(region.focusId)} className={`h-auto w-full justify-start gap-3 whitespace-normal rounded-none border-t border-ink-foreground/15 px-0 py-4 text-left hover:bg-ink-foreground/5 hover:text-brand-sky ${selected === region.focusId ? "text-brand-sky" : "text-ink-foreground"}`}>
                    <MapPin className="size-4 shrink-0 text-brand-sky" />
                    <span className="min-w-0 flex-1"><span className="block text-sm">{region.country}</span></span>
                    <ArrowRight className={`size-4 shrink-0 ${selected === region.focusId ? "opacity-100" : "opacity-30"}`} />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <FootprintMap selected={selected} onSelect={setSelected} />
            <div aria-live="polite" className="flex min-h-20 flex-wrap items-center justify-between gap-3 border-t border-ink-foreground/20 px-4 py-4 lg:px-6">
              <div><p className="text-sm">{active ? active.country : "One connected international network."}</p><p className="mt-1 text-xs text-ink-foreground/55">Regional locations · Not individual facility addresses</p></div>
              <Button asChild variant="link" className="h-auto px-0 text-brand-sky"><a href="/start-project">Discuss a project <ArrowUpRight /></a></Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}