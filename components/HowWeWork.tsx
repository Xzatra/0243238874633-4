import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import hero from "@/assets/hero.jpg";
import aquaculture from "@/assets/aquaculture.jpg";
import workboat from "@/assets/workboat.jpg";
import engine from "@/assets/engine.jpg";
import design from "@/assets/design.jpg";
import { WaveSweepNestedThin } from "@/components/BrandWave";
import { Button } from "@/components/ui/button";

const wrap = "mx-auto max-w-7xl px-6 lg:px-10";

const stages = [
  { t: "Design", d: "Built around the operation from day one.", img: design },
  { t: "Build", d: "Managed construction with quality close to the work.", img: workboat },
  { t: "Integrate", d: "Vessels, systems and infrastructure engineered to work together.", img: engine },
  { t: "Deliver", d: "Installation, commissioning and project accountability.", img: hero },
  { t: "Support", d: "Service and lifecycle support long after handover.", img: aquaculture },
] as const;

export function HowWeWork() {
  const id = "how-we-work";
  const [step, setStep] = useState(0);
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="relative overflow-hidden bg-ink pb-40 pt-24 text-ink-foreground md:pb-56 md:pt-32">
      <div className={wrap}>
        <div className="mb-12 grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p className="eyebrow text-brand-sky">How we work</p>
            <h2 id={`${id}-title`} className="mt-6 text-4xl leading-tight tracking-normal md:text-6xl">One team.<br />One phone call.</h2>
          </div>
          <div className="max-w-md">
            <p className="font-display text-xl leading-snug text-brand-sky md:text-2xl">
              From concept through delivery and long term support, Global Ocean brings every stage of the project together under one experienced team.
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink-foreground/75">
              That means fewer handoffs, clearer responsibility and one partner accountable for making the entire operation work.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 lg:h-[540px] lg:flex-row" aria-label="Project stages">
          {stages.map((s, i) => (
            <div key={s.t} onMouseEnter={() => setStep(i)} className={`relative overflow-hidden border border-ink-foreground/20 transition-[flex-grow,min-height] duration-700 motion-reduce:transition-none lg:basis-0 ${step === i ? "min-h-[380px] lg:flex-[5]" : "min-h-[84px] lg:flex-1"}`}>
              <img src={s.img} alt={`${s.t}: ${s.d}`} loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 motion-reduce:transition-none ${step === i ? "opacity-80" : "opacity-15"}`} />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <Button variant="ghost" aria-pressed={step === i} aria-label={`Show ${s.t}`} onClick={() => setStep(i)} onFocus={() => setStep(i)} className="absolute inset-0 h-full w-full items-start justify-start rounded-none p-5 text-ink-foreground hover:bg-transparent hover:text-ink-foreground focus-visible:ring-inset focus-visible:ring-brand-sky">
                <span className="flex w-full items-center justify-between"><span className="text-lg text-brand-sky">0{i + 1}</span>{step === i ? <Minus /> : <Plus />}</span>
                {step !== i && <span className="absolute left-16 top-6 text-xl lg:bottom-8 lg:left-1/2 lg:top-auto lg:-translate-x-1/2 lg:[writing-mode:vertical-rl]">{s.t}</span>}
              </Button>
              {step === i && (
                <div className="pointer-events-none absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <h3 className="text-5xl tracking-normal md:text-6xl">{s.t}</h3>
                  <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-foreground/85">{s.d}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <WaveSweepNestedThin fillClassName="fill-background" />
    </section>
  );
}
