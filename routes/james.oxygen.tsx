import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { AboutPhoto } from "@/components/AboutPhoto";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-dark-text.png";
import { jamesOxygen as content } from "@/lib/james-oxygen";

const title = "Aquaculture Technology & Oxygenation | Global Ocean";
const description = "Oxygenation, marine power generation, compressors and service support. Explore Global Ocean’s technology for healthier fish and stronger aquaculture operations.";

export const Route = createFileRoute("/james/oxygen")({
  head: () => ({ meta: [
    { title }, { name: "description", content: description },
    { property: "og:title", content: title }, { property: "og:description", content: description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: JamesOxygenPage,
});

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

function JamesOxygenPage() {
  return <>
    <SiteHeader />
    <main className="bg-surface-white text-ink [&_h1]:tracking-normal [&_h2]:tracking-normal [&_h3]:tracking-normal">
      <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
        <img src={content.hero} alt="Aquaculture farm and workboats viewed from above" fetchPriority="high" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/90 via-ink/70 to-ink/25" />
        <div className={`${wrap} pb-24 pt-10 md:pb-36 md:pt-20`}>
          <p className="eyebrow max-w-xl leading-loose text-brand-sky">{content.eyebrow}</p>
          <h1 className="mt-6 max-w-3xl text-4xl leading-tight md:text-6xl">Aquaculture<br /><span className="text-brand-sky">Technology.</span></h1>
          <p className="mt-6 max-w-2xl font-display text-xl md:text-2xl">{content.headline}</p>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-foreground/85">{content.introduction}</p>
          <Button asChild className="mt-8 h-auto rounded-none bg-brand-red px-6 py-4 text-accent-foreground hover:bg-brand-deep"><a href="#oxygen-solutions">Explore solutions <ArrowDown /></a></Button>
        </div>
        <WaveSweepNestedThin />
      </section>

      <section className="py-16 md:py-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div><p className="eyebrow text-brand-red">Smarter systems for aquaculture</p><h2 className="mt-6 max-w-xl text-3xl leading-tight md:text-5xl">Technology that drives healthier fish and stronger farms</h2></div>
          <div><img src={logo} alt="Global Ocean" width={666} height={270} className="mb-8 h-20 w-auto max-w-full object-contain" /><p className="text-lg leading-relaxed text-ink/75">{content.overview}</p></div>
        </div>
        <nav aria-label="Aquaculture solutions" className={`${wrap} mt-12 grid gap-6 md:grid-cols-3`}>
          {content.solutions.map((solution, i) => <Button key={solution.id} asChild variant="link" className="h-auto justify-between whitespace-normal rounded-none border-t border-ink/20 px-0 py-5 text-left text-ink hover:text-brand-red hover:no-underline"><a href={`#${solution.id}`}><span className="flex items-start gap-4"><span className="text-brand-red">0{i + 1}</span><span>{solution.title}</span></span><ArrowDown className="shrink-0" /></a></Button>)}
        </nav>
      </section>

      <div id="oxygen-solutions" className="scroll-mt-28">
        {content.solutions.map((solution, i) => <section key={solution.id} id={solution.id} className={`scroll-mt-28 border-t border-ink/15 py-16 md:py-24 ${i === 1 ? "bg-ink text-ink-foreground" : "bg-surface-white"}`}>
          <div className={`${wrap} grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}>
            <div className={i === 1 ? "lg:order-2" : ""}>
              <p className={`eyebrow ${i === 1 ? "text-brand-sky" : "text-brand-red"}`}>0{i + 1} / Our solutions</p>
              <h2 className="mt-6 text-3xl leading-tight md:text-5xl">{solution.title}</h2>
              <p className={`mt-6 text-lg leading-relaxed ${i === 1 ? "text-ink-foreground/80" : "text-ink/75"}`}>{solution.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
                <Button asChild className="h-auto rounded-none bg-brand-red px-6 py-4 text-accent-foreground hover:bg-brand-deep"><Link to="/talk-to-a-specialist">Talk to a specialist <ArrowUpRight /></Link></Button>
                <Button asChild variant="link" className={`h-auto rounded-none px-0 py-3 ${i === 1 ? "text-ink-foreground" : "text-ink"}`}><a href={solution.detailUrl} target="_blank" rel="noopener noreferrer">Learn more <ArrowUpRight /></a></Button>
              </div>
            </div>
            <AboutPhoto src={solution.image} alt={solution.alt} className="aspect-[4/3]" />
          </div>
        </section>)}
      </div>

      <section className="relative overflow-hidden bg-ink pb-32 pt-16 text-ink-foreground md:pb-40 md:pt-24">
        <div className={`${wrap} grid gap-10 lg:grid-cols-2 lg:gap-16`}>
          <div><p className="eyebrow text-brand-sky">Our partners</p><h2 className="mt-6 text-4xl leading-tight md:text-5xl">Trusted by<br />industry leaders</h2></div>
          <p className="text-lg leading-relaxed text-ink-foreground/80">{content.partners}</p>
          <div className="flex flex-wrap items-center gap-10 border-t border-ink-foreground/20 pt-8 lg:col-span-2">
            <Button asChild variant="link" className="h-auto rounded-none bg-surface-white p-6"><a href="https://www.poseidonos.com/" target="_blank" rel="noopener noreferrer" aria-label="Poseidon Ocean Systems"><img src={content.partnerLogo} alt="Poseidon Ocean Systems" loading="lazy" className="h-12 w-52 object-contain" /></a></Button>
            <Button asChild variant="link" className="h-auto rounded-none bg-surface-white p-6"><Link to="/companies/$slug" params={{ slug: "marine" }} aria-label="Global Ocean Shipbuilding"><img src={logo} alt="Global Ocean" loading="lazy" className="h-12 w-52 object-contain" /></Link></Button>
          </div>
        </div>
        <WaveSweepNestedThin />
      </section>
      <section className="py-16 md:py-24"><div className={`${wrap} flex flex-wrap items-end justify-between gap-8`}><div><p className="eyebrow text-brand-red">Global Ocean</p><h2 className="mt-6 max-w-2xl text-3xl leading-tight md:text-5xl">Supporting life, above and below the water.</h2></div><Button asChild className="h-auto rounded-none bg-brand-red px-6 py-4 text-accent-foreground hover:bg-brand-deep"><Link to="/start-project">Start a project <ArrowUpRight /></Link></Button></div></section>
    </main>
    <SiteFooter />
  </>;
}