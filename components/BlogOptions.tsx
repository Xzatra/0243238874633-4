import { ArrowRight, ArrowUpRight } from "lucide-react";
import aquaculture from "@/assets/aquaculture.jpg";
import hero from "@/assets/hero.jpg";
import design from "@/assets/design.jpg";
import workboat from "@/assets/workboat.jpg";

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";
const headline = "font-display tracking-normal transition-colors group-hover:text-accent";
const label = "text-[10px] font-semibold uppercase tracking-normal";

const lead = {
  category: "Aquaculture",
  title: "The $51M bet on closed-containment aquaculture",
  deck: "A major investment. A different approach. What it could mean for the future of the industry.",
  image: aquaculture,
  alt: "Aquaculture infrastructure on the water",
};
const stories = [
  { category: "Vessels & technology", title: "Autonomous shipping enters a new regulatory era", image: hero, alt: "Marine vessel underway" },
  { category: "Aquaculture & technology", title: "AI moves from the office to the fish farm", image: design, alt: "Marine design and engineering" },
  { category: "Vessels & design", title: "Fuel-efficient hulls: where the next gains are coming from", image: workboat, alt: "Workboat on open water" },
];

function ReadLink({ children = "Read the story" }: { children?: React.ReactNode }) {
  return <span className={`${label} inline-flex items-center gap-3 border-b border-ink/30 pb-2`}>
    {children}<ArrowUpRight className="size-4" aria-hidden="true" />
  </span>;
}

function Masthead({ compact = false }: { compact?: boolean }) {
  return <header className="border-b-2 border-ink pb-6">
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <p className={`${label} text-brand-red`}>Global Ocean / Intelligence</p>
      <p className={`${label} text-muted-foreground`}>Industry news & perspective</p>
    </div>
    <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
      <h2 className={`font-display leading-none tracking-normal ${compact ? "text-4xl md:text-6xl" : "text-5xl md:text-7xl"}`}>The Ocean Brief<span className="align-top text-base md:text-xl">™</span></h2>
      <a href="#intelligence" className={`${label} inline-flex w-fit items-center gap-3 pb-1 transition-colors hover:text-accent`}>All intelligence<ArrowRight className="size-4" aria-hidden="true" /></a>
    </div>
  </header>;
}

function Broadsheet() {
  return <section aria-label="The Ocean Brief" className="bg-surface-white py-12 text-ink md:py-16">
    <div className={wrap}>
      <Masthead />
      <div className="grid gap-8 pt-8 lg:grid-cols-[1fr_2.5fr_1fr] lg:gap-0">
        <aside className="lg:pr-7">
          <p className={`${label} mb-6 border-b border-ink/20 pb-3 text-brand-red`}>In focus</p>
          {stories.slice(0, 2).map((story) => <a key={story.title} href="#intelligence" className="group mb-7 block border-b border-ink/15 pb-7 last:mb-0 last:border-0">
            <p className={`${label} text-muted-foreground`}>{story.category}</p>
            <h3 className={`${headline} mt-3 text-2xl leading-[1.15]`}>{story.title}</h3>
            <ArrowUpRight className="mt-4 size-4 text-muted-foreground" aria-hidden="true" />
          </a>)}
        </aside>
        <a href="#intelligence" className="group min-w-0 lg:border-x lg:border-ink/20 lg:px-8">
          <div className="aspect-[16/10] overflow-hidden bg-muted"><img src={lead.image} alt={lead.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 motion-safe:group-hover:scale-[1.025]" /></div>
          <p className={`${label} mt-5 text-brand-red`}>{lead.category} / Lead story</p>
          <h3 className={`${headline} mt-3 text-3xl leading-[1.08] md:text-[42px]`}>{lead.title}</h3>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">{lead.deck}</p>
          <div className="mt-6"><ReadLink /></div>
        </a>
        <aside className="lg:pl-7">
          <p className={`${label} mb-6 border-b border-ink/20 pb-3 text-brand-red`}>On the horizon</p>
          {stories.slice(2).map((story) => <a href="#intelligence" key={story.title} className="group block">
            <img src={story.image} alt={story.alt} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <p className={`${label} mt-4 text-muted-foreground`}>{story.category}</p>
            <h3 className={`${headline} mt-3 text-2xl leading-[1.15]`}>{story.title}</h3>
          </a>)}
          <div className="mt-8 border-t border-ink/20 pt-5">
            <p className={`${label} text-brand-red`}>The perspective</p>
            <p className="mt-3 font-display text-xl leading-snug tracking-normal">Above. On. Below.<br />A connected view of the marine industry.</p>
            <a href="/start-project" className={`${label} mt-6 inline-flex items-center gap-3 border-b border-ink/30 pb-2 transition-colors hover:text-accent`}>Talk to our team<ArrowUpRight className="size-4" aria-hidden="true" /></a>
          </div>
        </aside>
      </div>
    </div>
  </section>;
}

export function BlogOptions() {
  return <div id="intelligence" className="scroll-mt-6">
    <Broadsheet />
  </div>;
}
