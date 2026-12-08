import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, ChevronDown, LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { preferredTimes, specialistSchema } from "@/lib/specialist-schema";
import { submitSpecialistRequest } from "@/lib/specialist.functions";
import { countries, countryFromLocale } from "@/lib/location-suggestions";

const initial = { name: "", email: "", description: "", preferredTime: "", country: "", timeZone: "", website: "" };
type Field = keyof typeof initial;
const inputClass = "w-full border-b border-ink-foreground/30 bg-transparent py-3.5 text-lg text-ink-foreground outline-none placeholder:text-ink-foreground/45 focus:border-brand-sky";
const labelClass = "mb-2 block text-base font-medium text-ink-foreground/80";

export function SpecialistRequest({ onSubmitted }: { onSubmitted?: () => void }) {
  const send = useServerFn(submitSpecialistRequest);
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [failure, setFailure] = useState("");
  useEffect(() => {
    if (status === "done") onSubmitted?.();
  }, [status, onSubmitted]);
  useEffect(() => {
    const guess = countryFromLocale(navigator.language || "");
    let zone = "";
    try { zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? ""; } catch {}
    setForm(previous => ({ ...previous, country: previous.country || guess, timeZone: previous.timeZone || zone }));
  }, []);
  const update = (field: Field, value: string) => {
    setForm(previous => ({ ...previous, [field]: value }));
    setErrors(previous => ({ ...previous, [field]: undefined }));
  };
  const error = (field: Field) => errors[field] ? <p id={`${field}-error`} className="mt-2 text-base text-brand-sky" role="alert">{errors[field]}</p> : null;

  if (status === "done") return <div role="status" className="mt-12 max-w-2xl border-t border-ink-foreground/20 pt-10">
    <span className="flex size-12 items-center justify-center rounded-full bg-brand-sky/15 text-brand-sky"><Check /></span>
    <h1 className="mt-6 text-3xl md:text-4xl">Thank you, {form.name.trim().split(" ")[0]}.</h1>
    <p className="mt-4 text-lg leading-relaxed text-ink-foreground/75">Your request is with our team and a marine specialist will be in touch by email to arrange a conversation.</p>
    <dl className="mt-10 grid gap-6 sm:grid-cols-2">
      <div><dt className="font-sans text-sm font-semibold uppercase tracking-[0.22em] text-ink-foreground/55">Preferred time</dt><dd className="mt-2 font-display text-lg">{form.preferredTime}</dd></div>
      <div><dt className="font-sans text-sm font-semibold uppercase tracking-[0.22em] text-ink-foreground/55">Country</dt><dd className="mt-2 break-words font-display text-lg">{form.country}</dd></div>
    </dl>
    <Button asChild className="mt-10 h-auto rounded-none bg-brand-red px-7 py-5 text-base text-accent-foreground hover:bg-brand-deep"><Link to="/">Back to Global Ocean <ArrowRight className="size-4" /></Link></Button>
  </div>;

  return <form noValidate className="mt-12 max-w-3xl" onSubmit={async event => {
    event.preventDefault();
    if (status === "sending") return;
    const parsed = specialistSchema.safeParse(form);
    if (!parsed.success) {
      const nextErrors: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as Field;
        if (!nextErrors[field]) nextErrors[field] = issue.message;
      }
      setErrors(nextErrors);
      return;
    }
    setFailure(""); setStatus("sending");
    try { await send({ data: parsed.data }); setStatus("done"); }
    catch (e) { setFailure(e instanceof Error ? e.message : "We couldn’t send your request. Please try again."); setStatus("idle"); }
  }}>
    <fieldset disabled={status === "sending"} className="grid min-w-0 gap-9 sm:grid-cols-2">
      {([['name', 'Name', 'text', 100, 'Your name'], ['email', 'Email', 'email', 255, 'you@company.com']] as const).map(([field, title, type, maxLength, placeholder]) => <div key={field}>
        <label htmlFor={field} className={labelClass}>{title}</label>
        <input id={field} type={type} required maxLength={maxLength} autoComplete={field} placeholder={placeholder} value={form[field]} onChange={event => update(field, event.target.value)} aria-invalid={!!errors[field]} aria-describedby={errors[field] ? `${field}-error` : undefined} className={inputClass} />{error(field)}
      </div>)}
      <div className="sm:col-span-2">
        <label htmlFor="country" className={labelClass}>Country</label>
        <div className="relative">
          <select id="country" required value={form.country} onChange={event => update('country', event.target.value)} aria-invalid={!!errors.country} aria-describedby={errors.country ? 'country-error' : undefined} className={`${inputClass} cursor-pointer appearance-none pr-8 [&>option]:bg-ink`}>
            <option value="" disabled>Choose your country</option>
            {countries.map(country => <option key={country} value={country}>{country}</option>)}
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-1 top-1/2 size-5 -translate-y-1/2 text-ink-foreground/55" />
        </div>{error('country')}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="description" className={labelClass}>What would you like to discuss?</label>
        <textarea id="description" required maxLength={1000} rows={3} placeholder="A short description of your project or question…" value={form.description} onChange={event => update('description', event.target.value)} aria-invalid={!!errors.description} aria-describedby={errors.description ? 'description-error' : undefined} className={`${inputClass} resize-y`} />{error('description')}
      </div>
      <fieldset className="sm:col-span-2">
        <legend className={labelClass}>When is best for you?</legend>
        <div className="mt-2 flex flex-wrap gap-3">{preferredTimes.map(time => <label key={time} className={`flex min-w-36 cursor-pointer items-center gap-3 border px-5 py-4 text-lg transition-colors ${form.preferredTime === time ? 'border-brand-sky bg-brand-sky/10 text-brand-sky' : 'border-ink-foreground/30 text-ink-foreground'}`}>
          <input type="radio" name="preferredTime" value={time} required checked={form.preferredTime === time} onChange={() => update('preferredTime', time)} className="size-4 accent-brand-sky" />{time}
        </label>)}</div>{error('preferredTime')}
      </fieldset>
      <input aria-hidden="true" tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={event => update('website', event.target.value)} className="absolute -left-[9999px] h-0 w-0" />
    </fieldset>
    {failure && <p role="alert" className="mt-6 text-base text-brand-sky">{failure}</p>}
    <div className="mt-10 border-t border-ink-foreground/20 pt-8">
      <Button type="submit" disabled={status === 'sending'} className="h-auto rounded-none bg-brand-red px-7 py-5 text-base text-accent-foreground hover:bg-brand-deep">{status === 'sending' ? 'Sending…' : 'Send my request'} {status === 'sending' ? <LoaderCircle className="animate-spin motion-reduce:animate-none" /> : <ArrowRight />}</Button>
    </div>
  </form>;
}