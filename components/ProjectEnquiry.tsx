import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { submitBrief } from "@/lib/briefs.functions";
import { briefSchema, budgets, orgTypes, projectTypes, timelines } from "@/lib/brief-schema";

type Form = {
  projectType: string; description: string; timeline: string; budget: string; location: string; organisationType: string;
  name: string; company: string; email: string; phone: string; website: string;
};
const empty: Form = {
  projectType: "", description: "", timeline: "", budget: "", location: "", organisationType: "",
  name: "", company: "", email: "", phone: "", website: "",
};
const stepFields: (keyof Form)[][] = [
  ["projectType"], ["description", "timeline"], ["location", "organisationType"], ["name", "company", "email"],
];
const titles = ["What are you building?", "Scope and timing", "Where will it operate?", "Your details"];

const input = "w-full border-b border-ink-foreground/30 bg-transparent py-3.5 text-base outline-none placeholder:text-ink-foreground/50 focus:border-brand-sky";
const label = "mb-3 block font-sans text-sm font-semibold uppercase tracking-[0.22em] text-ink-foreground/65";

function Chips({ options, value, onChange }: { options: readonly string[]; value: string; onChange: (v: string) => void }) {
  return <div className="flex flex-wrap gap-3">{options.map(o => (
    <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)}
      className={`border px-5 py-3 text-base transition-colors ${value === o ? "border-brand-sky bg-brand-sky/10 text-brand-sky" : "border-ink-foreground/25 hover:border-ink-foreground/60"}`}>{o}</button>
  ))}</div>;
}

