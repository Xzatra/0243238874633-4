import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PortalShell } from "@/components/PortalGate";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import vessel from "@/assets/electric-workboat-cover.png.asset.json";
import shipyard from "@/assets/about-shipyard.jpg";
import construction from "@/assets/about-construction.jpg";
import aquaculture from "@/assets/about-aquaculture.jpg";
import design from "@/assets/autonomous-marine-design-team.png.asset.json";
import conference from "@/assets/brief-industry-conversation.jpg";
import collaboration from "@/assets/brief-marine-collaboration.jpg";
import logo from "@/assets/global-ocean-logo-dark.png.asset.json";

export const Route = createFileRoute("/submit_/ocean-brief/guide")({
  ssr: false,
  head: () => ({ links: [
    { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Montserrat:wght@400;500;600;700&display=swap" },
  ], meta: [
    { title: "Ocean Brief Guidelines · Ocean Brief Editorial Guide · Global Ocean" },
    { name: "description", content: "The Ocean Brief vision: building industry authority through useful marine and aquaculture intelligence, firsthand expertise and trusted editorial standards." },
    { property: "og:title", content: "Ocean Brief Guidelines · The Ocean Brief" },
    { property: "og:description", content: "Knowledge builds trust, recognition, relationships and opportunity. Discover the vision and contributor principles behind The Ocean Brief." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: EditorialGuide,
});

const qualities = [
  ["Useful", "Teach something the reader can apply, discuss or consider. Turn technical knowledge into a practical insight."],
  ["Credible", "Bring real experience and support important claims with evidence. Be clear about what is known and what remains uncertain."],
  ["Compelling", "Give readers a reason to care. Explain the challenge, why it matters now and what it could mean for their operation."],
];
const examples = [
  ["Aquaculture", "Fish Health Is Not Just a Biology Problem", "Explore how oxygen systems, water movement and infrastructure influence fish health and operating performance."],
  ["Shipbuilding", "Before You Choose a Shipyard", "Explain the overlooked decisions that affect construction quality, accountability and lifecycle costs."],
  ["Power", "When the Power Stops", "Examine what a power failure means for critical marine and aquaculture systems, and what operators should consider."],
  ["Regional insight", "Engineering Aquaculture for the Middle East", "Explore how temperatures, environmental conditions, infrastructure and local knowledge shape system design in the UAE and wider GCC."],
  ["Marine engineering", "The Question Before the Question", "Explain why maintainability, equipment access and long term performance deserve attention before construction begins."],
];

const strategy = [
  { label: "Industry authority", title: "Become a recognised voice.", body: "When Global Ocean consistently shares informed perspectives, people begin to associate the company with expertise rather than just products and services.", image: design.url, alt: "Illustrative marine engineers reviewing vessel designs", layout: "md:col-span-7", ratio: "aspect-[16/9]" },
  { label: "Top of mind", title: "Be remembered before the next project begins.", body: "Major purchasing decisions often develop over months or years. Valuable, consistent industry content helps Global Ocean remain familiar long before a client is ready to buy.", image: shipyard, alt: "Commercial vessel beside shipyard cranes and a hull under construction", layout: "md:col-span-5 md:pt-16", ratio: "aspect-[4/3]" },
  { label: "Trust & relationships", title: "Earn confidence before the first conversation.", body: "Sharing technical knowledge gives prospective clients a chance to understand how Global Ocean thinks, approaches problems and evaluates solutions.", image: collaboration, alt: "Illustrative marine professionals reviewing a tablet beside a workboat", layout: "md:col-span-4", ratio: "aspect-[4/3]" },
  { label: "Industry opportunities", title: "Create opportunities beyond direct sales.", body: "Credible industry publishing can lead to referrals, partnerships, conference invitations, expert commentary and valuable industry conversations.", image: conference, alt: "Illustrative maritime technical presentation overlooking a harbour", layout: "md:col-span-4 md:pt-10", ratio: "aspect-[4/3]" },
  { label: "Long-term commercial value", title: "Become a natural choice when the opportunity arrives.", body: "The goal isn't to turn every reader into a customer. It's to build the kind of recognition and trust that makes Global Ocean a serious consideration when an important decision needs to be made.", image: aquaculture, alt: "Aquaculture pens and a working vessel in a fjord", layout: "md:col-span-4 md:pt-20", ratio: "aspect-[4/3]" },
];
const progression = ["Valuable knowledge", "Industry trust", "Recognition", "Relationships", "Opportunities"];

const recap = [
  "Write the complete article yourself: headline, clear opening, developed body and a meaningful conclusion.",
  "Bring real experience and support important claims with credible sources and links.",
  "Check names, figures, units and dates before submitting, and never present an assumption as a proven result.",
  "Use high quality original photographs with accurate captions, attribution and permission details.",
  "Keep confidential customer information, commercial terms and identifying project details out unless cleared.",
  "Flag anything that needs a permission check to Marketing before it is shared.",
  "Write plainly: define unfamiliar technical terms and explain why the subject matters.",
  "No sales pitches, unsupported claims or topic suggestions handed over for someone else to write.",
  "Expect review: Marketing Manager first, then Matt Wiggins, before anything is published.",
  "Reopen your draft, read the editorial feedback, make the changes and resubmit.",
];

function EditorialGuide() {
  return <div className="brief-guide"><PortalShell eyebrow="Team only · The Ocean Brief™" title="OCEAN BRIEF GUIDELINES" subtitle="Building the industry's most trusted source of marine and aquaculture intelligence.">
    {() => <article className="text-foreground">
      <header className="relative overflow-hidden bg-ink text-ink-foreground">
        <img src={shipyard} alt="Commercial marine vessel and shipyard cranes beside the water" width={1440} height={768} className="absolute inset-0 h-full w-full object-cover" fetchPriority="high" />
        <div className="absolute inset-0 bg-ink/65" />
        <div className="relative mx-auto max-w-6xl px-6 pb-28 pt-8 md:px-10 md:pb-32">
          <Link to="/portal" aria-label="Global Ocean Operations Desk"><img src={logo.url} alt="Global Ocean" width={1920} height={357} className="h-auto w-56 md:w-64" /></Link>
          <p className="mt-20 text-xs font-semibold uppercase text-brand-sky md:mt-24">Global Ocean Intelligence™ · Contributor guide</p>
          <h1 className="mt-4 text-6xl leading-none sm:text-7xl md:text-8xl">OCEAN BRIEF<br />GUIDELINES</h1>
          <p className="mt-6 max-w-xl border-l-2 border-brand-red pl-5 text-lg font-medium leading-relaxed md:text-xl">Building the industry's most trusted source of marine and aquaculture intelligence.</p>
        </div>
        <WaveSweepNestedThin fillClassName="fill-surface-white" />
      </header>

      <section className="bg-surface-white">
        <div className="guide-inner grid gap-10 py-14 md:grid-cols-[1fr_1.4fr] md:gap-20 md:py-20">
          <div><SectionLabel number="01" text="The vision" /><h2 className="mt-6 text-4xl leading-tight md:text-5xl">Become the voice<br />the industry turns to.</h2>
          <p className="mt-6 text-lg font-medium leading-relaxed">The Ocean Brief is more than a publication. It's an opportunity to make Global Ocean one of the most trusted sources of knowledge across aquaculture, marine engineering, oxygen and power systems.</p>
          <img src={aquaculture} alt="Aquaculture infrastructure in a sheltered fjord" width={1440} height={768} loading="lazy" className="mt-8 aspect-[4/3] w-full object-cover" /></div>
          <div className="space-y-5 leading-relaxed text-muted-foreground">
            <p>Every industry moves forward because of people willing to think differently, share what they know and challenge what's possible.</p>
            <p className="font-semibold text-foreground">The Ocean Brief is our opportunity to be part of that progress.</p>
            <p>By sharing meaningful insights, fresh perspectives and real industry expertise, we're building something that keeps Global Ocean connected to the conversations shaping the future of marine and aquaculture.</p>
            <p>Not simply another company publishing content, but a business recognised for contributing something valuable to the industry.</p>
            <p>We want The Ocean Brief to become a place industry professionals return to because the information is genuinely worth reading. A resource for operators looking for answers, engineers exploring solutions and decision-makers trying to understand what's coming next.</p>
            <p>When Global Ocean consistently shares valuable knowledge, something powerful begins to happen.</p>
            <div className="border-l-2 border-brand-red pl-5 text-foreground"><p>People remember who helped them understand a problem.</p><p className="mt-3">They remember who explained a complex subject clearly.</p></div>
            <p>And when they need expertise, equipment, engineering support or a trusted project partner, Global Ocean is already familiar to them.</p>
            <p>The opportunity goes well beyond the articles themselves.</p>
            <p>Industry recognition creates conversations. Conversations create relationships. Relationships can lead to referrals, collaborations, speaking invitations and commercial opportunities.</p>
            <p>Over time, The Ocean Brief can help establish Global Ocean as a recognised industry voice, not simply another supplier competing for attention.</p>
            <p className="font-semibold text-foreground">We want Global Ocean to be a company the industry learns from, talks about and turns to.</p>
            <p>And that starts with sharing knowledge worth reading.</p>
          </div>
        </div>
      </section>

      <section className="bg-ink text-ink-foreground">
        <div className="guide-inner grid gap-8 py-14 md:grid-cols-[180px_1fr] md:py-20">
          <p className="text-xs font-semibold uppercase text-brand-sky">Our ambition</p>
          <blockquote className="max-w-4xl border-l-2 border-brand-red pl-6 text-4xl leading-tight md:pl-10 md:text-5xl">“To build more than an audience. To build a reputation that sets Global Ocean apart. Through fresh thinking, valuable industry insight and a willingness to share what we know, we want to become a company the industry remembers, respects and wants to work with.”</blockquote>
        </div>
      </section>

      <section className="guide-inner py-14 md:py-20">
        <SectionLabel number="02" text="Why this strategy matters" />
        <h2 className="mt-5 max-w-2xl text-4xl leading-tight md:text-5xl">Knowledge builds<br />more than credibility.</h2>
        <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-12">{strategy.map((card, i) => <div key={card.label} className={card.layout}>
          <img src={card.image} alt={card.alt} loading="lazy" width={1440} height={960} className={`${card.ratio} w-full object-cover`} />
          <p className="mt-5 flex items-center gap-3 text-xs font-semibold uppercase text-brand-red"><span>0{i + 1}</span>{card.label}</p>
          <h3 className="mt-3 text-3xl leading-tight">{card.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.body}</p>
        </div>)}</div>
      </section>

      <section className="bg-ink text-ink-foreground"><div className="guide-inner py-12 md:py-16">
        <p className="text-xs font-semibold uppercase text-brand-sky">The value compounds over time</p>
        <ol className="guide-progression mt-8 grid gap-5 md:grid-cols-5 md:gap-4">{progression.map((step, i) => <li key={step} className="border-t border-ink-foreground/25 pt-4"><div className="flex items-center justify-between"><span className="text-sm text-brand-sky">0{i + 1}</span>{i < progression.length - 1 && <><ArrowRight aria-hidden className="hidden size-5 text-brand-sky md:block" /><ArrowRight aria-hidden className="size-5 rotate-90 text-brand-sky md:hidden" /></>}</div><p className="mt-3 text-2xl leading-tight">{step}</p></li>)}</ol>
        <p className="mt-10 max-w-3xl text-sm leading-relaxed text-ink-foreground/80">Not every article will generate an immediate enquiry. That's not the objective. The real value is building familiarity, credibility and trust over time, especially in an industry where a single relationship can lead to significant long-term business.</p>
      </div></section>

      <section className="bg-surface-white"><div className="guide-inner grid gap-10 py-14 md:grid-cols-2 md:py-20">
        <div><SectionLabel number="03" text="The people behind the knowledge" /><h2 className="mt-5 text-4xl leading-tight md:text-5xl">Your expertise is what makes this possible.</h2>
        <p className="mt-6 leading-relaxed text-muted-foreground">The most valuable knowledge in our industry often comes from people doing the work.</p>
        <div className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground"><p>The engineer who understands why a system failed.</p><p>The project manager who knows what causes delays.</p><p>The aquaculture specialist who sees how operating conditions affect performance.</p><p>The person who has spent years solving problems most people never hear about.</p></div>
        <p className="mt-5 font-semibold">That experience is valuable.</p><p className="mt-4 leading-relaxed text-muted-foreground">And when we turn it into useful information, it doesn't just strengthen The Ocean Brief. It strengthens Global Ocean's reputation across the industry.</p>
        <p className="mt-6 border-l-2 border-brand-red pl-5 font-semibold leading-relaxed">Every strong article is another reason for someone to trust the knowledge behind our company.</p></div>
        <img src={design.url} alt="Illustrative technical professionals reviewing a marine vessel design" width={1365} height={768} loading="lazy" className="aspect-[4/5] w-full object-cover md:h-full" />
      </div></section>

      <div className="guide-inner">
      <section className="py-14 md:py-20">
        <SectionLabel number="04" text="The publication" />
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <div className="border-t-2 border-brand-red pt-6"><img src={vessel.url} alt="Illustrative workboat operating at an aquaculture installation" width={1440} height={768} loading="lazy" className="mb-6 aspect-[16/7] w-full object-cover" /><h2 className="font-display text-3xl">What it is</h2><ul className="mt-5 grid gap-4 text-muted-foreground"><li>Practical knowledge from people with real expertise.</li><li>Informed perspective on technology, engineering and operations.</li><li>Clear analysis of why an industry development matters.</li><li>Evidence that helps readers form their own judgement.</li></ul></div>
          <div className="border-t-2 border-border pt-6"><img src={design.url} alt="Illustrative technical design discussion" width={1365} height={768} loading="lazy" className="mb-6 aspect-[16/7] w-full object-cover" /><h2 className="font-display text-3xl">What it is not</h2><ul className="mt-5 grid gap-4 text-muted-foreground"><li>A sales pitch or product advertisement.</li><li>A collection of unsupported claims.</li><li>Corporate language without useful information.</li><li>A topic suggestion handed over for someone else to write.</li></ul></div>
        </div>
      </section>

      <section className="bg-ink px-6 py-12 text-ink-foreground md:px-12 md:py-16">
        <SectionLabel number="05" text="The three essentials" dark />
        <h2 className="mt-6 font-display text-3xl md:text-4xl">Every strong article earns its place.</h2>
        <img src={aquaculture} alt="Working aquaculture pens in a fjord" width={1440} height={768} loading="lazy" className="mt-8 aspect-[5/1] w-full object-cover" /><div className="mt-8 grid gap-8 md:grid-cols-3">{qualities.map(([title, body], i) => <div key={title} className="border-t border-ink-foreground/25 pt-5"><span className="text-sm text-brand-sky">0{i + 1}</span><h3 className="mt-4 font-display text-2xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-ink-foreground/80">{body}</p></div>)}</div>
      </section>

      <section className="grid gap-10 border-b border-border py-14 md:grid-cols-2 md:py-20">
        <div><SectionLabel number="06" text="Choose your story" /><h2 className="mt-6 font-display text-3xl md:text-4xl">Start with a question that matters.</h2><p className="mt-5 leading-relaxed text-muted-foreground">What do operators misunderstand? Which decision has consequences people overlook? What has changed, and why should the industry pay attention?</p><p className="mt-4 leading-relaxed text-muted-foreground">Choose a subject you can explain from experience. Focus on one clear idea, a defined audience and a takeaway worth remembering.</p></div>
        <figure><img src={construction} alt="Illustrative marine construction specialist welding a vessel hull" loading="lazy" className="aspect-[4/3] w-full object-cover" /></figure>
      </section>

      <section className="py-14 md:py-20"><SectionLabel number="07" text="Ideas with substance" /><h2 className="mt-6 font-display text-3xl md:text-4xl">A subject. A question. A useful perspective.</h2><p className="mt-4 text-muted-foreground">These examples are inspiration, not assignments. Your article should come from your own expertise.</p><div className="mt-8 grid grid-cols-3 gap-3"><img src={aquaculture} alt="Aquaculture pens" loading="lazy" width={1440} height={768} className="aspect-[4/3] w-full object-cover" /><img src={shipyard} alt="Shipyard and commercial vessel" loading="lazy" width={1440} height={768} className="aspect-[4/3] w-full object-cover" /><img src={design.url} alt="Illustrative marine design review" loading="lazy" width={1365} height={768} className="aspect-[4/3] w-full object-cover" /></div><div className="mt-6 divide-y divide-border">{examples.map(([category, title, body]) => <div key={title} className="grid gap-3 py-6 md:grid-cols-[180px_1fr]"><p className="text-xs font-semibold uppercase text-brand-red">{category}</p><div><h3 className="font-display text-2xl">{title}</h3><p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{body}</p></div></div>)}</div></section>

      <section className="border-y border-border py-14 md:py-20"><SectionLabel number="08" text="Editorial standards" /><h2 className="mt-6 font-display text-3xl md:text-4xl">Clarity is a mark of expertise.</h2><div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
        <Rule title="Write a complete article">Provide the headline, a clear opening, developed body and a meaningful conclusion. Explain what happened, why it matters and what operators should know. Marketing can polish presentation, but the technical substance comes from you.</Rule>
        <Rule title="Be precise and readable">Use direct language and define unfamiliar technical terms. Explain the implications rather than listing specifications. Separate established facts, estimates and your own informed perspective.</Rule>
        <Rule title="Make evidence traceable">Support important claims with credible sources. Include links and identify what each source supports. Check names, figures, units and dates before submitting. Do not present an assumption as a proven result.</Rule>
        <Rule title="Protect confidential information">Do not share restricted customer information, commercial terms, private documents or identifying project details without clearance. Flag anything that needs a permission check to Marketing.</Rule>
        <Rule title="Choose photographs with purpose">Use relevant, high quality original photographs where available. Add accurate captions, attribution and permission information. Images should help readers understand the subject, not imply an illustrative scene is evidence of a real project.</Rule>
        <Rule title="Keep the contributor responsible">You are responsible for a complete, accurate technical article and for responding to editorial feedback. Supporting audio, video and documents can add context, but do not replace the written article required for submission.</Rule>
      </div></section>

      <section className="py-14 md:py-20"><SectionLabel number="09" text="Review & approval" /><h2 className="mt-6 font-display text-3xl md:text-4xl">Written by experts.<br />Reviewed before publication.</h2><p className="mt-5 max-w-2xl leading-relaxed text-muted-foreground">Submitting an article does not publish it. Every Ocean Brief article follows the same two stage review before it can be shared publicly.</p><ol className="mt-10 grid gap-8 md:grid-cols-3">
        <li className="border-t-2 border-brand-red pt-5"><p className="text-xs font-semibold text-brand-red">01 · CONTRIBUTOR</p><h3 className="mt-3 font-display text-2xl">Write & submit</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Complete the article, check the technical detail and provide sources and supporting visuals. You can save your draft and return later.</p></li>
        <li className="border-t-2 border-brand-red pt-5"><p className="text-xs font-semibold text-brand-red">02 · MARKETING MANAGER</p><h3 className="mt-3 font-display text-2xl">Editorial review</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Marketing reviews clarity, presentation, evidence and permissions. Feedback may require changes before the article moves to final approval.</p></li>
        <li className="border-t-2 border-brand-red pt-5"><p className="text-xs font-semibold text-brand-red">03 · MATT WIGGINS</p><h3 className="mt-3 font-display text-2xl">Final sign off</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">Matt reviews the article after Marketing approval. Publication requires his final sign off. Requested changes come back to the contributor.</p></li>
      </ol><p className="mt-8 border-l-2 border-brand-red pl-5 text-sm leading-relaxed text-muted-foreground">Reopen your draft to see feedback from the editorial team, make the requested changes and resubmit for review.</p></section>

      <section className="bg-ink px-6 py-12 text-ink-foreground md:px-12 md:py-16"><SectionLabel number="10" text="The guidelines at a glance" dark /><h2 className="mt-6 font-display text-3xl md:text-4xl">Clear guidelines before you submit.</h2><ul className="mt-8 grid gap-x-12 gap-y-4 md:grid-cols-2">{recap.map((line) => <li key={line} className="flex gap-3 text-sm leading-relaxed text-ink-foreground/85"><span aria-hidden className="mt-[7px] size-2 shrink-0 bg-brand-red" />{line}</li>)}</ul></section>

      <footer className="border-t border-border pb-12 pt-10"><p className="mb-6 text-3xl">Share what you know. Build something bigger.</p><Button asChild size="lg" className="bg-brand-red text-primary-foreground hover:bg-brand-red/90"><Link to="/submit/brief"><ArrowLeft />BACK TO OCEAN BRIEF</Link></Button></footer>
      </div>
    </article>}
  </PortalShell></div>;
}

function SectionLabel({ number, text, dark = false }: { number: string; text: string; dark?: boolean }) {
  return <p className={`flex items-center gap-3 text-xs font-semibold uppercase ${dark ? "text-brand-sky" : "text-muted-foreground"}`}><span className="text-brand-red">{number}</span>{text}</p>;
}

function Rule({ title, children }: { title: string; children: React.ReactNode }) {
  return <div><h3 className="font-display text-xl">{title}</h3><p className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</p></div>;
}