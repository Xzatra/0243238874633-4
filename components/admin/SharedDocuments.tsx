import { useMemo, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, FileSpreadsheet, FileText, Folder, Pencil, Presentation, Search, ClipboardList, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Palette } from "lucide-react";
import { DOC_CATEGORIES, docKind, isGoogleDocUrl } from "@/lib/shared-docs";

type Doc = { id: string; title: string; url: string; description: string | null; category: string; created_by: string | null; created_at: string };

const ICONS = { Doc: FileText, Sheet: FileSpreadsheet, Slides: Presentation, Form: ClipboardList, Drive: Folder, Canva: Palette };

export function SharedDocuments({ email }: { email: string }) {
  const qc = useQueryClient();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [editing, setEditing] = useState<Partial<Doc> | null>(null);
  const [error, setError] = useState("");

  const docs = useQuery({
    queryKey: ["shared-docs"],
    queryFn: async () => {
      const { data, error } = await supabase.from("shared_documents").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as Doc[];
    },
  });

  const save = useMutation({
    mutationFn: async (d: Partial<Doc>) => {
      const row = { title: d.title!.trim(), url: d.url!.trim(), description: d.description?.trim() || null, category: d.category || "General" };
      const res = d.id
        ? await supabase.from("shared_documents").update({ ...row, updated_at: new Date().toISOString() }).eq("id", d.id)
        : await supabase.from("shared_documents").insert({ ...row, created_by: email });
      if (res.error) throw res.error;
    },
    onSuccess: () => { setEditing(null); qc.invalidateQueries({ queryKey: ["shared-docs"] }); },
    onError: (e: Error) => setError(e.message),
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("shared_documents").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["shared-docs"] }),
  });

  const filtered = useMemo(() => {
    const s = q.toLowerCase();
    return (docs.data ?? []).filter((d) =>
      (cat === "all" || d.category === cat) &&
      (!s || `${d.title} ${d.description ?? ""}`.toLowerCase().includes(s)));
  }, [docs.data, q, cat]);

  const grouped = useMemo(() => {
    const m = new Map<string, Doc[]>();
    filtered.forEach((d) => m.set(d.category, [...(m.get(d.category) ?? []), d]));
    const rank = (c: string) => { const i = (DOC_CATEGORIES as readonly string[]).indexOf(c); return i < 0 ? 99 : i; };
    return [...m.entries()]
      .map(([c, list]) => [c, [...list].sort((a, b) => {
        const m = Number(b.title.includes("(MASTER)")) - Number(a.title.includes("(MASTER)"));
        if (m) return m;
        const key = (t: string) => t.toLowerCase().replace(/\b(flyers?|templates?|systems|cards?)\b/g, "").replace(/s\b/g, "").replace(/[^a-z]/g, "");
        const k = key(a.title).localeCompare(key(b.title));
        if (k) return k;
        return Number(/template/i.test(a.title)) - Number(/template/i.test(b.title));
      })] as [string, Doc[]])
      .sort((a, b) => rank(a[0]) - rank(b[0]));
  }, [filtered]);

  function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    if (!editing?.title?.trim()) return setError("Please give the document a name.");
    if (!isGoogleDocUrl(editing.url ?? "")) return setError("Please paste a Google Docs, Sheets, Slides, Drive or Canva link.");
    save.mutate(editing);
  }

  const chip = (v: string, l: string) => (
    <button key={v} type="button" onClick={() => setCat(v)}
      className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${cat === v ? "border-brand-red bg-brand-red text-surface-white" : "border-border text-foreground/70 hover:border-brand-red hover:text-brand-red"}`}>
      {l}
    </button>
  );

  return (
    <section className="mt-8 rounded-sm border border-border bg-card p-6 shadow-sm md:p-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">Library</p>
          <h2 className="mt-2 font-display text-3xl text-foreground md:text-4xl">Shared Documents</h2>
        </div>
        <Button onClick={() => { setError(""); setEditing({ category: "General" }); }} className="bg-brand-red text-surface-white hover:bg-brand-red/90">
          Add document
        </Button>
      </div>

      <p className="mb-6 max-w-2xl text-sm text-muted-foreground">
        These are shortcuts to the live Google files, so everyone always sees the latest version. Make changes in Google as usual.
        Anyone opening a document needs access in Google, either shared with them or set to "Anyone with the link".
      </p>

      <div className="relative mb-4 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search documents" className="pl-9" />
      </div>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
        {chip("all", "All")}
        {DOC_CATEGORIES.map((c) => chip(c, c))}
      </div>

      {docs.isLoading && <p className="text-muted-foreground">Loading…</p>}
      {docs.data && grouped.length === 0 && <p className="text-muted-foreground">No documents yet.</p>}

      <div className="space-y-12">
        {grouped.map(([g, items]) => (
          <div key={g}>
            <h3 className="mb-4 font-display text-xl text-foreground">{g}</h3>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {items.map((d) => {
                const kind = docKind(d.url);
                const Icon = ICONS[kind];
                return (
                  <article key={d.id} className="flex flex-col border-l-2 border-brand-red bg-muted/40 p-5">
                    <div className="flex items-start gap-3">
                      <Icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-deep" aria-label={`Google ${kind}`} />
                      <div className="min-w-0 flex-1">
                        <h4 className="font-medium text-foreground">{d.title}</h4>
                        {d.description && <p className="mt-1 text-sm text-muted-foreground">{d.description}</p>}
                      </div>
                    </div>
                    <p className="mt-4 text-xs text-muted-foreground">
                      Added{d.created_by ? ` by ${d.created_by}` : ""} · {new Date(d.created_at).toLocaleDateString(undefined, { dateStyle: "medium" })}
                    </p>
                    <div className="mt-4 flex items-center gap-2">
                      <Button asChild size="sm" className="bg-brand-red text-surface-white hover:bg-brand-red/90">
                        <a href={d.url} target="_blank" rel="noopener noreferrer">Open document <ExternalLink className="ml-1 h-3.5 w-3.5" /></a>
                      </Button>
                      <Button size="sm" variant="ghost" aria-label="Edit" onClick={() => { setError(""); setEditing(d); }}><Pencil className="h-4 w-4" /></Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button size="sm" variant="ghost" aria-label="Remove"><Trash2 className="h-4 w-4" /></Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Remove “{d.title}”?</AlertDialogTitle>
                            <AlertDialogDescription>This only removes the shortcut. The Google file itself is not touched.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => remove.mutate(d.id)}>Remove</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <Dialog open={!!editing} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editing?.id ? "Edit document" : "Add document"}</DialogTitle></DialogHeader>
          <form onSubmit={submit} className="space-y-4">
            <div><Label htmlFor="doc-url">Google or Canva link</Label>
              <Input id="doc-url" value={editing?.url ?? ""} onChange={(e) => setEditing({ ...editing, url: e.target.value })} placeholder="https://docs.google.com/…" /></div>
            <div><Label htmlFor="doc-title">Name</Label>
              <Input id="doc-title" value={editing?.title ?? ""} onChange={(e) => setEditing({ ...editing, title: e.target.value })} /></div>
            <div><Label htmlFor="doc-cat">Category</Label>
              <select id="doc-cat" value={editing?.category ?? "General"} onChange={(e) => setEditing({ ...editing, category: e.target.value })}
                className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                {DOC_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select></div>
            <div><Label htmlFor="doc-desc">What it's for (optional)</Label>
              <Textarea id="doc-desc" rows={2} value={editing?.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} /></div>
            {error && <p className="text-sm text-destructive">{error}</p>}
            <Button type="submit" disabled={save.isPending} className="w-full bg-brand-red text-surface-white hover:bg-brand-red/90">
              {save.isPending ? "Saving…" : "Save"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}
