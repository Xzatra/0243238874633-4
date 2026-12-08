import { useId, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { oceanBriefConsent, oceanBriefSignupSchema } from "@/lib/ocean-brief-signup-schema";
import { subscribeToOceanBrief } from "@/lib/ocean-brief-signup.functions";

export function OceanBriefSignup({ source }: { source: string }) {
  const id = useId();
  const submitSignup = useServerFn(subscribeToOceanBrief);
  const [pending, setPending] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const fields = new FormData(event.currentTarget);
    const result = oceanBriefSignupSchema.safeParse({ name: fields.get("name"), email: fields.get("email"), consent: fields.get("consent") === "on", website: fields.get("website"), source });
    if (!result.success) { setError(result.error.issues[0]?.message ?? "Check your details"); return; }
    setError(""); setPending(true);
    try { await submitSignup({ data: result.data }); setSaved(true); }
    catch (issue) { setError(issue instanceof Error ? issue.message : "Your sign-up could not be saved. Please try again."); }
    finally { setPending(false); }
  }
  const inputClass = "h-12 w-full min-w-0 rounded-none border border-ink/25 bg-surface-white px-4 text-base text-ink outline-none focus:border-accent focus:ring-1 focus:ring-accent";
  return <section aria-labelledby={`${id}-title`} className="grid gap-8 border-t-2 border-ink py-12 md:grid-cols-[1fr_1.25fr] md:gap-14">
    <div><p className="text-xs font-semibold uppercase text-brand-red">The Ocean Brief™ · Published weekly</p><h2 id={`${id}-title`} className="mt-4 text-3xl leading-tight tracking-normal md:text-4xl">Stay ahead of<br />the next wave.</h2><p className="mt-4 max-w-md text-base leading-relaxed text-muted-foreground">Marine developments, engineering insight and industry perspective from Global Ocean Intelligence.</p></div>
    {saved ? <div role="status" className="flex flex-col justify-center border-l-2 border-brand-red pl-6"><Check className="mb-4 size-7 text-accent" /><h3 className="text-2xl tracking-normal">Thank you for signing up.</h3><p className="mt-3 text-muted-foreground">Your Ocean Brief opt-in has been saved.</p></div> : <form onSubmit={submit} className="min-w-0 space-y-5" aria-label="Ocean Brief sign-up">
      <div className="grid gap-5 sm:grid-cols-2"><div><label htmlFor={`${id}-name`} className="mb-2 block text-sm font-semibold">Name</label><input id={`${id}-name`} name="name" autoComplete="name" required maxLength={100} className={inputClass} /></div><div><label htmlFor={`${id}-email`} className="mb-2 block text-sm font-semibold">Email address</label><input id={`${id}-email`} name="email" type="email" autoComplete="email" required maxLength={255} className={inputClass} /></div></div>
      <div className="hidden" aria-hidden="true"><label htmlFor={`${id}-website`}>Website</label><input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" /></div>
      <label className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"><input name="consent" type="checkbox" required className="mt-1 size-4 shrink-0 accent-accent" />{oceanBriefConsent}</label>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button type="submit" disabled={pending} className="h-12 rounded-none bg-brand-red px-6 text-accent-foreground hover:bg-brand-deep">{pending ? <><Loader2 className="animate-spin" />Saving</> : <>Sign up for The Ocean Brief<ArrowRight /></>}</Button>
    </form>}
  </section>;
}