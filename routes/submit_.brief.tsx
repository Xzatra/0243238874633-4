import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import logoDark from "@/assets/global-ocean-logo-dark.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  checkEditorialPasscode, saveBriefDraft, submitBriefDraft, listMyBriefs, getMyBrief, briefUploadUrl,
} from "@/lib/brief-drafts.functions";
import {
  ARTICLE_TYPES, DEPARTMENTS, CATEGORIES, AUDIENCES, PURPOSES, WHY_NOW, PERSPECTIVES, SUPPORTS,
  WRITING_MODES, CONFIRMATIONS, MAX_ATTACHMENTS, MAX_ATTACHMENT_BYTES,
  briefDraftSubmitSchema, DRAFT_STATUSES, MIN_ARTICLE_WORDS, countWords, type DraftStatus,
} from "@/lib/brief-draft-schema";
import { ContentFilePicker } from "@/components/ContentFilePicker";
import { ContentFilePreview } from "@/components/ContentFilePreview";
import { contentFileType } from "@/lib/content-files";
import { supabase } from "@/integrations/supabase/client";
import { renderBriefMarkdown } from "@/lib/brief-markdown";
import { getPortalPass, setPortalPass, getPortalEmail, setPortalEmail } from "@/lib/portal-session";

export const Route = createFileRoute("/submit_/brief")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>): { continue?: number } => (s["continue"] ? { continue: 1 } : {}),
  head: () => ({ meta: [
    { title: "Contribute to The Ocean Brief · Global Ocean team" },
    { name: "description", content: "Private Global Ocean Operations Desk form for contributing to The Ocean Brief." },
    { property: "og:title", content: "Contribute to The Ocean Brief · Global Ocean team" },
    { property: "og:description", content: "Private Operations Desk form for contributing to The Ocean Brief." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: SubmitBrief,
});

type Attachment = { file: File | null; preview: string; name: string; type: string; path: string; caption: string; attribution: string; cover: boolean; progress?: "uploading" | "done" | "error" };

type Form = {
  contributorName: string; contributorEmail: string; department: string; jobTitle: string;
  writingMode: "" | "sole" | "colleague" | "team"; coContributors: string;
  articleType: string; primaryCategory: string; secondaryCategories: string[]; audience: string[]; headline: string;
  purpose: string; learn: string; whyNow: string; whyNowDetail: string; perspective: string; perspectiveDetail: string;
  body: string; keyTakeaway: string;
  supports: string[]; sourcesList: { name: string; url: string; supports: string }[];
  imagePermissions: boolean; timeSensitive: boolean; eventDate: string; publishDeadline: string; urgencyReason: string;
  confirmations: Record<string, boolean>;
};

const emptyForm: Form = {
  contributorName: "", contributorEmail: "", department: "", jobTitle: "",
  writingMode: "", coContributors: "",
  articleType: "", primaryCategory: "", secondaryCategories: [], audience: [], headline: "",
  purpose: "", learn: "", whyNow: "", whyNowDetail: "", perspective: "", perspectiveDetail: "",
  body: "", keyTakeaway: "",
  supports: [], sourcesList: [], imagePermissions: false,
  timeSensitive: false, eventDate: "", publishDeadline: "", urgencyReason: "",
  confirmations: {},
};

const STEPS = ["You & Your Story", "Write & Add Photos", "Preview & Submit"];



function SubmitBrief() {
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [screen, setScreen] = useState<"welcome" | "continue">("welcome");
  const [draftId, setDraftId] = useState<string | undefined>(undefined);
  const [initial, setInitial] = useState<{ form: Form; attachments: Attachment[]; feedback?: { status: string; note: string } } | null>(null);
  const [done, setDone] = useState("");
  const search = Route.useSearch();
  const checkPass = useServerFn(checkEditorialPasscode);
  useEffect(() => {
    const saved = getPortalPass();
    if (!saved) return;
    checkPass({ data: { passcode: saved } }).then(r => { if (r.ok) { setPasscode(saved); setUnlocked(true); if (search.continue) setScreen("continue"); } }).catch(() => {});
  }, [checkPass, search.continue]);

  function startFresh() { setInitial({ form: emptyForm, attachments: [] }); setDraftId(undefined); }

  return (
    <main className="min-h-screen bg-background">
      <header className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-4xl px-6 pb-14 pt-8">
          <img src={logoDark.url} alt="Global Ocean" width={1920} height={357} className="h-10 w-auto md:h-12" />
          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.3em] text-brand-sky">Team only · The Ocean Brief™</p>
          <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">Your expertise. Our industry.</h1>
          <p className="mt-2 font-display text-xl text-ink-foreground/80 md:text-2xl">Contribute to The Ocean Brief</p>
        </div>
      </header>
      <div className="mx-auto max-w-4xl px-6 py-12">
        {done ? <Thanks reference={done} onAnother={() => { setDone(""); startFresh(); }} />
          : !unlocked ? <Gate passcode={passcode} setPasscode={setPasscode} onUnlock={() => { setPortalPass(passcode); setUnlocked(true); if (search.continue) setScreen("continue"); }} />
          : initial ? <Wizard passcode={passcode} initial={initial} draftId={draftId} onDone={ref => setDone(ref)} />
          : screen === "continue" ? <ContinueDraft passcode={passcode} onBack={() => setScreen("welcome")}
              onResume={(id, form, attachments, feedback) => { setDraftId(id); setInitial({ form, attachments, ...(feedback ? { feedback } : {}) }); }} />
          : <Welcome onStart={startFresh} onContinue={() => setScreen("continue")} />}
      </div>
    </main>
  );
}

function Welcome({ onStart, onContinue }: { onStart: () => void; onContinue: () => void }) {
  return (
    <div className="grid gap-10">
      <div className="max-w-2xl">
        <p className="leading-relaxed text-muted-foreground">
          The Ocean Brief is where Global Ocean shares the knowledge, experience and perspectives shaping the future of marine and aquaculture industries.
        </p>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          You bring the expertise. We provide the platform. Whether you're exploring a new technology, explaining an engineering challenge or sharing an industry development, your contribution helps professionals make better-informed decisions.
        </p>
        <p className="mt-6 border-l-2 border-brand-red pl-4 font-medium text-foreground">
          Great articles don't need to sound complicated. They need to teach something valuable.
        </p>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button size="lg" onClick={onStart}>Start an article</Button>
        <Button size="lg" variant="outline" onClick={onContinue}>Continue a draft</Button>
        <Button size="lg" variant="ghost" className="brief-rules-link bg-brand-red text-surface-white hover:bg-brand-red/90 hover:text-surface-white" asChild><Link to="/submit/ocean-brief/guide">OCEAN BRIEF GUIDELINES</Link></Button>
      </div>
      <Guidance />
    </div>
  );
}

function Guidance() {
  return (
    <div className="grid gap-3">
      <details className="border border-border bg-card p-5">
        <summary className="cursor-pointer font-display text-lg">What makes a great Ocean Brief article?</summary>
        <div className="mt-4 grid gap-4 text-sm leading-relaxed text-muted-foreground">
          <p><strong className="text-foreground">Teach something useful.</strong> The reader should leave with knowledge they can apply, discuss or consider.</p>
          <p><strong className="text-foreground">Bring real expertise.</strong> Share technical understanding, practical experience or informed industry perspective.</p>
          <p><strong className="text-foreground">Explain why it matters.</strong> Don't just describe developments. Explain their implications for the industry.</p>
          <p><strong className="text-foreground">Support important claims.</strong> Use credible sources, technical knowledge and factual evidence.</p>
          <p><strong className="text-foreground">Write for industry professionals.</strong> Be knowledgeable and direct, but avoid unnecessary jargon and generic corporate language.</p>
          <p><strong className="text-foreground">Make the subject interesting.</strong> Strong headlines, compelling opening paragraphs and clear insights make technical subjects worth reading.</p>
          <p><strong className="text-foreground">Avoid turning the article into an advertisement.</strong> Global Ocean's expertise should become apparent through the quality of the information.</p>
          <p className="border-l-2 border-brand-red pl-4 font-medium text-foreground">The goal isn't to tell readers we're experts. It's to give them a reason to believe it.</p>
        </div>
      </details>
      <details className="border border-border bg-card p-5">
        <summary className="cursor-pointer font-display text-lg">Need a little inspiration?</summary>
        <div className="mt-4 grid gap-4 text-sm leading-relaxed text-muted-foreground">
          <p><strong className="text-foreground">Aquaculture: "Fish Health Is Not Just a Biology Problem".</strong> Explore how oxygen systems, water movement and infrastructure affect fish health and operating performance.</p>
          <p><strong className="text-foreground">Shipbuilding: "Before You Choose a Shipyard".</strong> Explain the often-overlooked factors that affect construction quality, accountability and lifecycle costs.</p>
          <p><strong className="text-foreground">Power: "When the Power Stops".</strong> Explain how power failures can affect critical marine and aquaculture systems.</p>
          <p><strong className="text-foreground">Middle East / GCC: "Engineering Aquaculture for the Middle East".</strong> Explore how regional temperatures, environmental conditions, infrastructure and local knowledge influence system design across the UAE and the Gulf Cooperation Council.</p>
          <p><strong className="text-foreground">Marine Engineering: "The Question Before the Question".</strong> Explain why maintainability, equipment access and long-term performance should be considered before construction starts.</p>
          <p className="text-xs">These are inspiration only. Your article comes from your own experience.</p>
        </div>
      </details>
    </div>
  );
}

function Gate({ passcode, setPasscode, onUnlock }: { passcode: string; setPasscode: (v: string) => void; onUnlock: () => void }) {
  const check = useServerFn(checkEditorialPasscode);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function go(e: FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try { const r = await check({ data: { passcode } }); r["ok"] ? onUnlock() : setErr("That passcode isn't right. Ask the editorial team for the current one."); }
    catch { setErr("Something went wrong. Please try again."); } finally { setBusy(false); }
  }
  return (
    <form onSubmit={go} className="max-w-md border border-border bg-card p-8">
      <h2 className="font-display text-2xl">Team passcode</h2>
      <p className="mt-2 text-sm text-muted-foreground">Enter the editorial passcode shared with the Global Ocean team.</p>
      <Input type="password" autoComplete="current-password" value={passcode} onChange={e => setPasscode(e.target.value)} className="mt-6" aria-label="Team passcode" />
      {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
      <Button type="submit" disabled={busy || !passcode} className="mt-6 w-full">{busy ? "Checking…" : "Continue"}</Button>
    </form>
  );
}

function ContinueDraft({ passcode, onBack, onResume }: {
  passcode: string; onBack: () => void;
  onResume: (id: string, form: Form, attachments: Attachment[], feedback?: { status: string; note: string }) => void;
}) {
  const list = useServerFn(listMyBriefs);
  const get = useServerFn(getMyBrief);
  const [email, setEmail] = useState(getPortalEmail());
  const [rows, setRows] = useState<{ id: string; headline: string; status: string; reference: string | null; updated_at: string; review_notes: string | null }[] | null>(null);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);

  async function find(e: FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try { setRows(await list({ data: { passcode, email } })); setPortalEmail(email); }
    catch (ex) { setErr(ex instanceof Error ? ex.message : "Something went wrong."); } finally { setBusy(false); }
  }

  async function open(id: string) {
    setBusy(true); setErr("");
    try {
      const row = await get({ data: { passcode, email, id } });
      const r = row as Record<string, unknown>;
      const form: Form = {
        ...emptyForm,
        contributorName: String(r["contributor_name"] ?? ""), contributorEmail: String(r["contributor_email"] ?? ""),
        department: String(r["department"] ?? ""), jobTitle: String(r["job_title"] ?? ""),
        writingMode: (r["writing_mode"] as Form["writingMode"]) || "", coContributors: String(r["co_contributors"] ?? ""),
        articleType: String(r["article_type"] ?? ""), primaryCategory: String(r["primary_category"] ?? ""),
        secondaryCategories: (r["secondary_categories"] as string[]) ?? [], audience: (r["audience"] as string[]) ?? [],
        headline: String(r["headline"] ?? ""), purpose: String(r["purpose"] ?? ""), learn: String(r["learn"] ?? ""),
        whyNow: String(r["why_now"] ?? ""), whyNowDetail: String(r["why_now_detail"] ?? ""),
        perspective: String(r["perspective"] ?? ""), perspectiveDetail: String(r["perspective_detail"] ?? ""),
        body: String(r["body"] ?? ""), keyTakeaway: String(r["key_takeaway"] ?? ""),
        supports: (r["supports"] as string[]) ?? [],
        sourcesList: (r["sources_list"] as Form["sourcesList"]) ?? [],
        timeSensitive: !!r["time_sensitive"], eventDate: String(r["event_date"] ?? ""),
        publishDeadline: String(r["publish_deadline"] ?? ""), urgencyReason: String(r["urgency_reason"] ?? ""),
      };
      const attachments = ((r["attachments"] as { path: string; name: string; type: string; caption: string; attribution: string; cover: boolean }[]) ?? [])
        .map(a => ({ file: null, preview: "", name: a.name, type: a.type, path: a.path, caption: a.caption, attribution: a.attribution, cover: a.cover }));
      onResume(id, form, attachments, r["review_notes"] ? { status: String(r["status"] ?? ""), note: String(r["review_notes"]) } : undefined);
    } catch (ex) { setErr(ex instanceof Error ? ex.message : "Something went wrong."); } finally { setBusy(false); }
  }

  return (
    <div className="max-w-xl">
      <h2 className="font-display text-3xl">Continue a draft</h2>
      <p className="mt-2 text-sm text-muted-foreground">Enter the email you used when you started the article.</p>
      <form onSubmit={find} className="mt-6 flex gap-2">
        <Input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@globalocean.com.au" aria-label="Your email" />
        <Button type="submit" disabled={busy || !email}>{busy ? "Looking…" : "Find my articles"}</Button>
      </form>
      {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
      {rows && (rows.length === 0
        ? <p className="mt-6 text-sm text-muted-foreground">No articles found for that email.</p>
        : <ul className="mt-6 grid gap-3">
            {rows.map(r => (
              <li key={r["id"]}>
                <button type="button" disabled={busy} onClick={() => open(r["id"])}
                  className="w-full border border-border bg-card p-4 text-left transition-colors hover:border-ink disabled:opacity-50">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">{DRAFT_STATUSES[r["status"] as DraftStatus] ?? r["status"]}</span>
                    <span className="text-xs text-muted-foreground">{r["reference"]}</span>
                  </div>
                  <p className="mt-1 font-display text-lg">{r["headline"]}</p>
                  {r["review_notes"] && <p className="mt-2 line-clamp-2 text-sm text-muted-foreground"><span className="font-semibold text-brand-red">Feedback: </span>{r["review_notes"]}</p>}
                </button>
              </li>))}
          </ul>)}
      <Button variant="link" className="mt-6 px-0" onClick={onBack}>Back</Button>
    </div>
  );
}

function Field({ label, error, children, hint, group }: { label: string; error?: string | undefined; hint?: string | undefined; group?: boolean; children: ReactNode }) {
  const Tag = group ? "div" : "label";
  return <Tag role={group ? "group" : undefined} aria-label={group ? label : undefined} className="grid gap-2 text-sm font-medium">{label}{hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}{children}{error && <span className="text-xs text-destructive">{error}</span>}</Tag>;
}

function Cards({ options, value, onPick, multi }: {
  options: readonly { value: string; label: string; hint?: string }[] | readonly string[];
  value: string | string[]; onPick: (v: string) => void; multi?: boolean;
}) {
  const isOn = (v: string) => Array.isArray(value) ? value.includes(v) : value === v;
  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {options.map(o => {
        const opt = typeof o === "string" ? { value: o, label: o, hint: undefined } : o;
        const on = isOn(opt.value);
        return (
          <button type="button" key={opt.value} onClick={() => onPick(opt.value)} aria-pressed={on}
            className={`border p-4 text-left transition-colors ${on ? "border-brand-red bg-brand-red text-primary-foreground" : "border-border bg-card hover:border-brand-red"}`}>
            <span className="text-sm font-semibold">{opt.label}</span>
            {opt.hint && <span className={`mt-1 block text-xs ${on ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{opt.hint}</span>}
          </button>);
      })}
      {multi !== undefined && null}
    </div>
  );
}

function Wizard({ passcode, initial, draftId, onDone }: {
  passcode: string; initial: { form: Form; attachments: Attachment[]; feedback?: { status: string; note: string } }; draftId: string | undefined; onDone: (ref: string) => void;
}) {
  const save = useServerFn(saveBriefDraft);
  const submit = useServerFn(submitBriefDraft);
  const getUploadUrl = useServerFn(briefUploadUrl);
  const [uploading, setUploading] = useState(false);
  const [step, setStep] = useState(0);
  const [f, setF] = useState<Form>(initial.form);
  const [attachments, setAttachments] = useState<Attachment[]>(initial.attachments);
  const [id, setId] = useState(draftId);
  const [savedAt, setSavedAt] = useState("");
  const [saving, setSaving] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formErr, setFormErr] = useState("");
  const [preview, setPreview] = useState(false);
  const bodyRef = useRef<HTMLTextAreaElement>(null);

  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF(p => ({ ...p, [k]: v }));
  const toggle = (k: "secondaryCategories" | "audience" | "supports", v: string, max?: number) =>
    setF(p => { const arr = p[k]; const on = arr.includes(v);
      if (!on && max && arr.length >= max) return p;
      return { ...p, [k]: on ? arr.filter(x => x !== v) : [...arr, v] }; });

  const words = f.body.trim() ? f.body.trim().split(/\s+/).length : 0;

  async function payload() {
    return {
      passcode, id,
      ...f,
      writingMode: f.writingMode || undefined,
      attachments: await Promise.all(attachments.map(async a => ({
        name: a.name, type: a.type, path: a.path,
        data: "",
        caption: a.caption, attribution: a.attribution, cover: a.cover,
      }))),
      website: "",
    };
  }

  async function persist(quiet = false) {
    if (uploading || attachments.some(a => a.progress === "error")) { if (!quiet) setFormErr("Wait for uploads to finish, or retry/remove failed files before saving."); return false; }
    if (!f.contributorEmail || !f.contributorName) { if (!quiet) setFormErr("Add your name and email on page 1 so we can save your draft."); return false; }
    setSaving(true); setFormErr("");
    try {
      const r = await save({ data: await payload() });
      if (r["id"]) setId(r["id"]);
      setSavedAt(new Date().toLocaleTimeString(undefined, { hour: "2-digit", minute: "2-digit" }));
      return true;
    } catch (ex) { if (!quiet) setFormErr(ex instanceof Error ? ex.message : "Couldn't save."); return false; }
    finally { setSaving(false); }
  }

  /** Required items per step — Continue is blocked until every one is complete. */
  function stepErrors(s: number): Record<string, string> {
    const e: Record<string, string> = {};
    if (s === 0) {
      if (f.contributorName.trim().length < 2) e["contributorName"] = "Please fill this in";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.contributorEmail.trim())) e["contributorEmail"] = "Enter a valid email";
      if (f.department.trim().length < 2) e["department"] = "Please choose one";
      if (f.headline.trim().length < 5) e["headline"] = "Please add a headline (at least 5 characters)";
      if (!f.primaryCategory) e["primaryCategory"] = "Please choose a category";
    }
    if (s === 1) {
      if (countWords(f.body) < MIN_ARTICLE_WORDS) e["body"] = `The full article needs at least ${MIN_ARTICLE_WORDS} words (currently ${countWords(f.body)})`;
      if (uploading || attachments.some(a => a.progress === "error")) e["attachments"] = "Finish or retry your uploads before continuing";
    }
    return e;
  }

  /** Move to step `target`; going forward requires the current step to be complete. */
  async function goTo(target: number) {
    if (target === step) return;
    if (target > step) {
      const errs = stepErrors(step);
      if (Object.keys(errs).length > 0) {
        setErrors(errs);
        setFormErr("Please complete the highlighted items before continuing.");
        return;
      }
      await persist(true);
    }
    setErrors({}); setFormErr("");
    setStep(target); window.scrollTo({ top: 0 });
  }

  async function next() {
    if (step < STEPS.length - 1) await goTo(step + 1);
  }

  async function addFiles(list: FileList | null) {
    if (!list || uploading) return;
    setUploading(true); setFormErr("");
    if (list.length + attachments.length > MAX_ATTACHMENTS) setFormErr(`You can attach up to ${MAX_ATTACHMENTS} files.`);
    for (const file of Array.from(list).slice(0, MAX_ATTACHMENTS - attachments.length)) {
      const type = contentFileType(file.name, file.type);
      if (!type) { setFormErr(`${file.name}: choose a photo, PDF, Word document, audio or video.`); continue; }
      if (file.size > MAX_ATTACHMENT_BYTES) { setFormErr(`${file.name} is over 200 MB. Please use a smaller version.`); continue; }
      const key = `pending-${crypto.randomUUID()}`;
      const preview = URL.createObjectURL(file);
      setAttachments(a => [...a, { file, preview, name: file.name, type, path: key, caption: "", attribution: "", cover: false, progress: "uploading" }]);
      try {
        const { path, token } = await getUploadUrl({ data: { passcode, name: file.name, type, size: file.size } });
        const { error } = await supabase.storage.from("brief-drafts").uploadToSignedUrl(path, token, file, { contentType: type });
        if (error) throw error;
        setAttachments(a => a.map(x => x.path === key ? { ...x, path, file: null, progress: "done" } : x));
      } catch {
        setAttachments(a => a.map(x => x.path === key ? { ...x, progress: "error" } : x));
        setFormErr(`Couldn't upload ${file.name}. Remove it and choose it again to retry.`);
      }
    }
    setUploading(false);
  }

  function insert(token: string) {
    const el = bodyRef.current; if (!el) return;
    const { selectionStart: s, selectionEnd: e, value } = el;
    const wrap = (b: string, a = b) => value.slice(0, s) + b + value.slice(s, e) + a + value.slice(e);
    const nextVal = token === "## " || token === "- " ? value.slice(0, s) + token + value.slice(s)
      : token === "link" ? value.slice(0, s) + "[" + value.slice(s, e) + "](https://)" + value.slice(e)
      : wrap(token);
    set("body", nextVal);
    requestAnimationFrame(() => { el.focus(); el.selectionStart = el.selectionEnd = s + token.length; });
  }

  async function onSubmit() {
    if (uploading || attachments.some(a => a.progress === "error")) { setFormErr("Wait for uploads to finish, or remove failed files and try again."); return; }
    setFormErr("");
    const p = await payload();
    const parsed = briefDraftSubmitSchema.safeParse({ ...p, confirmations: f.confirmations });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const i of parsed.error.issues) errs[String(i.path[0])] ??= i.message;
      setErrors(errs); setFormErr("Please check the highlighted items. A complete article is required before submission."); return;
    }
    setErrors({}); setBusy(true);
    try { const r = await submit({ data: parsed.data }); onDone(r["reference"]); }
    catch (ex) { setFormErr(ex instanceof Error ? ex.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  const stepValidHint: Record<number, string> = {
    0: "Tell us who you are and what your article is about.",
    1: "Write or paste your full article, then add any photos.",
    2: "Check your article, tick the box, then send it to the editorial team.",
  };

  return (
    <div>
      {initial.feedback && (
        <div className="mb-10 border-l-4 border-brand-red bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Feedback from the editorial team · {DRAFT_STATUSES[initial.feedback.status as DraftStatus] ?? initial.feedback.status}</p>
          <p className="mt-3 whitespace-pre-line text-base">{initial.feedback.note}</p>
          <p className="mt-3 text-xs text-muted-foreground">Make the changes below, then resubmit from the final step.</p>
        </div>)}
      {/* Progress */}
      <div className="mb-10">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.2em]">
          <span className="text-brand-red">Step {step + 1} of {STEPS.length}: {STEPS[step]}</span>
          <span className="text-muted-foreground">{saving ? "Saving…" : savedAt ? `Draft saved ${savedAt}` : ""}</span>
        </div>
        <div className="mt-3 flex gap-1">
          {STEPS.map((s, i) => (
            <button key={s} type="button" onClick={() => goTo(i)} aria-label={`Go to step ${i + 1}: ${s}`}
              className={`h-1.5 flex-1 transition-colors ${i <= step ? "bg-brand-deep" : "bg-border"}`} />
          ))}
        </div>
      </div>

      <h2 className="font-display text-3xl md:text-4xl">
        {["Let's start with you.", "Now share what you know.", "Ready to share your expertise?"][step]}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">{stepValidHint[step]}</p>

      <div className="mt-8 grid gap-6">
        {step === 0 && (<>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Your name" error={errors["contributorName"]} hint='For example: "James Bender"'>
              <Input value={f.contributorName} onChange={e => set("contributorName", e.target.value)} />
            </Field>
            <Field label="Your email" error={errors["contributorEmail"]} hint="Used for confirmations, editorial feedback and revision notifications.">
              <Input type="email" value={f.contributorEmail} onChange={e => set("contributorEmail", e.target.value)} />
            </Field>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Position or department" error={errors["department"]}>
              <select value={f.department} onChange={e => set("department", e.target.value)}
                className="h-10 w-full border border-input bg-background px-3 text-sm">
                <option value="">Choose…</option>
                {DEPARTMENTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </Field>
            <Field label="Your job title (optional)">
              <Input value={f.jobTitle} onChange={e => set("jobTitle", e.target.value)} placeholder="Senior Naval Architect" />
            </Field>
          </div>
          <Field label="Working article headline" error={errors["headline"]} hint="Make the reader curious about something important. This is a working headline and may be edited during publishing.">
            <Input value={f.headline} onChange={e => set("headline", e.target.value)} placeholder="Fish Health Is Not Just a Biology Problem" />
          </Field>
            <Field label="Industry category" error={errors["primaryCategory"]}>
              <select value={f.primaryCategory} onChange={e => set("primaryCategory", e.target.value)}
                className="h-10 w-full border border-input bg-background px-3 text-sm">
                <option value="">Choose…</option>
                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </Field>
        </>)}

        {step === 1 && (<>
          <Field label="Full article draft" error={errors["body"]}
            hint={`Minimum ${MIN_ARTICLE_WORDS} words. Suggested length: 500 to 900 words — longer technical articles are welcome where the subject warrants it.`}>
            <div className="border border-border bg-card">
              <div className="flex flex-wrap items-center gap-1 border-b border-border p-2 text-xs">
                {([["## ", "Heading"], ["**", "Bold"], ["*", "Italic"], ["- ", "List"], ["link", "Link"]] as const).map(([t, l]) => (
                  <button key={l} type="button" onClick={() => insert(t)} className="border border-border px-2.5 py-1 font-medium hover:border-ink">{l}</button>
                ))}
                <span className={`ml-auto px-2 ${words < MIN_ARTICLE_WORDS ? "text-brand-red" : "text-muted-foreground"}`}>{words} / {MIN_ARTICLE_WORDS}+ words</span>
                <button type="button" onClick={() => setPreview(!preview)} className="border border-border px-2.5 py-1 font-medium hover:border-ink">
                  {preview ? "Edit" : "Preview"}
                </button>
              </div>
              {preview
                ? <div className="min-h-72 p-4 text-sm" dangerouslySetInnerHTML={{ __html: renderBriefMarkdown(f.body) || '<p class="text-muted-foreground">Nothing to preview yet.</p>' }} />
                : <Textarea ref={bodyRef} rows={16} value={f.body} onChange={e => set("body", e.target.value)}
                    className="border-0 focus-visible:ring-0"
                    placeholder="Write or paste your article here. Use the buttons above for headings, bold, lists and links — pasting from Word or Google Docs works too." />}
            </div>
          </Field>
          <details className="border border-border bg-card p-5">
            <summary className="cursor-pointer font-display text-lg">A useful structure</summary>
            <ol className="mt-4 list-decimal grid gap-2 pl-5 text-sm text-muted-foreground">
              <li><strong className="text-foreground">The opening:</strong> Why should someone care?</li>
              <li><strong className="text-foreground">The context:</strong> What is happening or what problem exists?</li>
              <li><strong className="text-foreground">The insight:</strong> What does your experience or research reveal?</li>
              <li><strong className="text-foreground">The practical implications:</strong> What does this mean for operators, engineers or industry leaders?</li>
              <li><strong className="text-foreground">The conclusion:</strong> What should readers understand or watch next?</li>
            </ol>
            <p className="mt-4 text-xs text-muted-foreground">Optional guidance, not mandatory sections.</p>
          </details>
          <p className="border-l-2 border-brand-red pl-4 text-sm font-medium">
            Please submit a complete article, not just a topic, outline or rough collection of notes. You are responsible for the technical content and industry perspective — the editorial team polishes, it doesn't research or write on your behalf.
          </p>
          <Field group label="Photos and supporting materials" hint={`Up to ${MAX_ATTACHMENTS} files, 200 MB each. Phone photos (including HEIC), PDF and Word documents, audio or video. Audio and video recordings are welcome — the editorial team will use them to help prepare the written article. Anyone in uniform should be wearing Global Ocean red workwear.`}>
            <div className="grid gap-4 sm:grid-cols-2">
              {attachments.map((a, i) => (
                <div key={a.path || a.preview || a.name} className="border border-border bg-card">
                  <ContentFilePreview url={a.preview} name={a.name} type={a.type} />
                  <p role="status" className="break-all px-3 pt-3 text-sm">{a.progress === "uploading" ? `Uploading ${a.name}…` : a.progress === "error" ? `Upload failed: ${a.name}` : a.name}</p>
                  {a.cover && <span className="mx-3 text-xs font-semibold text-brand-red">Cover</span>}
                  <div className="grid gap-2 p-3">
                    <Input placeholder="Caption: what and where" value={a.caption} aria-label="Caption"
                      onChange={e => setAttachments(attachments.map((x, j) => j === i ? { ...x, caption: e.target.value } : x))} />
                    <Input placeholder="Photographer / source" value={a.attribution} aria-label="Attribution"
                      onChange={e => setAttachments(attachments.map((x, j) => j === i ? { ...x, attribution: e.target.value } : x))} />
                    <div className="flex flex-wrap gap-3 text-xs">
                      {!a.cover && a.type.startsWith("image/") && (
                        <Button type="button" variant="outline" className="min-h-11"
                          onClick={() => setAttachments(attachments.map((x, j) => ({ ...x, cover: j === i })))}>Make cover</Button>)}
                      <Button type="button" variant="ghost" className="min-h-11 text-destructive" disabled={a.progress === "uploading"}
                        onClick={() => setAttachments(attachments.filter((_, j) => j !== i))}>Remove</Button>
                    </div>
                  </div>
                </div>))}
            </div>
            {attachments.length < MAX_ATTACHMENTS && <ContentFilePicker onFiles={addFiles} disabled={uploading} />}
            {errors["attachments"] && <p className="text-sm text-destructive">{errors["attachments"]}</p>}
          </Field>
          <Field label="Notes for the editors (optional)" hint="Links, sources or anything the editorial team should know.">
            <Textarea rows={3} value={f.perspectiveDetail} onChange={e => set("perspectiveDetail", e.target.value)} />
          </Field>
        </>)}

        {step === 2 && (<>
          <div className="border border-border bg-card p-6">
            <h3 className="font-display text-xl">Your article at a glance</h3>
            <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
              <div><dt className="text-muted-foreground">Contributor</dt><dd>{f.contributorName || "—"} · {f.contributorEmail || "—"}</dd></div>
              <div><dt className="text-muted-foreground">Article title</dt><dd>{f.headline || "—"}</dd></div>
              <div><dt className="text-muted-foreground">Category</dt><dd>{f.primaryCategory || "—"}</dd></div>
              <div><dt className="text-muted-foreground">Word count</dt><dd>{words}</dd></div>
              <div><dt className="text-muted-foreground">Attachments</dt><dd>{attachments.length}</dd></div>
            </dl>
            <p className="mt-4 text-xs text-muted-foreground">Use the step bar above to return to any section and edit it.</p>
          </div>
          <div className="border border-border bg-card p-6 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Your full article</p>
            <h3 className="mt-3 font-display text-3xl">{f.headline || "Untitled article"}</h3>
            <div className="mt-6 max-w-none text-base leading-relaxed [&_h2]:mt-6 [&_h2]:font-display [&_h2]:text-2xl [&_h3]:mt-4 [&_h3]:font-display [&_h3]:text-xl [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_blockquote]:mt-4 [&_blockquote]:border-l-2 [&_blockquote]:border-brand-red [&_blockquote]:pl-4"
              dangerouslySetInnerHTML={{ __html: renderBriefMarkdown(f.body) || '<p class="text-muted-foreground">No article written yet. Go back to the article step to write it.</p>' }} />
          </div>
          <Field group label="Before you submit" error={errors["confirmations"]}>
            <div className="grid gap-3">
              {CONFIRMATIONS.map(c => (
                <label key={c.key} className="flex items-start gap-3 border border-border bg-card p-4 text-sm font-normal">
                  <input type="checkbox" style={{ accentColor: "var(--brand-red)" }} className="mt-1" checked={!!f.confirmations[c.key]}
                    onChange={e => set("confirmations", { ...f.confirmations, [c.key]: e.target.checked })} />
                  {c.label}
                </label>))}
            </div>
          </Field>
        </>)}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-border pt-6">
        {step > 0 && <Button type="button" variant="outline" onClick={() => goTo(step - 1)}>Back</Button>}
        {step < STEPS.length - 1 && <Button type="button" className="bg-brand-red text-primary-foreground hover:bg-brand-red/90" onClick={next}>Continue</Button>}
        <Button type="button" variant="ghost" disabled={saving} onClick={() => persist()}>{saving ? "Saving…" : "Save draft"}</Button>
        {step === STEPS.length - 1 && (
          <Button type="button" size="lg" className="bg-brand-red text-primary-foreground hover:bg-brand-red/90" disabled={busy} onClick={onSubmit}>{busy ? "Sending…" : "Submit for editorial review"}</Button>)}
      </div>
      {formErr && <p className="mt-4 text-sm text-destructive">{formErr}</p>}
    </div>
  );
}

function Thanks({ reference, onAnother }: { reference: string; onAnother: () => void }) {
  return (
    <div className="border-t-2 border-ink pt-8">
      <h2 className="font-display text-3xl">Your article is in!</h2>
      <p className="mt-3 max-w-xl text-muted-foreground">
        Thank you for contributing to The Ocean Brief. Your article has been submitted for editorial review. We'll notify you if any revisions or additional information are required.
      </p>
      {reference && <p className="mt-4 text-sm">Your submission reference: <strong>{reference}</strong></p>}
      <Button className="mt-8" variant="outline" onClick={onAnother}>Start another article</Button>
    </div>
  );
}