export function ProjectEnquiry({ onSubmitted }: { onSubmitted?: () => void }) {
  const send = useServerFn(submitBrief);
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF(p => ({ ...p, [k]: v }));

  useEffect(() => {
    if (status === "done") onSubmitted?.();
  }, [status, onSubmitted]);

  const payload = () => ({
    ...f, budget: f.budget || undefined, phone: f.phone || undefined,
  });

  const check = (s: number) => {
    const r = briefSchema.safeParse(payload());
    const errs: Partial<Record<keyof Form, string>> = {};
    if (!r.success) for (const i of r.error.issues) {
      const k = i.path[0] as keyof Form;
      if (stepFields.slice(0, s + 1).flat().includes(k) && !errs[k]) errs[k] = k === "projectType" || k === "timeline" || k === "organisationType" ? "Please choose one" : i.message;
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const next = async () => {
    if (!check(step)) return;
    if (step < 3) return setStep(step + 1);
    setStatus("sending");
    try { await send({ data: briefSchema.parse(payload()) }); setStatus("done"); }
    catch { setStatus("error"); }
  };

  const err = (k: keyof Form) => errors[k] && <p className="mt-2 text-sm text-brand-sky">{errors[k]}</p>;

  if (status === "done") return (
    <div className="mt-12 max-w-2xl border-t border-ink-foreground/20 pt-10">
      <span className="flex size-12 items-center justify-center rounded-full bg-brand-sky/15 text-brand-sky"><Check /></span>
      <h2 className="mt-6 text-3xl md:text-4xl">Thank you, {f.name.split(" ")[0]}.</h2>
      <p className="mt-4 text-base leading-relaxed text-ink-foreground/75">Your brief is with our team and a marine specialist will be in touch.</p>
      <dl className="mt-10 grid gap-6 sm:grid-cols-2">
        {[["Project", f.projectType], ["Timeline", f.timeline], ["Location", f.location]].map(([k, v]) => (
          <div key={k}><dt className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-ink-foreground/55">{k}</dt><dd className="mt-2 font-display text-lg">{v}</dd></div>
        ))}
      </dl>
      <Link to="/talk-to-a-specialist"
        className="eyebrow mt-10 inline-flex items-center gap-4 bg-brand-red px-7 py-5 text-accent-foreground transition-colors hover:bg-brand-deep">
        Talk to a marine specialist <ArrowRight className="h-4 w-4" />
      </Link>
    </div>
  );

  return (
    <div className="mt-12 max-w-4xl">
      <div className="flex items-center justify-between text-base text-ink-foreground/70">
        <span className="font-sans text-base font-semibold uppercase tracking-[0.2em]">Step {step + 1} of 4 · {titles[step]}</span>
      </div>
      <div className="mt-3 h-px w-full bg-ink-foreground/15"><div className="h-px bg-brand-sky transition-all duration-500" style={{ width: `${((step + 1) / 4) * 100}%` }} /></div>

      <div className="mt-10 min-h-[18rem]">
        {step === 0 && <>
          <div className="grid gap-3 sm:grid-cols-2">{projectTypes.map(t => (
            <button key={t} type="button" aria-pressed={f.projectType === t} onClick={() => { set("projectType", t); setErrors({}); setStep(1); }}
              className={`flex items-center justify-between border px-6 py-6 text-left font-display text-xl transition-colors ${f.projectType === t ? "border-brand-sky text-brand-sky" : "border-ink-foreground/20 hover:border-ink-foreground/60"}`}>
              {t}<ArrowRight className="size-4 opacity-60" /></button>
          ))}</div>{err("projectType")}
        </>}

        {step === 1 && <div className="grid gap-10">
          <div><label className={label} htmlFor="desc">Tell us about the project</label>
            <textarea id="desc" rows={4} maxLength={2000} value={f.description} onChange={e => set("description", e.target.value)} placeholder="Vessel size, purpose, key requirements…" className={`${input} resize-none`} />{err("description")}</div>
          <div><span className={label}>Timeline</span><Chips options={timelines} value={f.timeline} onChange={v => set("timeline", v)} />{err("timeline")}</div>
          <div><span className={label}>Budget range (optional)</span><Chips options={budgets} value={f.budget} onChange={v => set("budget", v)} /></div>
        </div>}

        {step === 2 && <div className="grid gap-10">
          <div><label className={label} htmlFor="loc">Region or location</label>
            <input id="loc" maxLength={200} value={f.location} onChange={e => set("location", e.target.value)} placeholder="e.g. Tasmania, Australia" className={input} />{err("location")}</div>
          <div><span className={label}>Organisation type</span><Chips options={orgTypes} value={f.organisationType} onChange={v => set("organisationType", v)} />{err("organisationType")}</div>
        </div>}

        {step === 3 && <div className="grid gap-8 md:grid-cols-2">
          {([["name", "Name", "text", 100], ["company", "Company", "text", 150], ["email", "Email", "email", 255], ["phone", "Phone (optional)", "tel", 40]] as const).map(([k, l, t, m]) => (
            <div key={k}><input aria-label={l} placeholder={l} type={t} maxLength={m} value={f[k]} onChange={e => set(k, e.target.value)} className={input} />{err(k)}</div>
          ))}
          <input tabIndex={-1} autoComplete="off" aria-hidden="true" value={f.website} onChange={e => set("website", e.target.value)} className="absolute -left-[9999px] h-0 w-0" name="website" />
        </div>}
      </div>

      {status === "error" && <p className="mt-6 text-sm text-brand-sky">We couldn’t send your brief. Please try again.</p>}
      <div className="mt-12 flex items-center justify-between border-t border-ink-foreground/20 pt-8">
        {step > 0 ? <Button variant="link" type="button" onClick={() => { setErrors({}); setStep(step - 1); }} className="eyebrow h-auto p-0 text-ink-foreground/75"><ArrowLeft /> Back</Button> : <span />}
        {step > 0 && <Button type="button" disabled={status === "sending"} onClick={next} className="eyebrow h-auto bg-brand-red px-7 py-5 text-accent-foreground hover:bg-brand-deep">
          {step < 3 ? "Continue" : status === "sending" ? "Sending…" : "Send my brief"} <ArrowRight />
        </Button>}
      </div>
    </div>
  );
}
