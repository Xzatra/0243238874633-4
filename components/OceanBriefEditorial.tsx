import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight, Clock3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { articleVisuals, selectHomepageStories, sectionId, type EditorialBlock, type OceanStory } from "@/lib/ocean-brief";

export const editorialWrap = "mx-auto max-w-7xl px-6 lg:px-10";

export function BriefMasthead({ homepage = false }: { homepage?: boolean }) {
  return <div className="border-b-2 border-ink pb-7">
    <div className="mb-5 flex flex-wrap justify-between gap-3 text-xs font-semibold uppercase tracking-normal"><p className="text-brand-red">Global Ocean Intelligence™</p><p className="text-muted-foreground">Industry news & perspective</p></div>
    <div className="flex flex-wrap items-end justify-between gap-6">
      {homepage ? <h2 id="intelligence-title" className="text-4xl leading-none tracking-normal md:text-6xl">The Ocean Brief<span className="align-top text-xl">™</span></h2> : <h1 className="text-5xl leading-none tracking-normal md:text-7xl">The Ocean Brief<span className="align-top text-2xl">™</span></h1>}
      {homepage && <Button asChild variant="link" className="h-auto rounded-none border-b border-ink/30 px-0 pb-2 text-xs font-semibold uppercase tracking-normal text-ink hover:text-accent hover:no-underline"><Link to="/ocean-brief">All intelligence<ArrowRight /></Link></Button>}
    </div>
  </div>;
}

