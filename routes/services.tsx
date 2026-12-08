import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { AboutPhoto } from "@/components/AboutPhoto";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Button } from "@/components/ui/button";
import { companies } from "@/lib/companies";
import { companyProfiles } from "@/lib/company-profiles";
import { serviceColourStyles } from "@/lib/service-colours";
import shipyard from "@/assets/about-shipyard.jpg";

const serviceOverviews = companies.flatMap((service) => {
  const profile = companyProfiles[service.slug];
  return profile ? [{ service, profile }] : [];
});

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";
const description = "Explore Global Ocean shipbuilding, air, power, oxygen, service and maintenance, and finance services, brought together around one accountable team.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Marine & Aquaculture Services | Global Ocean" },
      { name: "description", content: description },
      { property: "og:title", content: "Six specialist services. One Global Ocean." },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <SiteHeader />
      <main className="bg-surface-white text-ink [&_h1]:tracking-normal [&_h2]:tracking-normal [&_h3]:tracking-normal">
        <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
          <div className="absolute inset-0 -z-20">
            <AboutPhoto src={shipyard} alt="Illustrative coastal shipyard with a commercial workboat and construction cranes" priority className="h-full" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/80 to-ink/35" />
          <div className={wrap}>
            <div className="border-t border-ink-foreground/25 pb-32 pt-16 md:pb-44 md:pt-24">
              <p className="eyebrow text-brand-sky">Global Ocean services</p>
              <h1 className="mt-6 max-w-5xl text-5xl leading-[1.04] md:text-7xl">
                Six specialist services.<br />
                <em className="text-brand-sky">One Global Ocean.</em>
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-foreground/85 md:text-xl">
                From the vessel and the systems within it to ongoing service, maintenance and finance, every capability works together around your operation.
              </p>
              <p className="mt-8 border-l-2 border-brand-red pl-5 font-display text-xl md:text-2xl">One brief. One connected team.</p>
            </div>
          </div>
          <WaveSweepNestedThin />
        </section>

        <nav aria-label="Services at a glance" className="border-b border-ink/15 bg-surface-white">
          <div className={`${wrap} grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6`}>
            {companies.map((service, index) => (
              <a
                key={service.slug}
                href={`#service-${service.slug}`}
                style={serviceColourStyles[service.colour]}
                className="group flex min-h-24 flex-col justify-center border-b border-ink/10 py-5 pr-3 transition-colors odd:border-r odd:border-ink/10 md:[&:nth-child(3n)]:border-r-0 xl:border-b-0 xl:border-r xl:[&:nth-child(3n)]:border-r xl:last:border-r-0"
              >
                <span className="text-xs text-service-text">0{index + 1}</span>
                <span className="mt-2 flex items-center gap-2 text-sm font-semibold leading-snug transition-colors group-hover:text-service-text">
                  {service.name}
                  <ArrowRight className="size-3.5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </a>
            ))}
          </div>
        </nav>

        <div aria-label="All Global Ocean services">
          {serviceOverviews.map(({ service, profile }, index) => {
            const reversed = index % 2 === 1;
            return (
              <section
                key={service.slug}
                id={`service-${service.slug}`}
                aria-labelledby={`service-title-${service.slug}`}
                style={serviceColourStyles[service.colour]}
                data-service-overview={service.slug}
                className={`scroll-mt-24 border-b border-t-4 border-ink/15 border-t-service py-20 md:py-28 ${reversed ? "bg-background" : "bg-surface-white"}`}
              >
                <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12 lg:gap-20`}>
                  <div className={`relative lg:col-span-6 ${reversed ? "lg:order-2" : ""}`} data-service-image>
                    <AboutPhoto src={profile.hero} alt={profile.heroAlt} className="aspect-[4/3]" />
                    <div className="absolute bottom-0 left-0 bg-service px-5 py-4 font-display text-2xl text-service-foreground" aria-hidden="true">
                      0{index + 1}
                    </div>
                  </div>

                  <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`} data-service-copy>
                    <p className="eyebrow text-service-text">{service.sector}</p>
                    <h2 id={`service-title-${service.slug}`} className="mt-6 text-4xl leading-tight md:text-6xl">{service.name}</h2>
                    <p className="mt-5 font-display text-2xl leading-snug md:text-3xl">
                      {profile.headline} <em className="text-service-text">{profile.emphasis}</em>
                    </p>
                    <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{service.lede}</p>

                    <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2" aria-label={`${service.name} capabilities`}>
                      {profile.capabilities.map((capability) => (
                        <li key={capability.title} className="flex items-start gap-3 border-t border-ink/15 pt-4 text-sm font-semibold leading-relaxed">
                          <span className="mt-2 h-px w-5 shrink-0 bg-service" aria-hidden="true" />
                          {capability.title}
                        </li>
                      ))}
                    </ul>

                    <Button asChild variant="link" className="group mt-9 h-auto rounded-none border-b border-ink/30 px-0 pb-3 pt-2 text-base text-ink hover:border-service hover:text-service-text hover:no-underline">
                      <Link to="/companies/$slug" params={{ slug: service.slug }}>
                        Explore {service.name}
                        <ArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        <section className="bg-ink py-20 text-ink-foreground md:py-28">
          <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:items-end`}>
            <div className="lg:col-span-7">
              <p className="eyebrow text-brand-sky">Bring the right team around your project</p>
              <h2 className="mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">Start with the operation.<br /><em className="text-brand-sky">We will connect the capability.</em></h2>
            </div>
            <div className="flex flex-wrap gap-5 lg:col-span-5 lg:justify-end">
              <Button asChild className="h-auto rounded-none bg-brand-red px-6 py-4 text-accent-foreground transition-colors hover:bg-brand-deep">
                <Link to="/start-project">Start a project <ArrowUpRight /></Link>
              </Button>
              <Button asChild variant="link" className="h-auto rounded-none px-0 py-4 text-ink-foreground hover:text-brand-sky">
                <Link to="/talk-to-a-specialist">Talk to a specialist <ArrowRight /></Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
