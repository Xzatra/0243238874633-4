import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { Button } from "@/components/ui/button";
import { companies } from "@/lib/companies";
import { serviceColourStyles } from "@/lib/service-colours";

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

/** The approved homepage expanding-panel section showcasing all six services. */
export function ServicesReveal() {
  const id = "services-reveal";
  const [selected, setSelected] = useState(0);

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="relative overflow-hidden bg-ink pb-40 pt-24 text-ink-foreground md:pb-56 md:pt-32"
    >
      <div className={wrap}>
        <div className="mb-12 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p className="eyebrow text-brand-sky">Our services</p>
            <h2 id={`${id}-title`} className="mt-6 text-4xl leading-tight tracking-normal md:text-6xl">
              Specialist services.<br />One connected team.
            </h2>
          </div>
          <div className="max-w-md">
            <p className="font-display text-xl leading-snug text-brand-sky md:text-2xl">
              Shipbuilding, systems, service and finance, brought together around the needs of your operation.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink-foreground/75">
              Explore each service, or bring them together through one accountable Global Ocean team.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 lg:h-[560px] lg:flex-row" aria-label="Global Ocean services">
          {companies.map((service, index) => {
            const active = selected === index;
            return (
              <div
                key={service.slug}
                onMouseEnter={() => setSelected(index)}
                className={`relative overflow-hidden border transition-[flex-grow,min-height,border-color] duration-700 motion-reduce:transition-none lg:basis-0 ${active ? "min-h-[420px] lg:flex-[5]" : "min-h-[84px] border-ink-foreground/20 lg:flex-1"}`}
                style={{
                  ...serviceColourStyles[service.colour],
                  borderColor: active ? "var(--service-on-dark)" : undefined,
                }}
              >
                <img
                  src={service.image}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${active ? "opacity-70" : "opacity-15"}`}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/10" />
                <Button
                  variant="ghost"
                  aria-pressed={active}
                  aria-label={`Show ${service.name}`}
                  onClick={() => setSelected(index)}
                  onFocus={() => setSelected(index)}
                  className="absolute inset-0 h-full w-full items-start justify-start rounded-none p-5 text-ink-foreground hover:bg-transparent hover:text-ink-foreground focus-visible:ring-inset focus-visible:ring-brand-sky"
                >
                  <span className="flex w-full items-center justify-between">
                    <span className="text-lg text-[color:var(--service-on-dark)]">0{index + 1}</span>
                    {active ? <Minus /> : <Plus />}
                  </span>
                  {!active && (
                    <span className="absolute left-16 top-6 text-left text-xl lg:bottom-8 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:[writing-mode:vertical-rl]">
                      {service.name}
                    </span>
                  )}
                </Button>
                {active && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-6 md:p-8">
                    <h3 className="max-w-xl text-4xl tracking-normal md:text-6xl">{service.name}</h3>
                    <p className="mt-4 max-w-md text-base leading-relaxed text-ink-foreground/85">{service.summary}</p>
                    <Link
                      to="/companies/$slug"
                      params={{ slug: service.slug }}
                      className="pointer-events-auto relative z-10 mt-6 inline-flex items-center gap-3 border-b pb-2 text-sm font-semibold uppercase tracking-[0.16em] transition-opacity hover:opacity-75"
                      style={{ color: "var(--service-on-dark)", borderColor: "var(--service-on-dark)" }}
                    >
                      Explore {service.name}
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <WaveSweepNestedThin fillClassName="fill-background" />
    </section>
  );
}
