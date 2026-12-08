import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { team } from "@/lib/team";
import { listSiteTeam, type SiteMember } from "@/lib/team.functions";
import { groupByTier } from "@/lib/team-tiers";
import { Person, PersonProfile, Hero, Cta, type TeamPerson } from "@/components/TeamPeople";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/team")({
  head: () => ({ meta: [
    { title: "Our People · Global Ocean" },
    { name: "description", content: "Meet the people behind Global Ocean’s connected marine expertise." },
    { property: "og:title", content: "Our People · Global Ocean" },
    { property: "og:description", content: "People behind our marine design, build, engineering and support." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  loader: () => listSiteTeam(),
  component: TeamPage,
});

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";
const toPerson = (m: SiteMember): TeamPerson => ({ name: m.name, role: m.role, brief: m.brief, portrait: m.portrait ?? "" });

const filters = ["All", "Executives", "Managers", "Supervisors", "Engineers & Technical"] as const;
type Filter = (typeof filters)[number];

function TeamPage() {
  const all = Route.useLoaderData().map(toPerson);
  const people = all.length ? all : team.map((t) => ({ ...t, brief: null }));
  const g = groupByTier(people);
  const [viewing, setViewing] = useState<TeamPerson | null>(null);
  const [filter, setFilter] = useState<Filter>("All");
  const show = (id: string) =>
    filter === "All" ||
    (filter === "Executives" && id === "executives") ||
    (filter === "Managers" && id === "managers") ||
    (filter === "Supervisors" && id === "supervisors");
  const tiers: { id: string; label: string; intro: string; list: TeamPerson[]; tone: string; cols: string }[] = [
    { id: "executives", label: "Executives", intro: "Leading each part of the business: systems, technical, commercial, development and marine.", list: g.executives, tone: "bg-surface-white", cols: "md:grid-cols-3 max-w-3xl" },
    { id: "managers", label: "Managers", intro: "Running projects, finance and operations day to day.", list: g.managers, tone: "bg-secondary", cols: "md:grid-cols-2 max-w-lg" },
    { id: "supervisors", label: "Supervisors", intro: "Leading crews, service teams, naval architecture and the shipyard.", list: g.supervisors, tone: "bg-surface-white", cols: "md:grid-cols-3 lg:grid-cols-5" },
  ];
  return <main className="min-h-screen bg-surface-white text-ink">
    <SiteHeader />
    <Hero />

    {/* Legend / category filter */}
    <nav aria-label="Filter team by group" className="sticky top-0 z-30 border-b border-ink/15 bg-surface-white/95 backdrop-blur">
      <div className={`${wrap} flex flex-wrap items-center gap-x-8 gap-y-2 py-4`}>
        {filters.map((f) => f === "Engineers & Technical" ? (
          <Link key={f} to="/team/engineers" className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-ink/60 transition-colors hover:text-brand-red">
            {f}
          </Link>
        ) : (
          <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`font-sans text-sm font-semibold uppercase tracking-[0.18em] transition-colors ${filter === f ? "text-brand-red underline decoration-brand-red decoration-2 underline-offset-8" : "text-ink/60 hover:text-brand-red"}`}>
            {f}
          </button>
        ))}
      </div>
    </nav>

    {tiers.filter((t) => t.list.length && show(t.id)).map((t, ti) => <section key={t.id} aria-labelledby={t.id} className={`${t.tone} py-24 md:py-28`}>
      <div className={wrap}>
        <div className="grid gap-6 border-b border-ink/15 pb-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6">
            <p className="eyebrow text-brand-red">{String(ti + 1).padStart(2, "0")}</p>
            <h2 id={t.id} className="mt-2 text-3xl md:text-5xl">{t.label}</h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-ink/70 md:col-span-6 md:justify-self-end">{t.intro}</p>
        </div>
        <ul className={`mx-auto mt-12 grid grid-cols-2 gap-x-6 gap-y-12 ${t.cols}`}>
          {t.list.map((p, i) => <Person key={p.name} p={p} n={i + 1} onOpen={() => setViewing(p)} />)}
        </ul>
      </div>
    </section>)}

    {/* Additional team link */}
    {filter === "All" && <section className="bg-secondary py-20">
      <div className={wrap}>
        <Link to="/team/engineers" className="group flex flex-col gap-6 border border-ink/15 bg-surface-white p-8 transition-colors hover:border-brand-red md:flex-row md:items-center md:justify-between md:p-12">
          <div>
            <h2 className="text-3xl md:text-4xl">Engineers, Technicians & Naval Architects</h2>
            <p className="mt-3 max-w-xl text-ink/70">The specialists on the tools, at the drawing board and in the shipyard.</p>
          </div>
          <span className="inline-flex items-center gap-3 font-sans text-sm font-semibold uppercase tracking-[0.2em] text-brand-red">
            Meet the team <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </section>}

    <Cta />
    <PersonProfile member={viewing} onClose={() => setViewing(null)} />
    <SiteFooter />
  </main>;
}

