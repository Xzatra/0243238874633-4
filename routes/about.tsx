import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { AboutPhoto } from "@/components/AboutPhoto";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import shipyard from "@/assets/about-shipyard.jpg";
import engineering from "@/assets/about-engineering.jpg";
import matt from "@/assets/matthew-wiggins.jpg.asset.json";
import aquaculture from "@/assets/about-aquaculture.jpg";
import systems from "@/assets/about-systems.jpg";
import construction from "@/assets/about-construction.jpg";
import bridge from "@/assets/about-bridge.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About Global Ocean | Built Around the Operation" },
    { name: "description", content: "Our story, our people and one accountable team. Global Ocean brings together marine, engineering and aquaculture expertise for the life of the work." },
    { property: "og:title", content: "About Global Ocean | Built Around the Operation" },
    { property: "og:description", content: "Discover the owner led marine and aquaculture business built to close the gaps between design, construction, integration and support." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: AboutPage,
});

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";
const body = "space-y-5 text-base leading-relaxed md:text-lg";
const milestones = [
  { year: "2010", name: "Haywards", sub: "Building a shipbuilding legacy", image: construction, alt: "Illustrative welder constructing a commercial vessel hull", copy: "Recognising an opportunity in Australia's growing aquaculture industry, Matt Wiggins established and led a successful marine shipbuilding division at Haywards, delivering specialised vessels for the aquaculture sector." },
  { year: "2019", name: "Advanced Air", sub: "Specialist air and power systems", image: systems, alt: "Illustrative technician inspecting specialist air and oxygen equipment", copy: "Matt Wiggins established Advanced Air, bringing his experience in Australian shipbuilding into specialist air and power systems." },
  { year: "2020", name: "Southern Ocean Solutions", sub: "Expanding shipbuilding internationally", image: shipyard, alt: "Illustrative vessel under construction in a shipyard", copy: "Responding to rising manufacturing costs and global competition, Matt co-founded Southern Ocean Solutions, pioneering an international shipbuilding model combining Australian design and project management with cost-effective international manufacturing." },
  { year: "2022", name: "Global Ocean Systems", sub: "Expanding into aquaculture systems", image: aquaculture, alt: "Illustrative aquaculture pens and support vessel in a fjord", copy: "As the business moved deeper into aquaculture, the need for complete oxygen and marine systems became clear. That capability followed." },
  { year: "2025", name: "Global Ocean Group", sub: "A complete marine solutions provider", image: bridge, alt: "Illustrative Global Ocean vessel operation", copy: "Vessel design. Shipbuilding. Service and Maintenance. Oxygen. Air. Power. Aquaculture infrastructure. Lifecycle support. Those capabilities came together under Global Ocean." },
];
const values = [
  ["Quality", "If we would not stand behind it, we do not put our name on it."],
  ["Accountability", "Responsibility should be clear, especially when it matters."],
  ["Partnership", "We build relationships for the life of the work, not the length of the transaction."],
  ["Heart", "We care about the outcome because the work is personal to us."],
];
const companies = [
  ["Shipbuilding", "Vessel design, shipbuilding and marine infrastructure."],
  ["Service and Maintenance", "Marine engineering, installation and lifecycle support."],
  ["Oxygen Systems, Air Systems & Power Generation", "Specialist oxygen, aeration, air and power generation capability."],
  ["Finance", "Tailored financing that eases cash flow and capital expenditure pressure."],
];

