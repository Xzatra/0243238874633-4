import { useEffect, useMemo, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ContentFilePreview } from "@/components/ContentFilePreview";
import { updateSocial } from "@/lib/social.functions";
import { SOCIAL_STATUSES, type SocialStatus } from "@/lib/social-schema";

type Row = Database["public"]["Tables"]["social_submissions"]["Row"];
type MediaItem = { path: string; name: string; type: string };
type PersonItem = { name: string; title: string; titleUnknown: boolean; company: string; position: string; affiliation: string; photos: string[] };
const fmt = (d: string) => new Date(d).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });
const label = (s: string) => SOCIAL_STATUSES[s as SocialStatus] ?? s;

export function SocialAdmin() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<"new" | "old">("new");
  const [openId, setOpenId] = useState<string | null>(null);
  const q = useQuery({
    queryKey: ["admin-social"],
    queryFn: async () => {
      const { data, error } = await supabase.from("social_submissions").select("*").neq("status", "draft").order("submitted_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
  const rows = q.data ?? [];
  const shown = useMemo(() => {
    const s = search.trim().toLowerCase();
    const list = rows.filter(r => (filter === "all" || r.status === filter)
      && (!s || [r.contributor_name, r.story, r.content_type, r.reference, r.department].some(v => (v ?? "").toLowerCase().includes(s))));
    return sort === "old" ? [...list].reverse() : list;
  }, [rows, filter, search, sort]);
  const count = (s: string) => rows.filter(r => r.status === s).length;
  const open = rows.find(r => r.id === openId) ?? null;

  return (
    <section className="mt-8 rounded-sm border border-border bg-card p-6 shadow-sm md:p-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">Content</p>
          <h2 className="mt-2 font-display text-3xl text-foreground md:text-4xl">Social media <span className="font-sans text-base font-normal text-muted-foreground">{rows.length}</span></h2>
        </div>
        <a href="/submit/social" target="_blank" rel="noreferrer" className="text-sm font-semibold underline">Open social form</a>
      </div>
      <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {([["new", "New"], ["needs_info", "Needs info"], ["permission_review", "Permission review"], ["approved", "Ready to publish"], ["scheduled", "Scheduled"]] as const).map(([s, l]) => (
          <div key={s} className="border-l-2 border-brand-red bg-muted/40 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{l}</p>
            <p className="mt-1 font-display text-2xl text-foreground">{count(s)}</p>
          </div>))}
      </div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {[["all", "All"], ...Object.entries(SOCIAL_STATUSES).filter(([k]) => k !== "draft")].map(([v, l]) => (
          <button key={v} type="button" onClick={() => setFilter(v!)}
            className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${filter === v ? "border-brand-red bg-brand-red text-primary-foreground" : "border-border hover:border-brand-red"}`}>{l}</button>))}
      </div>
      <div className="mb-6 flex flex-wrap gap-3">
        <Input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search contributor, story or ID" className="max-w-sm" />
        <select value={sort} onChange={e => setSort(e.target.value as "new" | "old")} className="h-10 border border-input bg-background px-3 text-sm">
          <option value="new">Newest first</option><option value="old">Oldest first</option>
        </select>
      </div>
      {q.isLoading ? <p className="py-8 text-center text-muted-foreground">Loading…</p>
        : shown.length === 0 ? <p className="py-8 text-center text-muted-foreground">No social submissions in this view yet. Share /submit with the team.</p> : (
        <ul className="grid gap-4">
          {shown.map(r => (
            <li key={r.id}>
              <button type="button" onClick={() => setOpenId(r.id)} className="w-full border-l-2 border-brand-deep bg-muted/30 p-5 text-left transition-colors hover:bg-muted/60">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">{label(r.status)}</span>
                  <span className="text-xs text-muted-foreground">{r.reference} · {r.submitted_at ? fmt(r.submitted_at) : ""}</span>
                </div>
                <p className="mt-2 font-display text-xl text-foreground">{r.content_type}</p>
                <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">{r.story}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {r.contributor_name} · {r.department} · {(r.media as MediaItem[]).length} file(s){((r.people as PersonItem[]) ?? []).length > 0 ? ` · ${((r.people as PersonItem[]) ?? []).length} people identified` : ""}{r.permission_review ? " · Permission review" : ""}
                </p>
              </button>
            </li>))}
        </ul>)}
      <Dialog open={!!open} onOpenChange={v => !v && setOpenId(null)}>
        <DialogContent className="max-h-[90vh] max-w-5xl overflow-y-auto">
          {open && <SocialDetail key={open.id} r={open} onChanged={() => qc.invalidateQueries({ queryKey: ["admin-social"] })} />}
        </DialogContent>
      </Dialog>
    </section>
  );
}

function SocialDetail({ r, onChanged }: { r: Row; onChanged: () => void }) {
  const update = useServerFn(updateSocial);
  const media = (r.media as MediaItem[]) ?? [];
  const [urls, setUrls] = useState<Record<string, string>>({});
  const [meta] = useState(r.caption_meta ?? "");
  const [li] = useState(r.caption_linkedin ?? "");
  const [notes, setNotes] = useState(r.internal_notes ?? "");
  const [ask, setAsk] = useState(r.contributor_feedback ?? "");
  const [platforms, setPlatforms] = useState<string[]>(r.final_platforms ?? []);
  const [selected, setSelected] = useState<string[]>(r.selected_media?.length ? r.selected_media : media.map(m => m.path));
  const [date, setDate] = useState(r.scheduled_for ?? "");
  const [preview, setPreview] = useState<"instagram" | "facebook" | "linkedin">("instagram");
  const [msg, setMsg] = useState(""); const [busy, setBusy] = useState(false);

  useEffect(() => {
    let alive = true;
    Promise.all(media.map(async m => [m.path, (await supabase.storage.from("brief-drafts").createSignedUrl(m.path, 3600)).data?.signedUrl ?? ""] as const))
      .then(list => { if (alive) setUrls(Object.fromEntries(list)); });
    return () => { alive = false; };
  }, [r.id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function act(status?: string) {
    setBusy(true); setMsg("");
    try {
      await update({ data: {
        id: r.id, ...(status ? { status } : {}), internalNotes: notes, captionMeta: meta, captionLinkedin: li,
        finalPlatforms: platforms, selectedMedia: selected, scheduledFor: date,
        ...(status === "needs_info" ? { contributorFeedback: ask } : {}),
      } });
      setMsg(status ? `Moved to ${label(status)}.` : "Saved."); onChanged();
    } catch (e) { setMsg(e instanceof Error ? e.message : "Couldn't save."); } finally { setBusy(false); }
  }

  const first = selected.map(p => media.find(m => m.path === p)).find(m => m && /^(image|video)\//.test(m.type));
  const caption = preview === "linkedin" ? li : meta;

  return (
    <div className="grid gap-8">
      <DialogHeader>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">{label(r.status)} · {r.reference}</p>
        <DialogTitle className="font-display text-3xl">{r.content_type}</DialogTitle>
        <p className="text-sm text-muted-foreground">{r.contributor_name} · {r.contributor_email} · {r.department}</p>
      </DialogHeader>

      <div className="grid gap-4 border-l-2 border-brand-deep bg-muted/30 p-5 text-sm">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Original submission (kept unchanged)</p>
        {(r.event_date || r.location) && (
          <p><span className="font-semibold">When & where:</span> {[r.event_date, r.location].filter(Boolean).join(" · ")}</p>)}
        <div><p className="font-semibold">What happened</p><p className="whitespace-pre-line">{r.story}</p></div>
        {Object.entries((r.category_answers as Record<string, string>) ?? {}).filter(([, v]) => v).map(([q, a]) => (
          <div key={q}><p className="font-semibold">{q}</p><p className="whitespace-pre-line">{a}</p></div>))}
        <div>
          <p className="font-semibold">Why it matters{r.significance ? ` · ${r.significance}` : ""}</p>
          <p className="whitespace-pre-line">{r.significance_note ?? r.importance}</p>
        </div>
        {r.extra_context && <div><p className="font-semibold">Anything else</p><p className="whitespace-pre-line">{r.extra_context}</p></div>}
        {r.media_notes && <div><p className="font-semibold">About the images</p><p className="whitespace-pre-line">{r.media_notes}</p></div>}
        <p><span className="font-semibold">Suggested platforms:</span> {r.platforms.join(", ")}{r.timing ? <> · <span className="font-semibold">Timing:</span> {r.timing}{r.timing_date ? ` (${r.timing_date})` : ""}{r.timing_reason ? `, ${r.timing_reason}` : ""}</> : ""}</p>
        <p>
          <span className="font-semibold">Permissions:</span>{" "}
          {r.permission_status === "cleared" ? "Cleared for publication by contributor"
            : r.permission_status === "not_sure" ? "Not sure — Marketing to confirm"
            : r.permission_status === "not_yet" ? "Confidential or embargoed — do not publish yet"
            : r.permission_review ? "Review required before sharing" : r.permission_confirmed ? "Confirmed by contributor" : "Not confirmed"}
          {r.confirm_before_publish && <span className="ml-2 border border-brand-red px-2 py-0.5 text-[11px] font-semibold text-brand-red">Confirm details with contributor before publishing</span>}
        </p>
      </div>

      {((r.people as PersonItem[]) ?? []).length > 0 && (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">People identified</p>
          <ul className="grid gap-2 text-sm">
            {((r.people as PersonItem[]) ?? []).map((p, i) => {
              const missing = !p.title && !p.titleUnknown ? "title missing" : !p.company ? "company missing" : "";
              const photoLabel = p.photos.length === 0 ? "All photos"
                : p.photos.map(path => `Photo ${media.findIndex(m => m.path === path) + 1}`).join(", ");
              return (
                <li key={i} className="border border-border bg-muted/30 p-3">
                  <span className="font-semibold">{p.position ? `${p.position}: ` : ""}{p.name}</span>
                  {p.titleUnknown ? <span className="text-muted-foreground">, title to confirm</span> : p.title ? `, ${p.title}` : ""}
                  {p.company ? `, ${p.company}` : ""}
                  {p.affiliation ? <span className="text-muted-foreground"> · {p.affiliation}</span> : ""}
                  <span className="block text-xs text-muted-foreground">{photoLabel}</span>
                  {missing && <span className="mt-1 inline-block border border-brand-red px-2 py-0.5 text-[11px] font-semibold text-brand-red">Missing detail: {missing}</span>}
                </li>);
            })}
          </ul>
        </div>)}

      {media.length > 0 && (
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Media · tick to use in the post</p>
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {media.map(m => (
              <li key={m.path} className="border border-border">
                <ContentFilePreview url={urls[m.path] ?? ""} name={m.name} type={m.type} />
                <div className="flex flex-wrap items-center justify-between gap-2 p-2 text-xs">
                  <label className="flex min-h-11 items-center gap-1.5"><input type="checkbox" style={{ accentColor: "var(--brand-red)" }} checked={selected.includes(m.path)}
                    onChange={e => setSelected(s => e.target.checked ? [...s, m.path] : s.filter(x => x !== m.path))} />Use</label>
                  {urls[m.path] && <Button asChild variant="outline" className="min-h-11"><a href={urls[m.path]} download={m.name} target="_blank" rel="noreferrer">Open / download</a></Button>}
                </div>
              </li>))}
          </ul>
        </div>)}

      <div className="grid gap-6 md:grid-cols-2">
        <div className="grid gap-4">
          <div className="grid gap-2 text-sm font-medium">Instagram / Facebook caption · from contributor<p className="whitespace-pre-line border-l-2 border-brand-red bg-muted/40 p-3 font-normal">{meta || "Not provided"}</p></div>
          <div className="grid gap-2 text-sm font-medium">LinkedIn caption · from contributor<p className="whitespace-pre-line border-l-2 border-brand-red bg-muted/40 p-3 font-normal">{li || "Not provided"}</p></div>
          <div className="grid gap-2 text-sm font-medium">Final platforms
            <div className="flex flex-wrap gap-2">
              {["Instagram", "Facebook", "LinkedIn"].map(p => { const on = platforms.includes(p); return (
                <button key={p} type="button" onClick={() => setPlatforms(s => on ? s.filter(x => x !== p) : [...s, p])}
                  className={`border px-3 py-1.5 text-xs ${on ? "border-brand-red bg-brand-red text-primary-foreground" : "border-border"}`}>{p}</button>); })}
            </div>
          </div>
          <label className="grid gap-2 text-sm font-medium">Proposed publication date<Input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
          <label className="grid gap-2 text-sm font-medium">Internal notes (team only)<Textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} /></label>
        </div>

        <div>
          <div className="mb-3 flex gap-4 text-xs font-semibold uppercase tracking-[0.18em]">
            {(["instagram", "facebook", "linkedin"] as const).map(p => (
              <button key={p} type="button" onClick={() => setPreview(p)} className={`border-b-2 pb-1 ${preview === p ? "border-brand-red" : "border-transparent text-muted-foreground"}`}>{p}</button>))}
          </div>
          <div className="mx-auto max-w-sm border border-border bg-background shadow-sm">
            <div className="flex items-center gap-2 p-3"><div className="h-8 w-8 rounded-full bg-ink" /><div className="text-sm font-semibold">globaloceangroup<p className="text-[11px] font-normal text-muted-foreground">{date ? new Date(date).toLocaleDateString() : "Unscheduled"}</p></div></div>
            {preview !== "instagram" && caption && <p className="whitespace-pre-line px-3 pb-3 text-sm">{caption}</p>}
            {first && urls[first.path] ? (first.type.startsWith("video/") ? <video src={urls[first.path]} className={`w-full object-cover ${preview === "instagram" ? "aspect-square" : "aspect-video"}`} muted />
              : <img src={urls[first.path]} alt="" className={`w-full object-cover ${preview === "instagram" ? "aspect-square" : "aspect-video"}`} />)
              : <div className="flex aspect-video items-center justify-center bg-muted text-xs text-muted-foreground">No media selected</div>}
            {preview === "instagram" && <p className="whitespace-pre-line p-3 text-sm"><span className="font-semibold">globaloceangroup </span>{caption}</p>}
            <p className="border-t border-border px-3 py-2 text-[11px] text-muted-foreground">Approximate preview · {label(r.status)}</p>
          </div>
        </div>
      </div>

      <div className="grid gap-3 border-t border-border pt-6">
        <label className="grid gap-2 text-sm font-medium">Ask the contributor for more information
          <span className="text-xs font-normal text-muted-foreground">They'll see this in My submissions and at the top of their form.</span>
          <Textarea rows={3} value={ask} onChange={e => setAsk(e.target.value)} placeholder="e.g. Who is in the second photo, and are we cleared to name the client?" />
        </label>
        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" disabled={busy} onClick={() => act()}>Save changes</Button>
          <Button size="sm" variant="outline" disabled={busy} onClick={() => act("needs_info")}>Request more information</Button>
          <Button size="sm" variant="outline" disabled={busy} onClick={() => act("in_preparation")}>In preparation</Button>
          <Button size="sm" variant="outline" disabled={busy} onClick={() => act("ready_for_review")}>Ready for review</Button>
          <Button size="sm" className="bg-brand-red text-primary-foreground hover:bg-brand-red/90" disabled={busy} onClick={() => act("approved")}>Approve</Button>
          <Button size="sm" variant="outline" disabled={busy || !date} onClick={() => act("scheduled")}>Schedule</Button>
          <Button size="sm" variant="outline" disabled={busy} onClick={() => act("published")}>Mark published</Button>
          <Button size="sm" variant="ghost" disabled={busy} onClick={() => act("not_selected")}>Not selected</Button>
        </div>
        {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
        <p className="text-xs text-muted-foreground">Nothing posts automatically. Publishing to Instagram, Facebook and LinkedIn is still done by Marketing on each platform.</p>
      </div>
    </div>
  );
}
