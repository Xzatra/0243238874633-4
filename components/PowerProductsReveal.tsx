import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { powerProducts } from "@/lib/power-products";

type Product = { title: string; description: string; image: string; alt: string };

export function PowerProductsReveal({ products = powerProducts, serviceName = "Power Generation", id = "power" }: { products?: readonly Product[]; serviceName?: string; id?: string }) {
  const [selected, setSelected] = useState(0);
  return (
    <section aria-labelledby={`${id}-products-title`} data-product-service={id} data-power-products={id === "power" ? "" : undefined} data-air-products={id === "air" ? "" : undefined} className="relative overflow-hidden bg-ink pb-32 pt-24 text-ink-foreground md:pb-44 md:pt-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <p className="eyebrow text-ink-foreground/70">{serviceName}</p>
        <h2 id={`${id}-products-title`} className="mt-6 text-4xl leading-tight md:text-6xl">Our products.</h2>
        <div className="mt-12 flex flex-col gap-2 lg:h-[620px] lg:flex-row">
          {products.map((product, index) => {
            const active = selected === index;
            return (
              <div key={product.title} onMouseEnter={() => setSelected(index)} className={`relative overflow-hidden border transition-[flex-grow,min-height,border-color] duration-700 motion-reduce:transition-none lg:basis-0 ${active ? "min-h-[460px] border-service lg:flex-[6]" : "min-h-[120px] border-ink-foreground/25 lg:flex-1"}`}>
                <img src={product.image} alt={product.alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-75" : "opacity-20"}`} />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
                <Button variant="ghost" aria-label={`Show ${product.title}`} aria-pressed={active} onClick={() => setSelected(index)} onFocus={() => setSelected(index)} className="absolute inset-0 h-full w-full items-start justify-start rounded-none p-5 text-ink-foreground hover:bg-transparent hover:text-ink-foreground focus-visible:ring-inset focus-visible:ring-ink-foreground">
                  <span className="flex w-full items-center justify-between"><span className="border-b-2 border-service pb-2">{String(index + 1).padStart(2, "0")}</span>{active ? <Minus /> : <Plus />}</span>
                  {!active && <span className="absolute inset-y-0 left-16 right-12 flex items-center whitespace-normal text-left font-display text-lg lg:inset-y-auto lg:bottom-8 lg:left-1/2 lg:right-auto lg:max-h-[470px] lg:-translate-x-1/2 lg:[writing-mode:vertical-rl]">{product.title}</span>}
                </Button>
                {active && <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-8"><h3 className="max-w-xl text-3xl leading-tight md:text-4xl">{product.title}</h3><p className="mt-5 max-w-xl text-base leading-relaxed text-ink-foreground/85">{product.description}</p></div>}
              </div>
            );
          })}
        </div>
        <Button asChild className="mt-9 h-auto rounded-none border border-ink-foreground/40 bg-service px-6 py-4 text-service-foreground hover:bg-service hover:opacity-90"><Link to="/talk-to-a-specialist">Talk to a specialist <ArrowUpRight /></Link></Button>
      </div>
      <WaveSweepNestedThin fillClassName="fill-surface-white" accentClassName="fill-service" />
    </section>
  );
}