export function BriefStories() {
  const { featured, sidebar } = selectHomepageStories();
  return <div className="grid items-start gap-10 pt-9 lg:grid-cols-[1.55fr_1fr]">
    <div className="flex min-w-0 flex-col gap-12">
    {featured.map((lead, index) => <Link key={lead.slug} to="/ocean-brief/$slug" params={{ slug: lead.slug }} className={`group min-w-0 ${index > 0 ? "border-t border-ink/15 pt-10" : ""}`}>
      <div className="aspect-video overflow-hidden bg-muted"><img src={lead.image} alt={lead.alt} loading="lazy" className="h-full w-full object-contain transition-transform duration-700 motion-safe:group-hover:scale-[1.02]" /></div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-normal text-brand-red">{lead.category}</p>
      <h3 className="mt-3 text-3xl leading-[1.12] tracking-normal transition-colors group-hover:text-accent md:text-4xl">{lead.title}</h3>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{index === 0 ? "It is not about replacing every crew. It is about what changes next in vessel design, approval and operations." : lead.deck}</p>
      <div className="mt-6 flex items-center justify-between gap-4 border-t border-ink/15 pt-5"><span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-4" />{lead.readTime}</span><span className="inline-flex items-center gap-3 text-sm font-semibold">Read the brief<ArrowUpRight className="size-4" /></span></div>
    </Link>)}
    </div>
    <div className="flex flex-col gap-8 lg:border-l lg:border-ink/15 lg:pl-9">
      {sidebar.map(story => <Link key={story.slug} to="/ocean-brief/$slug" params={{ slug: story.slug }} className="group grid min-w-0 grid-cols-[minmax(0,1fr)_100px] gap-5 border-b border-ink/15 pb-8 sm:grid-cols-[minmax(0,1fr)_140px]">
        <div><p className="text-xs font-semibold uppercase tracking-normal text-brand-red">{story.category}</p><h3 className="mt-3 text-2xl leading-tight tracking-normal transition-colors group-hover:text-accent">{story.title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{story.deck}</p><p className="mt-4 inline-flex items-center gap-2 text-xs text-muted-foreground">{story.readTime}{story.placeholder ? " · Placeholder article" : ""}<ArrowUpRight className="size-4" /></p></div>
        <img src={story.image} alt={story.alt} loading="lazy" className="aspect-[4/5] w-full object-cover" />
      </Link>)}
      <div><p className="text-xs font-semibold uppercase tracking-normal text-brand-red">The Global Ocean view</p><p className="mt-3 font-display text-2xl leading-snug tracking-normal">The operation comes first.<br />The technology follows.</p></div>
    </div>
  </div>;
}

function EmphasizedText({ block }: { block: EditorialBlock }) {
  const text = block.text ?? "";
  const phrases = block.emphasis ?? [];
  if (!phrases.length) return <>{text}</>;
  const pattern = new RegExp(`(${phrases.map(phrase => phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "g");
  return <>{text.split(pattern).map((part, index) => phrases.includes(part) ? <strong key={index} className="font-bold text-ink">{part}</strong> : part)}</>;
}

function ArticleBlock({ block }: { block: EditorialBlock }) {
  if (block.type === "image") {
    const visual = block.visual ? articleVisuals[block.visual] : undefined;
    if (!visual) return null;
    if (block.align === "left" || block.align === "right") {
      const side = block.align === "left" ? "md:float-left md:mr-10" : "md:float-right md:ml-10";
      return <figure className={`my-8 md:my-4 md:mb-8 md:w-[46%] ${side}`}><img src={visual.image} alt={visual.alt} width={1024} height={576} loading="lazy" className="aspect-video w-full object-cover bg-muted" /><figcaption className="mt-3 border-l-2 border-brand-red pl-4 text-sm leading-relaxed text-muted-foreground">{block.caption}</figcaption></figure>;
    }
    return <figure className="my-12 clear-both md:my-16"><img src={visual.image} alt={visual.alt} width={1365} height={768} loading="lazy" className="aspect-video w-full object-cover bg-muted" /><figcaption className="mt-4 border-l-2 border-brand-red pl-4 text-sm leading-relaxed text-muted-foreground">{block.caption}</figcaption></figure>;
  }
  if (block.type === "list") return <ul className="my-7 grid list-disc gap-3 pl-5 text-base leading-relaxed text-ink/80 md:grid-cols-2 md:gap-x-10">{block.items?.map(item => <li key={item} className="pl-1 marker:text-brand-red">{item}</li>)}</ul>;
  if (block.type === "subheading") return <h3 className="mb-5 mt-9 text-2xl font-bold leading-snug tracking-normal">{block.text}</h3>;
  return <p className="mb-5 text-lg leading-[1.8] text-ink/80"><EmphasizedText block={block} /></p>;
}

export function ArticleBody({ story }: { story: OceanStory }) {
  return <div className={`${editorialWrap} grid gap-12 py-14 md:py-20 lg:grid-cols-[220px_1fr] lg:gap-20`}>
    <aside className="hidden lg:block"><nav aria-label="In this brief" className="sticky top-8"><p className="mb-5 text-xs font-semibold uppercase tracking-normal text-brand-red">In this brief</p>{story.sections.map(section => <a key={section.title} href={`#${sectionId(section.title)}`} className="block border-b border-ink/10 py-3 text-sm leading-relaxed text-muted-foreground transition-colors hover:text-accent">{section.title}</a>)}<p className="mt-7 text-xs leading-relaxed text-muted-foreground">Published by<br />Global Ocean Intelligence™</p></nav></aside>
    <div className="max-w-3xl min-w-0">
      {story.sections.map((section, index) => <section key={section.title} id={sectionId(section.title)} className="mb-14 flow-root scroll-mt-8 last:mb-0">
        <div className="mb-7 flex items-baseline gap-4 border-t border-ink/25 pt-5"><span className="font-display text-sm text-brand-red">{String(index + 1).padStart(2, "0")}</span><h2 className="text-xl font-bold uppercase leading-snug tracking-normal md:text-2xl">{section.title}</h2></div>
        <div className={section.title === "The Global Ocean View" ? "border-l-2 border-brand-red pl-6" : ""}>
          {section.blocks.map((block, i) => <ArticleBlock key={i} block={block} />)}
        </div>
      </section>)}
      {!!story.sources?.length && <div className="mt-12 border-t border-ink/15 pt-6 text-sm leading-relaxed text-muted-foreground"><p>Sources referenced in the supplied article. Regulatory information reflects the supplied copy.</p><div className="mt-3 flex flex-col items-start gap-3">{story.sources.map(source => <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline underline-offset-4">{source.label}<ArrowUpRight className="size-4" /></a>)}</div></div>}
    </div>
  </div>;
}

export function EditorialCta({ story }: { story?: OceanStory }) {
  return <section className="relative overflow-hidden bg-ink text-ink-foreground"><div className={`${editorialWrap} pt-20 pb-36 md:pt-24 md:pb-44`}>
    <p className="text-xs font-semibold uppercase tracking-normal text-brand-sky">From insight to operation</p>
    <h2 className="mt-5 max-w-3xl text-4xl leading-tight tracking-normal md:text-5xl">{story?.cta.title ?? <>Planning the next generation <em className="text-brand-sky">of your fleet?</em></>}</h2>
    <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-foreground/75">{story?.cta.text ?? "The best time to discuss new technology is before the vessel specification is locked. Global Ocean brings vessel design, naval architecture, engineering, systems integration, construction and lifecycle support together around the operation."}</p>
    <div className="mt-9 flex flex-wrap gap-5"><Button asChild className="h-auto whitespace-normal rounded-none bg-brand-red px-6 py-4 text-accent-foreground hover:bg-brand-deep"><Link to="/start-project">Start a project<ArrowRight /></Link></Button><Button asChild variant="ghost" className="h-auto whitespace-normal rounded-none px-0 py-4 text-ink-foreground hover:bg-transparent hover:text-brand-sky"><Link to="/talk-to-a-specialist">{story?.cta.specialistLabel ?? "Talk to a marine specialist"}<ArrowUpRight /></Link></Button></div>
  </div><WaveSweepNestedThin /></section>;
}