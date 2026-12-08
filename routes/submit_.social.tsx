import { useEffect, useRef, useState, type ReactNode } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { ContentFilePicker } from "@/components/ContentFilePicker";
import { ContentFilePreview } from "@/components/ContentFilePreview";
import { contentFileType } from "@/lib/content-files";
import { Plus, X } from "lucide-react";
import { PortalShell } from "@/components/PortalGate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { supabase } from "@/integrations/supabase/client";
import { saveSocialDraft, submitSocial, socialUploadUrl, getMySocial } from "@/lib/social.functions";
import {
  SOCIAL_DEPARTMENTS, SOCIAL_TYPES, SOCIAL_TYPE_PROMPTS, SOCIAL_PLATFORMS, SOCIAL_SIGNIFICANCE,
  SOCIAL_POSITIONS, SOCIAL_AFFILIATIONS, SOCIAL_PERMISSIONS, SOCIAL_MAX_FILES, SOCIAL_MAX_BYTES,
  SOCIAL_MAX_PEOPLE, socialSubmitSchema, type SocialPerson,
} from "@/lib/social-schema";
import { getPortalEmail, setPortalEmail } from "@/lib/portal-session";

export const Route = createFileRoute("/submit_/social")({
  ssr: false,
  validateSearch: (s: Record<string, unknown>) => z.object({ id: z.string().uuid().optional() }).parse({ id: typeof s["id"] === "string" ? s["id"] : undefined }),
  head: () => ({ meta: [
    { title: "Share social content · Global Ocean team" },
    { name: "description", content: "Private Global Ocean form for sharing photos, videos and updates with the Marketing team." },
    { property: "og:title", content: "Share social content · Global Ocean team" },
    { property: "og:description", content: "Private social content submission form." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: SocialPage,
});

type Media = { path: string; name: string; type: string; preview: string; progress: "uploading" | "done" | "error" };
type F = {
  contributorName: string; contributorEmail: string; department: string; contentType: string;
  categoryAnswers: Record<string, string>; story: string; captionMeta: string; captionLinkedin: string; significance: string; significanceNote: string;
  extraContext: string; confirmBeforePublish: boolean; platforms: string[]; eventDate: string; location: string;
  permissionStatus: string; noPeople: boolean;
};
const empty: F = {
  contributorName: "", contributorEmail: "", department: "", contentType: "", categoryAnswers: {},
  story: "", captionMeta: "", captionLinkedin: "", significance: "", significanceNote: "", extraContext: "", confirmBeforePublish: false,
  platforms: ["Let Marketing decide"], eventDate: "", location: "", permissionStatus: "", noPeople: false,
};
const emptyPerson: SocialPerson = { name: "", title: "", titleUnknown: false, company: "", position: "", affiliation: "", photos: [] };
const DRAFT_KEY = "go-social-draft";

function SocialPage() {
  return (
    <PortalShell eyebrow="Operations Desk · Social Media" title="Every photo has a story."
      subtitle="From shipyard visits to important meetings, project milestones and the people behind our work, we want to capture the moments worth sharing. Give us the story, the names and the details. Marketing will take care of the rest.">
      {passcode => (
        <>
          <p className="mb-10 border-l-2 border-brand-red pl-4 text-sm font-semibold text-foreground">
            Write the caption in your own words. Marketing will polish it before anything is shared.
          </p>
          <SocialForm passcode={passcode} />
        </>)}
    </PortalShell>
  );
}

const red = "bg-brand-red text-primary-foreground hover:bg-brand-red/90";

function SocialForm({ passcode }: { passcode: string }) {
  const { id: resumeId } = Route.useSearch();
  const save = useServerFn(saveSocialDraft);
  const submit = useServerFn(submitSocial);
  const getUrl = useServerFn(socialUploadUrl);
  const getOne = useServerFn(getMySocial);
  const [f, setF] = useState<F>({ ...empty, contributorEmail: getPortalEmail() });
  const [people, setPeople] = useState<SocialPerson[]>([]);
  const [media, setMedia] = useState<Media[]>([]);
  const [id, setId] = useState<string | undefined>(undefined);
  const [feedback, setFeedback] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);
  const [done, setDone] = useState("");
  const [uploading, setUploading] = useState(false);
  const restored = useRef(false);

  // Resume a saved draft from the server.
  useEffect(() => {
    const email = getPortalEmail();
    if (!resumeId || !email) return;
    getOne({ data: { passcode, email, id: resumeId } }).then(r => {
      restored.current = true;
      setId(r.id); setFeedback(r.contributor_feedback ?? "");
      setF({
        contributorName: r.contributor_name, contributorEmail: r.contributor_email, department: r.department ?? "",
        contentType: r.content_type ?? "", categoryAnswers: (r.category_answers as Record<string, string>) ?? {},
        story: r.story ?? "", captionMeta: r.caption_meta ?? "", captionLinkedin: r.caption_linkedin ?? "", significance: r.significance ?? "", significanceNote: r.significance_note ?? r.importance ?? "",
        extraContext: r.extra_context ?? "", confirmBeforePublish: r.confirm_before_publish,
        platforms: r.platforms?.length ? r.platforms : ["Let Marketing decide"],
        eventDate: r.event_date ?? "", location: r.location ?? "",
        permissionStatus: r.permission_status ?? "", noPeople: ((r.people as SocialPerson[]) ?? []).length === 0 && (r.media as unknown[])?.length > 0,
      });
      setPeople(((r.people as SocialPerson[]) ?? []).map(p => ({ ...emptyPerson, ...p })));
      setMedia(((r.media as { path: string; name: string; type: string }[]) ?? []).map(m => ({ ...m, preview: "", progress: "done" })));
    }).catch(e => setMsg(e instanceof Error ? e.message : "Couldn't open that submission."));
  }, [resumeId, passcode, getOne]);

  // Restore an unsaved local draft, then autosave fields locally as they change.
  useEffect(() => {
    if (resumeId || restored.current) return;
    restored.current = true;
    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      if (!raw) return;
      const d = JSON.parse(raw) as { f?: F; people?: SocialPerson[] };
      if (d.f) setF(p => ({ ...p, ...d.f, contributorEmail: d.f?.contributorEmail || p.contributorEmail }));
      if (d.people) setPeople(d.people);
    } catch { /* ignore corrupt local draft */ }
  }, [resumeId]);

  useEffect(() => {
    if (!restored.current || done) return;
    const t = setTimeout(() => {
      try { localStorage.setItem(DRAFT_KEY, JSON.stringify({ f, people })); } catch { /* storage full */ }
    }, 600);
    return () => clearTimeout(t);
  }, [f, people, done]);

  const set = <K extends keyof F>(k: K, v: F[K]) => setF(p => ({ ...p, [k]: v }));
  const setPerson = (i: number, patch: Partial<SocialPerson>) => setPeople(p => p.map((x, j) => j === i ? { ...x, ...patch } : x));
  const prompts = ((SOCIAL_TYPE_PROMPTS[f.contentType] ?? []) as (string | undefined)[]).filter((p): p is string => !!p);
  const doneMedia = media.filter(m => m.progress === "done");
  const visualMedia = doneMedia.filter(m => /^(image|video)\//.test(m.type));

  async function addFiles(files: FileList | null) {
    if (!files || uploading) return;
    setUploading(true); setMsg("");
    if (files.length + media.length > SOCIAL_MAX_FILES) setMsg(`You can attach up to ${SOCIAL_MAX_FILES} files.`);
    const list = Array.from(files).slice(0, SOCIAL_MAX_FILES - media.length);
    for (const file of list) {
      const type = contentFileType(file.name, file.type);
      if (!type) { setMsg(`${file.name}: choose a photo, PDF, Word document, audio or video.`); continue; }
      if (file.size > SOCIAL_MAX_BYTES) { setMsg(`${file.name} is over 200 MB.`); continue; }
      const key = `pending-${crypto.randomUUID()}`;
      const preview = URL.createObjectURL(file);
      setMedia(m => [...m, { path: key, name: file.name, type, preview, progress: "uploading" }]);
      try {
        const { path, token } = await getUrl({ data: { passcode, name: file.name, type, size: file.size } });
        const { error } = await supabase.storage.from("brief-drafts").uploadToSignedUrl(path, token, file, { contentType: type });
        if (error) throw error;
        setMedia(m => m.map(x => x.path === key ? { ...x, path, progress: "done" } : x));
      } catch {
        setMedia(m => m.map(x => x.path === key ? { ...x, progress: "error" } : x));
      }
    }
    setUploading(false);
  }

  function payload() {
    return {
      ...f, passcode, id, people: f.noPeople ? [] : people,
      media: doneMedia.map(({ path, name, type }) => ({ path, name, type })),
    };
  }

  async function onSave() {
    setMsg(""); setErrors({});
    if (uploading || media.some(m => m.progress === "error")) { setMsg("Wait for uploads to finish, or remove failed files and try again."); return; }
    if (!f.contributorName || !f.contributorEmail) { setMsg("Add your name and email so we can save your draft."); return; }
    setBusy(true);
    try { const r = await save({ data: payload() }); setId(r.id); setPortalEmail(f.contributorEmail); setMsg("Draft saved. Find it later under My submissions."); }
    catch (e) { setMsg(e instanceof Error ? e.message : "Couldn't save."); } finally { setBusy(false); }
  }

  async function onSubmit() {
    setMsg("");
    if (uploading || media.some(m => m.progress === "uploading" || m.progress === "error")) { setMsg("Wait for uploads to finish, or remove failed files and try again."); return; }
    const parsed = socialSubmitSchema.safeParse(payload());
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const i of parsed.error.issues) { const k = String(i.path[0]); if (!e[k]) e[k] = i.message; }
      setErrors(e); setMsg("A few details are missing. They're highlighted above."); return;
    }
    setErrors({}); setBusy(true);
    try {
      const r = await submit({ data: payload() });
      setPortalEmail(f.contributorEmail); setDone(r.reference);
      try { localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
      window.scrollTo({ top: 0 });
    } catch (e) { setMsg(e instanceof Error ? e.message : "Couldn't send. Please try again."); } finally { setBusy(false); }
  }

  if (done) return (
    <div className="border-t-2 border-brand-red pt-8">
      <h2 className="font-display text-4xl">Thanks for sharing!</h2>
      <p className="mt-3 text-muted-foreground">Your story is on its way to Marketing. We'll take care of the next steps.</p>
      <p className="mt-4 text-sm">Your submission reference: <strong>{done}</strong></p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button className={red} onClick={() => { setDone(""); setF({ ...empty, contributorEmail: f.contributorEmail, contributorName: f.contributorName, department: f.department }); setPeople([]); setMedia([]); setId(undefined); setFeedback(""); }}>Share something else</Button>
        <Button variant="outline" asChild><Link to="/portal">Back to the Operations Desk</Link></Button>
      </div>
    </div>);

  return (
    <div className="grid gap-12">
      {feedback && (
        <div className="border-l-4 border-brand-red bg-card p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Marketing needs a little more information</p>
          <p className="mt-3 whitespace-pre-line">{feedback}</p>
        </div>)}

      <Section n="1" title="Who is submitting?">
        <div className="grid gap-4 sm:grid-cols-2">
          <L label="Your name" error={errors["contributorName"]}><Input value={f.contributorName} onChange={e => set("contributorName", e.target.value)} placeholder="e.g. Per Andres Hjetland" /></L>
          <L label="Your email" error={errors["contributorEmail"]}><Input type="email" value={f.contributorEmail} onChange={e => set("contributorEmail", e.target.value)} /></L>
        </div>
        <L label="Your division" error={errors["department"]}>
          <select value={f.department} onChange={e => set("department", e.target.value)} className="h-10 border border-input bg-background px-3 text-sm">
            <option value="">Choose…</option>{SOCIAL_DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
          </select>
        </L>
      </Section>

      <Section n="2" title="What's the story?" hint="Choose the one that fits best.">
        <div className="grid gap-3 sm:grid-cols-2">
          {SOCIAL_TYPES.map(t => { const on = f.contentType === t.value; return (
            <button key={t.value} type="button" aria-pressed={on} onClick={() => set("contentType", t.value)}
              className={`border p-5 text-left transition-colors ${on ? "border-brand-red bg-brand-red text-primary-foreground" : "border-border bg-card hover:border-brand-red"}`}>
              <span className="font-display text-lg tracking-wide">{t.value}</span>
              <span className={`mt-1 block text-xs ${on ? "text-primary-foreground/80" : "text-muted-foreground"}`}>{t.hint}</span>
            </button>); })}
        </div>
        {errors["contentType"] && <p className="text-xs text-destructive">{errors["contentType"]}</p>}
        {prompts.map(p => (
          <L key={p} label={p}>
            <Input value={f.categoryAnswers[p] ?? ""} onChange={e => set("categoryAnswers", { ...f.categoryAnswers, [p]: e.target.value })} />
          </L>))}
      </Section>

      <Section n="3" title="Show us the moment." hint="Original photos and videos, PDFs, documents and audio are welcome. Text-only updates are welcome too.">
        <ContentFilePicker onFiles={addFiles} disabled={uploading} />
        {media.length > 0 && (
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {media.map(m => (
              <li key={m.path} className="relative border border-border bg-card">
                <ContentFilePreview url={m.preview} type={m.type} name={m.name} />
                <p role="status" className="break-all px-2 py-2 text-xs">{m.progress === "uploading" ? `Uploading ${m.name}…` : m.progress === "error" ? "Upload failed. Remove and choose again." : m.name}</p>
                <Button type="button" variant="outline" disabled={m.progress === "uploading"} aria-label={`Remove ${m.name}`} onClick={() => setMedia(x => x.filter(y => y.path !== m.path))}
                  className="m-2 min-h-11"><X className="size-4" /> Remove</Button>
              </li>))}
          </ul>)}
        <div className="grid gap-4 sm:grid-cols-2">
          <L label="When was this? (optional)"><Input type="date" value={f.eventDate} onChange={e => set("eventDate", e.target.value)} /></L>
          <L label="Where was this? (optional)"><Input value={f.location} onChange={e => set("location", e.target.value)} placeholder="e.g. Dubai, UAE" /></L>
        </div>
      </Section>

      {visualMedia.length > 0 && (
        <Section n="4" title="Who's in the photo?" hint="Help us get names, positions and companies right before we share.">
          <label className="flex items-start gap-3 border border-border bg-card p-4 text-sm">
            <input type="checkbox" style={{ accentColor: "var(--brand-red)" }} className="mt-1" checked={f.noPeople}
              onChange={e => set("noPeople", e.target.checked)} />
            <span><strong>No people to identify.</strong> These photos show equipment, places or work without identifiable people.</span>
          </label>
          {!f.noPeople && (
            <>
              {people.map((p, i) => (
                <div key={i} className="grid gap-4 border border-border bg-card p-5">
                  <div className="flex items-center justify-between">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Person {i + 1}</p>
                    <button type="button" onClick={() => setPeople(x => x.filter((_, j) => j !== i))} className="text-xs text-muted-foreground hover:underline">Remove</button>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <L label="Name"><Input value={p.name} onChange={e => setPerson(i, { name: e.target.value })} placeholder="e.g. John Smith" /></L>
                    <L label="Company or organisation"><Input value={p.company} onChange={e => setPerson(i, { company: e.target.value })} placeholder="e.g. Marine Engineering Company" /></L>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <L label="Job title">
                      <Input value={p.title} disabled={p.titleUnknown} onChange={e => setPerson(i, { title: e.target.value })} placeholder="e.g. Managing Director" />
                      <label className="flex items-center gap-2 text-xs font-normal text-muted-foreground">
                        <input type="checkbox" style={{ accentColor: "var(--brand-red)" }} checked={p.titleUnknown}
                          onChange={e => setPerson(i, { titleUnknown: e.target.checked, title: e.target.checked ? "" : p.title })} />
                        Not sure of their exact title
                      </label>
                    </L>
                    <L label="This person is">
                      <select value={p.affiliation} onChange={e => setPerson(i, { affiliation: e.target.value })} className="h-10 border border-input bg-background px-3 text-sm">
                        <option value="">Choose…</option>{SOCIAL_AFFILIATIONS.map(a => <option key={a}>{a}</option>)}
                      </select>
                    </L>
                  </div>
                  <L label="Where are they in the photo?">
                    <select value={p.position} onChange={e => setPerson(i, { position: e.target.value })} className="h-10 border border-input bg-background px-3 text-sm">
                      <option value="">Choose…</option>{SOCIAL_POSITIONS.map(pos => <option key={pos}>{pos}</option>)}
                    </select>
                  </L>
                  {visualMedia.length > 1 && (
                    <div className="grid gap-2 text-sm font-medium">Which photo(s) are they in?
                      <div className="flex flex-wrap gap-2">
                        {visualMedia.map((m, mi) => { const on = p.photos.length === 0 || p.photos.includes(m.path); return (
                          <button key={m.path} type="button" aria-pressed={on}
                            onClick={() => setPerson(i, { photos: on && p.photos.length === 0 ? [m.path] : on ? p.photos.filter(x => x !== m.path) : [...p.photos, m.path] })}
                            className={`relative border-2 ${on ? "border-brand-red" : "border-border opacity-50"}`}>
                            {m.preview && !/hei[cf]/.test(m.type) ? (m.type.startsWith("video/") ? <video src={m.preview} className="h-16 w-16 object-cover" muted /> : <img src={m.preview} alt="" className="h-16 w-16 object-cover" />)
                              : <span className="flex h-16 w-16 items-center justify-center p-1 text-center text-[10px]">{m.name}</span>}
                            <span className="absolute bottom-0 left-0 bg-background/90 px-1 text-[10px]">{mi + 1}</span>
                          </button>); })}
                      </div>
                      <span className="text-xs font-normal text-muted-foreground">All selected means they appear in every photo.</span>
                    </div>)}
                </div>))}
              {people.length < SOCIAL_MAX_PEOPLE && (
                <Button type="button" variant="outline" onClick={() => setPeople(p => [...p, { ...emptyPerson }])}>
                  <Plus className="mr-2 h-4 w-4" /> Add another person
                </Button>)}
            </>)}
          {errors["people"] && <p className="text-xs text-destructive">{errors["people"]}</p>}
        </Section>)}

      <Section n={visualMedia.length > 0 ? "5" : "4"} title="What's happening here?" hint="Tell us why you were there, what happened and what the occasion was. Keep it conversational.">
        <Textarea rows={5} value={f.story} onChange={e => set("story", e.target.value)}
          placeholder="e.g. Per and the Global Ocean team met with an important aquaculture industry representative in Dubai to discuss opportunities for future collaboration in the region." />
        {errors["story"] && <p className="text-xs text-destructive">{errors["story"]}</p>}
      </Section>

      <Section n={visualMedia.length > 0 ? "6" : "5"} title="Write the caption." hint="This is the post itself, in your words. Write it the way you'd like it to appear. Marketing will polish it before anything is shared. Fill in at least one.">
        <L label="Instagram / Facebook caption" error={errors["caption"]}>
          <Textarea rows={6} value={f.captionMeta} onChange={e => set("captionMeta", e.target.value)}
            placeholder="e.g. Great day on the water in Hobart with our engineering team, talking oxygen systems and fish health ahead of summer. #Aquaculture #Tasmania" />
        </L>
        <L label="LinkedIn caption">
          <Textarea rows={8} value={f.captionLinkedin} onChange={e => set("captionLinkedin", e.target.value)}
            placeholder="e.g. This week our engineering lead visited a leading salmon producer in Hobart to discuss how oxygen and air systems can support fish health through the warmer months." />
        </L>
      </Section>

      <Section n={visualMedia.length > 0 ? "7" : "6"} title="What makes this worth sharing?" hint="This is the part that helps us turn an ordinary photo into a meaningful story.">
        <div className="flex flex-wrap gap-2">
          {SOCIAL_SIGNIFICANCE.map(s => { const on = f.significance === s; return (
            <button key={s} type="button" aria-pressed={on} onClick={() => set("significance", s)}
              className={`border px-4 py-2.5 text-sm transition-colors ${on ? "border-brand-red bg-brand-red text-primary-foreground" : "border-border bg-card hover:border-brand-red"}`}>{s}</button>); })}
        </div>
        {errors["significance"] && <p className="text-xs text-destructive">{errors["significance"]}</p>}
        {f.significance && (
          <L label="Tell us a little more" error={errors["significanceNote"]}>
            <Textarea rows={3} value={f.significanceNote} onChange={e => set("significanceNote", e.target.value)}
              placeholder="e.g. This relationship is important because it connects Global Ocean with people helping develop the aquaculture industry across the region." />
          </L>)}
      </Section>

      <Section n={visualMedia.length > 0 ? "8" : "7"} title="Anything else we should know?" hint="Optional. Names, organisations, achievements, technical details or anything that would make the post more interesting.">
        <Textarea rows={3} value={f.extraContext} onChange={e => set("extraContext", e.target.value)}
          placeholder="e.g. This was the first meeting with the regional leadership team, and there may be future opportunities to collaborate on local aquaculture projects." />
        <label className="flex items-start gap-3 border border-border bg-card p-4 text-sm">
          <input type="checkbox" style={{ accentColor: "var(--brand-red)" }} className="mt-1" checked={f.confirmBeforePublish}
            onChange={e => set("confirmBeforePublish", e.target.checked)} />
          <span><strong>Please confirm details with me before publishing.</strong> Marketing will check in with you first.</span>
        </label>
      </Section>

      <Section n={visualMedia.length > 0 ? "9" : "8"} title="Where should we share it?" hint="A suggestion only. Marketing makes the final call and polishes your captions.">
        <div className="grid gap-3 sm:grid-cols-2">
          {SOCIAL_PLATFORMS.map(p => { const on = f.platforms.includes(p); return (
            <button key={p} type="button" aria-pressed={on} onClick={() => set("platforms", [p])}
              className={`border px-5 py-4 text-left text-sm font-semibold transition-colors ${on ? "border-brand-red bg-brand-red text-primary-foreground" : "border-border bg-card hover:border-brand-red"}`}>{p}</button>); })}
        </div>
      </Section>

      <Section n={visualMedia.length > 0 ? "10" : "9"} title="Can we share this publicly?" hint="If you're not sure, or it's confidential, Marketing will confirm permissions before anything is published.">
        <div className="grid gap-3">
          {SOCIAL_PERMISSIONS.map(p => { const on = f.permissionStatus === p.value; return (
            <button key={p.value} type="button" aria-pressed={on} onClick={() => set("permissionStatus", p.value)}
              className={`border px-5 py-4 text-left text-sm font-semibold transition-colors ${on ? "border-brand-red bg-brand-red text-primary-foreground" : "border-border bg-card hover:border-brand-red"}`}>{p.label}</button>); })}
        </div>
        {errors["permissionStatus"] && <p className="text-xs text-destructive">{errors["permissionStatus"]}</p>}
      </Section>

      <div className="flex flex-wrap items-center gap-3 border-t border-border pt-6">
        <Button size="lg" className={red} disabled={busy || uploading} onClick={onSubmit}>{busy ? "Sending…" : "Send to Marketing"}</Button>
        <Button variant="ghost" disabled={busy || uploading} onClick={onSave}>Save draft</Button>
        <Link to="/portal" className="ml-auto text-sm text-muted-foreground hover:underline">Back to the Operations Desk</Link>
      </div>
      {msg && <p className="-mt-8 text-sm text-muted-foreground">{msg}</p>}
    </div>
  );
}

function Section({ n, title, hint, children }: { n: string; title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="grid gap-4">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">{n.padStart(2, "0")}</p>
        <h2 className="mt-1 font-display text-2xl">{title}</h2>
        {hint && <p className="mt-1 text-sm text-muted-foreground">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

function L({ label, error, children }: { label: string; error?: string | undefined; children: ReactNode }) {
  return <label className="grid gap-2 text-sm font-medium">{label}{children}{error && <span className="text-xs text-destructive">{error}</span>}</label>;
}
