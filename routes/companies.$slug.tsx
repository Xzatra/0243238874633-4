import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { AboutPhoto } from "@/components/AboutPhoto";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import logoDarkText from "@/assets/logo-dark-text.png";
import { companies, getCompany } from "@/lib/companies";
import { companyProfiles } from "@/lib/company-profiles";
import { ShipbuildingSolutions } from "@/components/ShipbuildingSolutions";
import { ShipbuildingProductsReveal } from "@/components/ShipbuildingProductsReveal";
import { PowerProductsReveal } from "@/components/PowerProductsReveal";
import { OxygenProductsReveal } from "@/components/OxygenProductsReveal";
import { airProducts } from "@/lib/air-products";
import { maintenanceProducts } from "@/lib/maintenance-products";
import { serviceColourStyles } from "@/lib/service-colours";

export const Route = createFileRoute("/companies/$slug")({
  loader: ({ params }) => {
    if (params.slug === "systems") {
      throw redirect({ to: "/companies/$slug", params: { slug: "oxygen" }, replace: true });
    }
    const company = getCompany(params.slug);
    const profile = companyProfiles[params.slug];
    if (!company || !profile) throw notFound();
    return { company, profile };
  },
  head: ({ loaderData }) => {
    const c = loaderData?.company;
    const title = c ? `${c.name} | Global Ocean` : "Service unavailable | Global Ocean";
    const description = c?.lede ?? "Explore the shipbuilding, service and maintenance, oxygen, air, power and finance services of Global Ocean.";
    return { meta: [
      { title }, { name: "description", content: description },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
      ...(!c ? [{ name: "robots", content: "noindex" }] : []),
    ] };
  },
  notFoundComponent: () => <main className="grid min-h-screen place-items-center bg-ink p-10 text-ink-foreground"><div className="text-center"><h1 className="text-4xl">Service not found</h1><Button asChild variant="link" className="mt-6 text-service-on-dark"><Link to="/">Back to Global Ocean <ArrowLeft /></Link></Button></div></main>,
  component: CompanyPage,
});

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

