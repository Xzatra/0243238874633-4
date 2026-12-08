import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Clock3 } from "lucide-react";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { EditorialCta, editorialWrap } from "@/components/OceanBriefEditorial";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { OceanBriefSignup } from "@/components/OceanBriefSignup";
import { oceanStories, type OceanStory } from "@/lib/ocean-brief";

export const Route = createFileRoute("/ocean-brief")({
  head: () => ({ meta: [
    { title: "The Ocean Brief™ · Global Ocean Intelligence" },
    { name: "description", content: "Marine developments worth knowing, practical engineering insight and experienced industry perspective from Global Ocean Intelligence." },
    { property: "og:title", content: "The Ocean Brief™ · Global Ocean Intelligence" },
    { property: "og:description", content: "Vessels, technology, aquaculture and the engineering behind the operation." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: OceanBriefPage,
});

const introduction = "Marine developments worth knowing. Practical engineering insight. An experienced industry perspective.";
const label = "text-xs font-semibold uppercase tracking-normal";

function BriefHeader() {
  return <section className="relative overflow-hidden bg-ink text-ink-foreground">
    <div className={`${editorialWrap} relative pt-10 pb-36 md:pb-44`}>
      <div className={`${label} flex flex-wrap justify-between gap-3 border-b border-ink-foreground/20 pb-4 text-ink-foreground/60`}><span>Global Ocean Intelligence™</span><span className="text-brand-sky">Published weekly</span></div>
      <h1 className="mt-12 text-6xl leading-none tracking-normal md:text-9xl">The Ocean Brief<span className="align-top text-xl text-brand-sky md:text-3xl">™</span></h1>
      <div className="mt-10 grid gap-6 border-t-2 border-ink-foreground pt-6 md:grid-cols-[1fr_auto] md:items-end">
        <p className="max-w-xl text-base leading-relaxed text-ink-foreground/75 md:text-lg">{introduction}</p>
        <p className={`${label} text-ink-foreground/60`}>Vessels · Aquaculture · Service and Maintenance</p>
      </div>
    </div>
    <WaveSweepNestedThin />
  </section>;
}

function LeadStory({ story }: { story: OceanStory }) {
  return <section className={`${editorialWrap} pb-14 md:pb-20`}>
    <Link to="/ocean-brief/$slug" params={{ slug: story.slug }} className="group grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
      <div className="aspect-video overflow-hidden bg-muted"><img src={story.image} alt={story.alt} className="h-full w-full object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.02]" /></div>
      <div className="flex flex-col justify-center">
        <p className="text-xs font-semibold uppercase tracking-normal text-brand-red">Latest brief · {story.category}</p>
        <h2 className="mt-4 text-3xl leading-[1.12] tracking-normal transition-colors group-hover:text-accent md:text-5xl">{story.title}</h2>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{story.deck}</p>
        <div className="mt-7 flex items-center justify-between gap-4 border-t border-ink/15 pt-5"><span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-4" />{story.readTime}</span><span className="inline-flex items-center gap-3 text-sm font-semibold">Read the brief<ArrowUpRight className="size-4" /></span></div>
      </div>
    </Link>
  </section>;
}

function StoryIndex({ stories }: { stories: OceanStory[] }) {
  return <section className="bg-background"><div className={`${editorialWrap} py-14 md:py-20`}>
    <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4"><h2 className="text-3xl tracking-normal md:text-4xl">All stories</h2><p className="text-xs font-semibold uppercase tracking-normal text-muted-foreground">{stories.length} briefs</p></div>
    <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {stories.map(story => <Link key={story.slug} to="/ocean-brief/$slug" params={{ slug: story.slug }} className="group border-t-2 border-ink pt-6">
        <div className="aspect-[4/3] overflow-hidden bg-muted">
          <img src={story.image} alt={story.alt} loading="lazy" className={`h-full w-full transition-transform duration-700 motion-safe:group-hover:scale-[1.03] ${story.placeholder ? "object-cover" : "object-contain"}`} />
        </div>
        <p className="mt-6 text-xs font-semibold uppercase tracking-normal text-brand-red">{story.category}</p>
        <h3 className="mt-3 text-2xl leading-tight tracking-normal transition-colors group-hover:text-accent">{story.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{story.deck}</p>
        <div className="mt-5 flex items-center justify-between border-t border-ink/15 pt-4">
          <span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-4" />{story.readTime}{story.placeholder ? " · Placeholder article" : ""}</span>
          <ArrowUpRight className="size-5 text-muted-foreground transition-colors group-hover:text-accent" />
        </div>
      </Link>)}
    </div>
  </div></section>;
}

function OceanBriefPage() {
  const [lead] = oceanStories;
  return <main className="min-h-screen bg-surface-white text-ink">
    <SiteHeader />
    <BriefHeader />
    {lead && <LeadStory story={lead} />}
    <StoryIndex stories={oceanStories} />
    <div className={editorialWrap}><OceanBriefSignup source="/ocean-brief" /></div>
    <EditorialCta />
    <SiteFooter />
  </main>;
}
