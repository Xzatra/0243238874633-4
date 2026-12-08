import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { shipbuildingProducts } from "@/lib/shipbuilding-products";

export function ShipbuildingProductsReveal() {
  const [selected, setSelected] = useState([0, 5]);
  return (
    <section aria-labelledby="shipbuilding-products-title" data-shipbuilding-products className="relative overflow-hidden bg-ink pb-32 pt-24 text-ink-foreground md:pb-44 md:pt-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow text-ink-foreground/70">Shipbuilding</p>
        <h2 id="shipbuilding-products-title" className="mt-6 text-4xl leading-tight md:text-6xl">Our products.</h2>
        <div className="mt-12 space-y-5">
          {[0, 1].map(row => (
            <div key={row} className="flex flex-col gap-2 lg:h-[580px] lg:flex-row">
              {shipbuildingProducts.slice(row * 5, row * 5 + 5).map((product, offset) => {
                const index = row * 5 + offset;
                const active = selected[row] === index;
                const select = () => setSelected(current => current.map((value, i) => i === row ? index : value));
                return (
                  <div key={product.title} onMouseEnter={select} className={`relative overflow-hidden border border-ink-foreground/25 transition-[flex-grow,min-height] duration-700 motion-reduce:transition-none lg:basis-0 ${active ? "min-h-[440px] lg:flex-[5]" : "min-h-[104px] lg:flex-1"}`}>
                    <img src={product.image} alt={product.alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-75" : "opacity-20"}`} />
                    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
                    <Button variant="ghost" aria-label={`Show ${product.title}`} aria-pressed={active} onClick={select} onFocus={select} className="absolute inset-0 h-full w-full items-start justify-start rounded-none p-5 text-ink-foreground hover:bg-transparent hover:text-ink-foreground focus-visible:ring-inset focus-visible:ring-ink-foreground">
                      <span className="flex w-full items-center justify-between"><span>{String(index + 1).padStart(2, "0")}</span>{active ? <Minus /> : <Plus />}</span>
                      {!active && <span className="absolute inset-y-0 left-16 right-12 flex items-center whitespace-normal text-left font-display text-lg lg:inset-y-auto lg:bottom-8 lg:left-1/2 lg:right-auto lg:max-h-[430px] lg:-translate-x-1/2 lg:[writing-mode:vertical-rl]">{product.title}</span>}
                    </Button>
                    {active && <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-8"><h3 className="max-w-xl text-3xl leading-tight md:text-4xl">{product.title}</h3><p className="mt-5 max-w-xl text-base leading-relaxed text-ink-foreground/85">{product.description}</p></div>}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
        <Button asChild variant="link" className="mt-9 h-auto rounded-none border-b border-ink-foreground/40 px-0 py-3 text-ink-foreground hover:text-ink-foreground hover:no-underline"><Link to="/talk-to-a-specialist">Talk to a specialist <ArrowUpRight /></Link></Button>
      </div>
      <WaveSweepNestedThin fillClassName="fill-surface-white" />
    </section>
  );
}