function CompanyPage() {
  const { company: c, profile: p } = Route.useLoaderData();
  const others = companies.filter(o => o.slug !== c.slug);
  return <>
    <SiteHeader />
    <main className="bg-surface-white text-ink [&_h1]:tracking-normal [&_h2]:tracking-normal [&_h3]:tracking-normal" style={serviceColourStyles[c.colour]} data-service-colour={c.colour}>
      <section className="relative isolate overflow-hidden bg-service text-service-foreground" data-service-identity>
        <div className="absolute inset-y-0 right-0 -z-20 w-full lg:w-[65%]"><AboutPhoto key={c.slug} src={p.hero} alt={p.heroAlt} priority className="h-full" /></div>
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-service via-service via-45% to-service/15" />
        <div className={wrap}>
          <div className="pb-32 pt-14 md:pb-40 md:pt-20">
            <p className="eyebrow text-service-foreground/75">Our services</p>
            <h1 className="mt-6 text-5xl leading-[1.04] md:text-7xl"><strong className="font-normal text-service-foreground">{c.name}</strong></h1>
            <p className="mt-7 text-sm uppercase leading-relaxed tracking-[0.15em] text-service-foreground/80">{c.sector}</p>
            <p className="mt-6 max-w-xl border-l-2 border-service-foreground pl-5 font-display text-xl leading-snug md:text-2xl">{c.lede}</p>
            <Button asChild className="mt-8 h-auto rounded-none border border-service-foreground/50 bg-service px-6 py-4 text-service-foreground transition-colors hover:border-surface-white hover:bg-surface-white hover:text-ink"><Link to="/talk-to-a-specialist">Talk to a specialist <ArrowUpRight /></Link></Button>
          </div>
        </div>
        <WaveSweepNestedThin accentClassName="fill-service" />
      </section>

      <nav aria-label="Global Ocean services" className="border-b border-ink/15">
        <div className={`${wrap} flex flex-wrap gap-x-6 gap-y-1 py-3 md:justify-between md:gap-x-8`}>
          {companies.map(o => <Button key={o.slug} asChild variant="link" className={`h-auto rounded-none border-b-2 px-0 py-3 text-sm hover:no-underline ${o.slug === c.slug ? "border-service text-ink" : "border-transparent text-ink/60 hover:text-ink"}`}><Link to="/companies/$slug" params={{ slug: o.slug }} resetScroll={false} aria-current={o.slug === c.slug ? "page" : undefined}>{o.name}</Link></Button>)}
        </div>
      </nav>

      {!p.sectionsOnly && (
      <section className="py-20 md:py-28">
        <div className={`${wrap} grid items-start gap-10 lg:grid-cols-12 lg:gap-16`}>
          <div className="lg:col-span-6"><p className="eyebrow text-service-text">Our expertise</p><h2 className="mt-6 text-4xl leading-tight md:text-5xl">{p.headline}<br /><em className="text-service-text">{p.emphasis}</em></h2><div className="mt-9 md:mt-12" data-company-expertise><AboutPhoto key={`${c.slug}-expertise`} src={p.expertiseImage} alt={p.expertiseAlt} className="aspect-[3/2]" /></div></div>
          <div className="lg:col-span-6">
            <div className="mb-8 flex items-center gap-5"><img src={logoDarkText} alt="Global Ocean" width={666} height={270} loading="lazy" className="h-16 w-auto md:h-20" /><div className="border-l border-ink/20 pl-5"><p className="text-xs font-semibold uppercase tracking-[0.3em] text-service-text md:text-sm">{c.name}</p></div></div>
            <p className="text-lg leading-relaxed text-ink/80">{c.body[0]}</p>
            <div className="mt-8 border-t border-ink/15 pt-7">
              <h3 className="text-2xl leading-snug md:text-3xl">{p.approachTitle}</h3>
              <div className="mt-5 space-y-5 text-lg leading-relaxed text-ink/75">{c.body.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}</div>
              <Button asChild variant="link" className="mt-5 h-auto rounded-none border-b border-ink/30 px-0 pb-3 pt-2 text-ink hover:text-service-text hover:no-underline"><Link to="/talk-to-a-specialist">Discuss your requirements <ArrowUpRight /></Link></Button>
            </div>
          </div>
        </div>
      </section>
      )}

      {p.sections?.map(section => (
        <section key={section.id} className="border-t border-ink/15 py-20 md:py-28" data-company-section={section.id}>
          <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
            <div className={section.flip ? "lg:order-2 lg:col-span-6" : "lg:col-span-6"}>
              <p className="eyebrow text-service-text">{section.eyebrow}</p>
              <h2 className="mt-6 text-4xl leading-tight md:text-5xl">{section.headline}<br /><em className="text-service-text">{section.emphasis}</em></h2>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink/75">{section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
              {section.items.length > 0 && (
                <dl className="mt-10">
                  {section.items.map((item, i) => <div key={item.title} className="grid grid-cols-[2rem_1fr] gap-4 border-t border-ink/15 py-5"><span aria-hidden="true" className="pt-1 text-sm text-service-text">0{i + 1}</span><div><dt className="font-display text-xl md:text-2xl">{item.title}</dt><dd className="mt-2 text-base leading-relaxed text-ink/70">{item.description}</dd></div></div>)}
                </dl>
              )}
              {section.cta && (
                <Button asChild className="mt-10 h-auto rounded-none bg-service px-6 py-4 text-service-foreground hover:opacity-90"><Link to="/talk-to-a-specialist">{section.cta} <ArrowUpRight /></Link></Button>
              )}
            </div>

            <div className={section.flip ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
              <div className="space-y-10">
                {section.images.map(image => (
                  <figure key={image.src}>
                    <AboutPhoto src={image.src} alt={image.alt} className="aspect-[3/2]" />
                    <figcaption className="mt-4 text-xs text-ink/55">{image.caption}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}

      {c.slug === "power" && <PowerProductsReveal />}
      {c.slug === "oxygen" && <OxygenProductsReveal />}
      {c.slug === "air" && <PowerProductsReveal products={airProducts} serviceName="Air Systems" id="air" />}
      {c.slug === "engineering" && <PowerProductsReveal products={maintenanceProducts} serviceName="Service and Maintenance" id="maintenance" />}

      {!p.sectionsOnly && (
      <section className="relative overflow-hidden border-t-4 border-service bg-ink pb-32 pt-20 text-ink-foreground md:pb-44 md:pt-28">
        <div className={wrap}>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16"><div><p className="eyebrow text-service-on-dark">What we deliver</p><h2 className="mt-6 text-4xl leading-tight md:text-5xl">Specialist capability.<br /><em className="text-service-on-dark">Practical outcomes.</em></h2></div><p className="max-w-xl self-end text-lg leading-relaxed text-ink-foreground/75">{p.capabilityIntro}</p></div>
          <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <dl className="lg:col-span-6">{p.capabilities.map((cap, i) => <div key={cap.title} className="grid grid-cols-[2rem_1fr] gap-4 border-t border-ink-foreground/25 py-6"><span aria-hidden="true" className="pt-1 text-sm text-service-on-dark">0{i + 1}</span><div><dt className="font-display text-2xl">{cap.title}</dt><dd className="mt-3 text-base leading-relaxed text-ink-foreground/70">{cap.description}</dd></div></div>)}</dl>
            <div className="lg:col-span-6"><AboutPhoto key={`${c.slug}-detail`} src={p.detail} alt={p.detailAlt} className="aspect-[4/3] lg:aspect-[4/5]" /></div>
          </div>
        </div>
        <WaveSweepNestedThin accentClassName="fill-service" />
      </section>
      )}

      {!p.sectionsOnly && (
      <>
      {p.shipbuildingSolutions && <ShipbuildingSolutions solutions={p.shipbuildingSolutions} />}
      {c.slug === "marine" && <ShipbuildingProductsReveal />}
      <section className="border-t border-ink/15 pb-20 pt-12 md:pb-28">
        <div className={wrap}>
          <div className="flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow text-service-text">Connected expertise</p><h2 className="mt-5 text-3xl md:text-4xl">One team. More capability.</h2></div><Button asChild variant="link" className="px-0 text-ink"><Link to="/about">About Global Ocean <ArrowRight /></Link></Button></div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">{others.map(o => <Link key={o.slug} to="/companies/$slug" params={{ slug: o.slug }} className="group border-t border-ink/25 pt-5"><div className="aspect-[3/2] overflow-hidden"><img src={companyProfiles[o.slug]?.hero ?? o.image} alt={`Illustrative ${o.name.toLowerCase()} capability`} width={600} height={400} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-105" /></div><h3 className="mt-5 flex items-center justify-between gap-2 text-2xl">{o.name}<ArrowUpRight className="size-5 shrink-0 text-service-text" /></h3><p className="mt-2 text-sm leading-relaxed text-ink/65">{o.short}</p></Link>)}</div>
        </div>
      </section>
      </>
      )}

      <section className="border-t-4 border-service bg-ink py-20 text-ink-foreground md:py-24"><div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:items-end`}><div className="lg:col-span-7"><p className="eyebrow text-service-on-dark">Global Ocean {c.name}</p><h2 className="mt-6 max-w-3xl text-4xl leading-tight md:text-5xl">{p.closing}</h2></div><div className="flex flex-wrap gap-5 lg:col-span-5 lg:justify-end"><Button asChild className="h-auto rounded-none bg-service px-6 py-4 text-service-foreground transition-colors hover:bg-surface-white hover:text-ink"><Link to="/talk-to-a-specialist">Talk to a specialist <ArrowUpRight /></Link></Button><Button asChild variant="link" className="h-auto rounded-none px-0 py-4 text-ink-foreground hover:text-service-on-dark"><Link to="/start-project">Start a project <ArrowRight /></Link></Button></div></div></section>
    </main>
    <SiteFooter />
  </>;
}