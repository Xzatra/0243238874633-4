import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { companies } from "@/lib/companies";
import { serviceColourStyles } from "@/lib/service-colours";
import { generalContacts, serviceContacts } from "@/lib/contacts";
import { ContactCard } from "@/components/ContactCard";
import { Hero } from "@/components/TeamPeople";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact · Global Ocean" },
    { name: "description", content: "Reach the right Global Ocean executive or manager for shipbuilding, air, power, oxygen, service and maintenance, or finance." },
    { property: "og:title", content: "Contact Global Ocean" },
    { property: "og:description", content: "Find the right person for every Global Ocean service." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ContactPage,
});

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

function ContactPage() {
  return <main className="min-h-screen bg-surface-white text-ink">
    <SiteHeader />
    <Hero eyebrow="Contact" title={<>Talk to the people<br /><em className="text-brand-sky">who run the work.</em></>} text="Choose a service to reach its executives and managers directly, from Australia to Norway." />

    <section className={`${wrap} py-20 md:py-28`}>
      <p className="eyebrow text-brand-red">Contact by service</p>
      <h2 className="mt-4 max-w-2xl text-4xl md:text-5xl">Which part of the operation can we help with?</h2>
      <ul className="mt-12 grid gap-px bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
        {companies.map((c, i) => <li key={c.slug} style={serviceColourStyles[c.colour]}>
          <Link to="/contact/$service" params={{ service: c.slug }} className="group relative flex h-full flex-col overflow-hidden bg-surface-white p-8 transition-colors hover:bg-[var(--service)] hover:text-[var(--service-foreground)]">
            <span className="absolute left-0 top-0 h-full w-1 bg-[var(--service)]" />
            <span className="font-sans text-xs font-semibold tracking-[0.2em] opacity-60">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="mt-6 text-3xl">{c.name}</h3>
            <p className="mt-3 text-sm leading-relaxed opacity-75">{c.summary}</p>
            <span className="mt-8 inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em]">
              {serviceContacts[c.slug]?.length ?? 0} contacts <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </li>)}
      </ul>
    </section>

    <section className="bg-secondary py-20 md:py-28">
      <div className={wrap}>
        <p className="eyebrow text-brand-red">General enquiries</p>
        <h2 className="mt-4 text-4xl md:text-5xl">Not sure where to start?</h2>
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {generalContacts.map((c) => <ContactCard key={c.name} c={c} />)}
        </ul>
        <div className="mt-12 flex flex-wrap gap-4">
          <Link to="/start-project" className="inline-flex items-center gap-2 bg-brand-red px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-ink-foreground">Start a project <ArrowRight className="size-4" /></Link>
          <Link to="/talk-to-a-specialist" className="inline-flex items-center gap-2 border border-ink px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.18em]">Talk to a specialist</Link>
        </div>
      </div>
    </section>
    <SiteFooter />
  </main>;
}
