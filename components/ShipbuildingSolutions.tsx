import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AboutPhoto } from "@/components/AboutPhoto";
import { Button } from "@/components/ui/button";
import type { CompanyProfile } from "@/lib/company-profiles";

type Props = { solutions: NonNullable<CompanyProfile["shipbuildingSolutions"]> };

export function ShipbuildingSolutions({ solutions }: Props) {
  return (
    <section aria-labelledby="shipbuilding-solutions-title" className="bg-surface-white py-20 text-ink md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-service-text">Specialised shipbuilding solutions</p>
            <h2 id="shipbuilding-solutions-title" className="mt-6 text-4xl leading-tight md:text-5xl">Purpose built vessels.<br /><em className="text-service-text">Designed around the operation.</em></h2>
            <p className="mt-8 text-lg leading-relaxed text-ink/75">Global Ocean specialises in the design, engineering and construction of commercial vessels for marine, aquaculture and industrial operations, delivering innovative, reliable and purpose built solutions for clients worldwide.</p>
            <div className="mt-10"><AboutPhoto src={solutions.image} alt={solutions.imageAlt} className="aspect-[3/2]" /></div>
          </div>
          <div className="lg:col-span-6">
            <p className="eyebrow border-b border-ink/20 pb-5 text-ink/60">Our vessel capabilities</p>
            <ol className="grid sm:grid-cols-2 sm:gap-x-7">
              {solutions.vessels.map((vessel, index) => (
                <li key={vessel} className="flex items-start gap-4 border-b border-ink/15 py-6">
                  <span aria-hidden="true" className="pt-1 text-sm text-service-text">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="text-xl leading-snug md:text-2xl">{vessel}</h3>
                </li>
              ))}
            </ol>
            <div className="mt-8 border-l-2 border-service pl-5">
              <h3 className="text-2xl">Complete project management</h3>
              <p className="mt-3 text-base leading-relaxed text-ink/70">From design and procurement to construction, commissioning and delivery, one experienced team brings the entire shipbuilding project together.</p>
            </div>
            <Button asChild className="mt-8 h-auto rounded-none bg-service px-6 py-4 text-service-foreground hover:opacity-90"><Link to="/talk-to-a-specialist">Talk to a specialist <ArrowUpRight /></Link></Button>
          </div>
        </div>
        {solutions.vesselImages && (
          <div className="mt-16 grid gap-5 sm:grid-cols-3 md:mt-20">
            {solutions.vesselImages.map(photo => (
              <AboutPhoto key={photo.src} src={photo.src} alt={photo.alt} className="aspect-[3/2]" />
            ))}
          </div>
        )}
        <dl className="mt-16 grid gap-x-10 border-t border-ink/20 pt-4 md:mt-20 md:grid-cols-2 lg:grid-cols-3">
          {solutions.strengths.map(strength => (
            <div key={strength.title} className="border-b border-ink/15 py-7">
              <dt className="font-display text-2xl">{strength.title}</dt>
              <dd className="mt-3 text-base leading-relaxed text-ink/70">{strength.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}