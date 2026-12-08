import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { companies } from "@/lib/companies";
import { serviceColourStyles } from "@/lib/service-colours";

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

const tab = (active: boolean) =>
  [
    "eyebrow whitespace-nowrap rounded-full border px-4 py-2.5 transition-colors",
    active
      ? "border-service bg-service text-service-foreground"
      : "border-ink/20 text-ink/60 hover:border-ink/40 hover:text-ink",
    // Desktop: replace the chips with the underline tab treatment.
    "md:-mb-px md:border-x-0 md:border-t-0 md:border-b-2 md:px-0 md:py-0 md:pb-4 md:rounded-none",
    active
      ? "md:border-service md:bg-transparent md:text-service-text"
      : "md:border-transparent md:bg-transparent md:text-ink/50 md:hover:border-ink/30 md:hover:text-ink",
  ].join(" ");

/** The Showcase: white split, large photo swaps with the selected company. */
export function OurCompanies() {
  const [active, setActive] = useState(0);
  const c = companies[active]!;

  return (
    <section id="companies" className="bg-background py-24 text-ink md:py-32" style={serviceColourStyles[c.colour]}>
      <div className={wrap}>
        <p className="eyebrow text-service-text">Our services</p>
        <h2 className="mt-6 max-w-3xl text-4xl leading-[1.05] md:text-6xl">
          Explore what each service <em className="text-service-text">brings to the water.</em>
        </h2>

        <div className="mt-12 flex flex-wrap gap-2 md:mt-14 md:gap-x-8 md:gap-y-0 md:border-b md:border-ink/15">
          {companies.map((o, i) => (
            <button
              key={o.slug}
              type="button"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              className={tab(active === i)}
            >
              {o.name}
            </button>
          ))}
        </div>

        <div className="mt-12 grid items-center gap-12 md:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden md:col-span-7">
            {companies.map((o, i) => (
              <img
                key={o.slug}
                src={o.image}
                alt={`Global Ocean ${o.name}`}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ${
                  active === i ? "scale-100 opacity-100" : "scale-105 opacity-0"
                }`}
              />
            ))}
          </div>

          <div key={c.slug} className="animate-in fade-in slide-in-from-bottom-2 duration-500 md:col-span-5">
            <p className="text-sm uppercase tracking-[0.2em] text-service-text">{c.sector}</p>
            <h3 className="mt-4 min-h-[5rem] font-display text-4xl md:min-h-[6rem] md:text-5xl">
              <strong>{c.name}</strong>
            </h3>
            <p className="mt-6 min-h-[9.5rem] border-l-2 border-service pl-5 text-lg leading-relaxed text-ink/80 md:min-h-[8.5rem]">
              {c.lede}
            </p>
            <Link
              to="/companies/$slug"
              params={{ slug: c.slug }}
              className="eyebrow group mt-10 inline-flex min-h-[4.5rem] items-center justify-between gap-4 bg-service px-7 py-5 text-service-foreground transition-opacity hover:opacity-90 max-md:w-full md:min-h-0 md:flex-nowrap md:justify-center"
            >
              Explore {c.name} <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
