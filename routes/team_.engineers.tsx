import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { listSiteTeam } from "@/lib/team.functions";
import { groupByTier, splitEngineers } from "@/lib/team-tiers";
import { Person, PersonProfile, Hero, Cta, type TeamPerson } from "@/components/TeamPeople";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/team_/engineers")({
  head: () => ({ meta: [
    { title: "Engineers & Technicians · Global Ocean" },
    { name: "description", content: "Global Ocean's engineers, service technicians, naval architects and shipyard specialists." },
    { property: "og:title", content: "Engineers & Technicians · Global Ocean" },
    { property: "og:description", content: "The specialists on the tools, at the drawing board and in the shipyard." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: () => listSiteTeam(),
  component: EngineersPage,
});

function EngineersPage() {
  const all = groupByTier(Route.useLoaderData().map((m): TeamPerson => ({ name: m.name, role: m.role, brief: m.brief, portrait: m.portrait ?? "" }))).engineers;
  const { engineers, technicians } = splitEngineers(all);
  const [viewing, setViewing] = useState<TeamPerson | null>(null);
  const groups: { id: string; label: string; intro: string; list: TeamPerson[]; tone: string }[] = [
    { id: "engineers", label: "Engineers", intro: "Naval architecture, drafting and project engineering for every build.", list: engineers, tone: "bg-surface-white" },
    { id: "technicians", label: "Technicians", intro: "The service crew on the tools, in the field and at the shipyard.", list: technicians, tone: "bg-secondary" },
  ];
  return <main className="min-h-screen bg-surface-white text-ink">
    <SiteHeader />
    <Hero eyebrow="Our people" title={<>Engineers &<br /><em className="text-brand-sky">Technicians.</em></>} text="Service technicians, naval architects, draftsmen and project engineers across Australia, New Zealand and Vietnam." />
    <div className="bg-surface-white pt-16 md:pt-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Link to="/team" className="inline-flex items-center gap-2 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-brand-red">
          <ArrowLeft className="size-3.5" /> Back to our people
        </Link>
      </div>
    </div>
    {groups.map((t, ti) => <section key={t.id} aria-labelledby={t.id} className={`${t.tone} py-24 md:py-28`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-6 border-b border-ink/15 pb-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="eyebrow text-brand-red">{String(ti + 1).padStart(2, "0")}</p>
            <h2 id={t.id} className="mt-2 text-3xl md:text-5xl">{t.label}</h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink/70 md:col-span-6 md:justify-self-end">{t.intro}</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-3 lg:grid-cols-5">
          {t.list.map((p, i) => <Person key={p.name} p={p} n={i + 1} onOpen={() => setViewing(p)} />)}
        </ul>
      </div>
    </section>)}
    <Cta />
    <PersonProfile member={viewing} onClose={() => setViewing(null)} />
    <SiteFooter />
  </main>;
}
