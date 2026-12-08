import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { companies, getCompany } from "@/lib/companies";
import { serviceColourStyles } from "@/lib/service-colours";
import { serviceContacts } from "@/lib/contacts";
import { ContactCard } from "@/components/ContactCard";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { WaveSweepNestedThin } from "@/components/BrandWave";

export const Route = createFileRoute("/contact_/$service")({
  loader: ({ params }) => {
    const company = getCompany(params.service);
    if (!company) throw notFound();
    return { slug: company.slug };
  },
  head: ({ loaderData }) => {
    const name = loaderData ? getCompany(loaderData.slug)?.name : undefined;
    const title = name ? `${name} contacts · Global Ocean` : "Contact · Global Ocean";
    const desc = name ? `Phone and email for Global Ocean's ${name} executives and managers.` : "Contact Global Ocean.";
    return { meta: [
      { title }, { name: "description", content: desc },
      { property: "og:title", content: title }, { property: "og:description", content: desc },
      { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
      ...(loaderData ? [] : [{ name: "robots", content: "noindex" }]),
    ] };
  },
  component: ServiceContacts,
});

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

function ServiceContacts() {
  const { slug } = Route.useLoaderData();
  const c = getCompany(slug)!;
  const people = serviceContacts[slug] ?? [];
  return <main className="min-h-screen bg-surface-white text-ink" style={serviceColourStyles[c.colour]}>
    <SiteHeader />
    <section className="relative overflow-hidden bg-ink text-ink-foreground">
      <img src={c.image} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className={`relative ${wrap} pt-20 pb-32 md:pt-28 md:pb-40`}>
        <Link to="/contact" className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.2em] opacity-75 hover:opacity-100"><ArrowLeft className="size-4" />All contacts</Link>
        <p className="mt-10 font-sans text-sm font-semibold uppercase tracking-[0.28em] text-[var(--service-on-dark)]">Contacts</p>
        <h1 className="mt-4 text-5xl leading-[1.02] md:text-7xl">{c.name}</h1>
        <span className="mt-6 block h-1 w-24 bg-[var(--service)]" />
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/75">{c.lede}</p>
      </div>
      <WaveSweepNestedThin />
    </section>

    <nav aria-label="Services" className="sticky top-16 z-20 border-b border-ink/10 bg-surface-white/95 backdrop-blur">
      <ul className={`${wrap} flex gap-6 overflow-x-auto py-4 font-sans text-xs font-semibold uppercase tracking-[0.16em]`}>
        {companies.map((s) => <li key={s.slug} className="shrink-0">
          <Link to="/contact/$service" params={{ service: s.slug }} resetScroll={false}
            className={s.slug === slug ? "border-b-2 border-[var(--service)] pb-1" : "pb-1 opacity-55 hover:opacity-100"}>{s.name}</Link>
        </li>)}
      </ul>
    </nav>

    <section className={`${wrap} py-16 md:py-24`}>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 className="text-4xl md:text-5xl">Your {c.name} team</h2>
        <p className="text-sm text-ink/60">{people.length} executives and managers</p>
      </div>
      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {people.map((p) => <ContactCard key={p.name} c={p} />)}
      </ul>
      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-ink/10 pt-10">
        <p className="max-w-xl text-lg">Have a project in mind? Send us the details and the right person will come back to you.</p>
        <Link to="/start-project" className="inline-flex items-center gap-2 bg-[var(--service)] px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-[var(--service-foreground)]">Start a project <ArrowRight className="size-4" /></Link>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
