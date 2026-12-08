import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { FootprintMap } from "@/components/FootprintMap";
import { footprintCountries } from "@/lib/footprint";

export function HomeFootprint() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <section id="footprint-preview" aria-labelledby="home-footprint-title" className="relative overflow-hidden border-t-[24px] border-surface-white bg-ink pb-36 pt-16 text-ink-foreground md:pb-48 md:pt-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
          <div className="flex flex-col lg:pt-10">
            <p className="eyebrow text-brand-sky">Global footprint</p>
            <h2 id="home-footprint-title" className="mt-6 text-4xl leading-[1.05] tracking-normal md:text-6xl">Across oceans.<br /><span className="text-brand-sky">One connected team.</span></h2>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-ink-foreground/85">International reach. Local understanding. Our regional network connects the people, shipyard partners and expertise behind your marine operation.</p>
            <div className="mt-10">
              <Button asChild variant="link" className="mt-7 h-auto rounded-none border-b border-brand-sky/50 px-0 pb-3 text-base text-brand-sky hover:no-underline">
                <Link to="/global-footprint">Explore our global footprint <ArrowUpRight aria-hidden="true" /></Link>
              </Button>
            </div>
          </div>
          <div className="relative min-w-0 self-start">
            <FootprintMap selected={selected} onSelect={setSelected} />
            <div className="mt-5 flex items-center gap-4">
              <span aria-hidden="true" className="h-px w-10 bg-brand-red" />
              <p className="text-sm text-ink-foreground/65">Select a region to focus the map</p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-ink-foreground/20 pt-8">
          <p className="eyebrow mb-6 text-ink-foreground/60">Our regional network</p>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {footprintCountries.map((region, index) => (
              <li key={region.country}>
                <button
                  type="button"
                  onClick={() => setSelected(region.focusId)}
                  className={`w-full border-b border-ink-foreground/15 py-5 text-left transition-colors hover:text-brand-sky ${selected === region.focusId ? "text-brand-sky" : ""}`}
                >
                  <span className="flex items-baseline gap-4">
                    <span aria-hidden="true" className="text-xs text-brand-sky">{String(index + 1).padStart(2, "0")}</span>
                    <span className="flex-1">
                      <span className="block font-display text-lg tracking-normal md:text-xl">{region.country}</span>
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-xs leading-relaxed text-ink-foreground/50">Regional network locations, not individual facility addresses.</p>
        </div>
      </div>
      <WaveSweepNestedThin />
    </section>
  );
}