function AboutPage() {
  return <main className="min-h-screen bg-surface-white text-ink [&_h1]:tracking-normal [&_h2]:tracking-normal [&_h3]:tracking-normal">
    <SiteHeader />
    <section className="relative isolate overflow-hidden bg-ink text-ink-foreground">
      <div className="absolute inset-0 -z-20"><AboutPhoto src={shipyard} alt="Illustrative coastal shipyard with a commercial workboat and construction cranes" priority className="h-full" /></div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/35" />
      <div className={wrap}>
        <div className="border-t border-ink-foreground/20 pb-32 pt-16 md:pb-44 md:pt-24">
          <p className="eyebrow text-brand-sky">About Global Ocean</p>
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.04] md:text-7xl">Built around<br /><em className="text-brand-sky">the operation.</em></h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-foreground/90 md:text-xl">Global Ocean is an international marine and aquaculture business designing, building and supporting the vessels, systems and infrastructure ocean industries rely on.</p>
          <p className="mt-8 border-l-2 border-brand-red pl-5 font-display text-xl md:text-2xl">Supporting life, above and below the water</p>
        </div>
      </div>
      <WaveSweepNestedThin />
    </section>

    <section aria-labelledby="why-title" className="py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-20`}>
        <div className="lg:col-span-5">
          <p className="eyebrow text-brand-red">Why we exist</p>
          <h2 id="why-title" className="mt-6 text-4xl leading-tight md:text-5xl">The operation does not <em className="text-accent">work in pieces.</em></h2>
          <p className="mt-6 text-lg leading-relaxed">We bring marine, engineering, aquaculture, oxygen, air and power capability together under one accountable team.</p>
        </div>
        <div className={`${body} lg:col-span-7`}>
          <p className="font-display text-2xl md:text-3xl">Marine projects are too often fragmented.</p>
          <p className="text-ink/75">One company designs it. Another builds it. Another supplies the equipment. Another installs it. And when something goes wrong, responsibility becomes difficult to find.</p>
          <p>Global Ocean was built to close those gaps.</p>
          <p className="text-ink/75">We start with the operation, understand what needs to work, then bring the right people and capabilities around it.</p>
          <p className="border-l-2 border-brand-red pl-6 font-display text-2xl md:text-3xl">One team. One phone call.<br />One point of accountability.</p>
        </div>
      </div>
      <div className={`${wrap} mt-14 md:mt-20`}><AboutPhoto src={aquaculture} alt="Illustrative offshore aquaculture infrastructure with a working support vessel" className="aspect-[16/9] md:aspect-[21/9]" caption="The operation, above and below the water" /></div>
    </section>

    <section aria-labelledby="story-title" className="relative overflow-hidden bg-ink pb-32 pt-20 text-ink-foreground md:pb-44 md:pt-28">
      <div className={wrap}>
        <div className="grid gap-8 md:grid-cols-2 md:gap-20">
          <div><p className="eyebrow text-brand-sky">Our story</p><h2 id="story-title" className="mt-6 text-4xl leading-tight md:text-5xl">Decades of experience.<br /><em className="text-brand-sky">Fewer gaps.</em></h2></div>
          <div className={body}><p>Global Ocean grew from decades of experience in shipbuilding and marine operations.</p><p className="text-ink-foreground/75">From there, the vision expanded.</p></div>
        </div>
        <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
          {milestones.map(m => <li key={m.year} className="border-t border-ink-foreground/25 pt-6"><p className="font-display text-5xl text-brand-sky">{m.year}</p><span className="mt-3 block h-0.5 w-16 bg-brand-red" /><div className="mt-6"><AboutPhoto src={m.image} alt={m.alt} className="aspect-[3/2]" /></div><h3 className="mt-5 text-xl uppercase tracking-wide">{m.name}</h3><p className="mt-1 font-display italic text-brand-sky">{m.sub}</p><p className="mt-4 text-base leading-relaxed text-ink-foreground/75">{m.copy}</p></li>)}
        </ol>
        <p className="mt-14 border-l-2 border-brand-red pl-6 font-display text-2xl md:text-3xl">Not to add more layers.<br />To create fewer gaps for the client.</p>
      </div>
      <WaveSweepNestedThin />
    </section>

    <section aria-labelledby="different-title" className="py-20 md:py-28">
      <div className={wrap}>
        <p className="eyebrow text-brand-red">What makes us different</p>
        <h2 id="different-title" className="mt-6 text-4xl md:text-5xl">First the operation.<br /><em className="text-accent">Then the answers.</em></h2>
        <div className="mt-12 grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <AboutPhoto src={engineering} alt="Illustrative marine engineers reviewing vessel plans in a shipbuilding hall" className="aspect-[4/3]" caption="Marine engineering and integration" />
          <div className={body}>
            <h3 className="text-3xl">We start with the operation</h3>
            <p>We do not begin with a catalogue. We begin with questions.</p>
            <ul className="space-y-3 border-l border-ink/20 pl-6 text-ink/75">
              <li>What does the vessel need to do?</li><li>What does the farm need to achieve?</li><li>Where are the risks?</li><li>What happens if something fails?</li><li>What will this operation need ten years from now?</li>
            </ul>
            <p>Then we engineer around the answers.</p>
            <p className="font-display text-2xl text-accent">Fresh sheet of paper. Not a catalogue.</p>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-2 md:gap-20">
          <div><h3 className="text-3xl">We stay</h3><p className="mt-6 font-display text-2xl leading-snug">The build is only part of the job.<br />Design comes before it.<br />Service comes after it.</p><div className="mt-8"><AboutPhoto src={systems} alt="Illustrative marine technician checking equipment during lifecycle maintenance" className="aspect-[16/9]" caption="Support for the life of the work" /></div></div>
          <div className={body}><p>Delivery is not where our responsibility ends.</p><p>We design. We build. We integrate. We commission. We support.</p><p className="text-ink/75">Marine assets operate in demanding environments, and clients need partners who are still there after handover.</p></div>
        </div>
      </div>
    </section>

    <section aria-labelledby="personal-title" className="relative overflow-hidden bg-ink pb-32 pt-20 text-ink-foreground md:pb-44 md:pt-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12 lg:gap-20`}>
        <div className="lg:col-span-7">
          <p className="eyebrow text-brand-sky">Owner led. Personally invested.</p>
          <h2 id="personal-title" className="mt-6 text-4xl leading-tight md:text-5xl">This business <em className="text-brand-sky">is personal.</em></h2>
          <div className={`${body} mt-8 text-ink-foreground/80`}><p>Global Ocean is owner led.</p><p>Our leadership stays close to the work. Our clients have access to the people responsible for the decisions. Our reputation is attached to every project.</p><p>And so are our livelihoods.</p></div>
          <blockquote className="mt-8 border-l-2 border-brand-red pl-6 font-display text-2xl leading-snug md:text-3xl">Our families are fed from this business, so we treat every job like our livelihoods depend on it. Because they do.</blockquote>
          <div className={`${body} mt-8 text-ink-foreground/80`}><p>That is what Heart means to us.</p><p>It is not a corporate value written on a wall.</p><p>It is caring about the work, the people relying on it and what happens after we leave.</p></div>
          <Button asChild variant="link" className="mt-8 h-auto rounded-none border-b border-ink-foreground/40 px-0 pb-2 text-ink-foreground hover:text-brand-sky hover:no-underline"><Link to="/team">Meet our team <ArrowRight /></Link></Button>
        </div>
        <figure className="mx-auto w-full max-w-sm lg:col-span-5"><img src={matt.url} alt="Matt Wiggins, Chief Executive Officer of Global Ocean" loading="lazy" width={800} height={1000} className="aspect-[4/5] w-full object-cover object-top" /><figcaption className="mt-5 border-l-2 border-brand-red pl-4"><p className="font-display text-2xl">Matt Wiggins</p><p className="mt-1 text-sm text-ink-foreground/70">Chief Executive Officer</p></figcaption></figure>
      </div>
      <WaveSweepNestedThin />
    </section>

    <section aria-labelledby="values-title" className="py-20 md:py-28">
      <div className={wrap}>
        <p className="eyebrow text-brand-red">What we stand for</p><h2 id="values-title" className="mt-6 text-4xl md:text-5xl">One standard. <em className="text-accent">Every project.</em></h2>
        <dl className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">{values.map(([name, copy], i) => <div key={name} className="border-t border-ink/20 pt-5"><span aria-hidden="true" className="text-sm text-brand-red">0{i + 1}</span><dt className="mt-5 font-display text-2xl">{name}</dt><dd className="mt-4 text-base leading-relaxed text-ink/75">{copy}</dd></div>)}</dl>
      </div>
    </section>

    <section aria-labelledby="group-title" className="relative isolate overflow-hidden bg-ink pb-32 pt-20 text-ink-foreground md:pb-44 md:pt-28">
      <div className="absolute inset-0 -z-20"><AboutPhoto src={shipyard} alt="Illustrative shipyard bringing marine capabilities together" className="h-full" /></div>
      <div className="absolute inset-0 -z-10 bg-ink/90" />
      <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-20`}>
        <div className="lg:col-span-5"><p className="eyebrow text-brand-sky">Today, Global Ocean brings together</p><h2 id="group-title" className="mt-6 text-4xl leading-tight md:text-5xl">One group.<br /><em className="text-brand-sky">Complete capability.</em></h2><p className="mt-8 font-display text-2xl leading-relaxed">Different expertise.<br />One standard.<br />One accountable group.</p></div>
        <dl className="lg:col-span-7">{companies.map(([name, copy], i) => <div key={name} className="grid grid-cols-[2rem_1fr] gap-4 border-t border-ink-foreground/20 py-6"><span aria-hidden="true" className="pt-1 text-sm text-brand-sky">0{i + 1}</span><div><dt className="font-display text-2xl">{name}</dt><dd className="mt-3 text-base leading-relaxed text-ink-foreground/75">{copy}</dd></div></div>)}</dl>
      </div>
      <WaveSweepNestedThin />
    </section>

    <section aria-labelledby="future-title" className="py-20 md:py-28">
      <div className={wrap}>
        <p className="eyebrow text-brand-red">Where we are going</p>
        <div className="mt-6 grid gap-10 md:grid-cols-2 md:gap-20"><h2 id="future-title" className="text-4xl leading-tight md:text-5xl">Building for <em className="text-accent">what comes next.</em></h2><div className={body}><p>Ocean industries are changing quickly.</p><p className="text-ink/75">Vessels are becoming smarter. Aquaculture is becoming more engineered. Oxygen, power, automation and data are becoming increasingly connected.</p><p>Global Ocean is building for that future.</p></div></div>
        <div className="mt-14"><AboutPhoto src={bridge} alt="Illustrative vessel operator overseeing navigation and aquaculture infrastructure from the bridge" className="aspect-[16/9] md:aspect-[21/9]" caption="Connected vessels, systems and ocean operations" /></div>
        <div className="mt-14 border-t border-ink/15 pt-10"><p className="eyebrow text-ink/60">Our ambition is simple</p><p className="mt-6 max-w-5xl font-display text-3xl leading-tight md:text-5xl">To become the most trusted partner and the most trusted voice in <span className="text-accent">marine infrastructure and aquaculture.</span></p><p className="mt-8 text-lg">Not by being the loudest company in the industry.</p><p className="mt-4 max-w-2xl text-base leading-relaxed text-ink/75">By doing exceptional work, sharing real expertise and standing behind what we deliver.</p></div>
      </div>
    </section>

    <section className="bg-ink py-20 text-ink-foreground md:py-28"><div className={`${wrap} flex flex-col justify-between gap-10 lg:flex-row lg:items-end`}><h2 className="max-w-2xl text-4xl leading-tight md:text-5xl">One conversation.<br /><em className="text-brand-sky">The right people around it.</em></h2><div className="flex flex-wrap items-center gap-6"><Button asChild className="h-auto rounded-none bg-brand-red px-6 py-4 text-accent-foreground hover:bg-brand-deep"><Link to="/start-project">Start a project <ArrowRight /></Link></Button><Button asChild variant="link" className="h-auto rounded-none border-b border-ink-foreground/40 px-0 pb-2 text-ink-foreground hover:text-brand-sky hover:no-underline"><Link to="/team">Meet our team <ArrowRight /></Link></Button></div></div></section>
    <SiteFooter />
  </main>;
}