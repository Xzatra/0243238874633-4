import { routeBrief } from "@/lib/brief-routing";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { reviewBriefDraft } from "@/lib/brief-drafts.functions";
import { DRAFT_STATUSES, MATT_EMAIL, type DraftStatus } from "@/lib/brief-draft-schema";
import { renderBriefMarkdown } from "@/lib/brief-markdown";
import { formatProjectType } from "@/lib/brief-schema";
import { countryFromLocation } from "@/lib/country";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import { AdminSignIn } from "@/components/AdminSignIn";
import { ContentFilePreview } from "@/components/ContentFilePreview";
import { SocialAdmin } from "@/components/admin/SocialAdmin";
import logoDark from "@/assets/global-ocean-logo-dark.png.asset.json";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { SharedDocuments } from "@/components/admin/SharedDocuments";
import { BarChart3, FolderOpen, FileText, Mail, Newspaper, PhoneCall, Share2, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { AccessApprovals, AccessRequestPopup } from "@/components/admin/AccessApprovals";

export const Route = createFileRoute("/admin")({
  ssr: false,
  head: () => ({
    meta: [
      { title: "Admin Desk · Global Ocean" },
      { name: "description", content: "Private Global Ocean Admin Desk for enquiries, subscribers and the Team Register." },
      { property: "og:title", content: "Admin Desk · Global Ocean" },
      { property: "og:description", content: "Private Global Ocean Admin Desk." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

const fmt = (d: string) =>
  new Date(d).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

function AdminPage() {
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({ data }) => {
      if (active) setSignedIn(!!data.session);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setSignedIn(!!session);
    });
    return () => {
      active = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  const role = useQuery({
    queryKey: ["admin-role"],
    enabled: signedIn === true,
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return { ok: false, owner: false, email: "", request: null as string | null };
      const [{ data }, { data: owner }, { data: req }] = await Promise.all([
        supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" }),
        supabase.rpc("is_owner", { _user_id: u.user.id }),
        supabase.from("admin_access_requests").select("status").eq("user_id", u.user.id).maybeSingle(),
      ]);
      return { ok: !!data, owner: !!owner, email: u.user.email ?? "", request: (req?.status as string | undefined) ?? null };
    },
  });
  const [tab, setTab] = useState("briefs");
  const menu = role.data?.owner
    ? [...ADMIN_MENU, { heading: "Owners", items: [["access", "Admin Access Approvals", ShieldCheck] as [string, string, LucideIcon]] }]
    : ADMIN_MENU;

  async function signOut() {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/admin", replace: true });
  }

  if (signedIn === null)
    return <Shell onSignOut={signOut}><p className="text-muted-foreground">Loading…</p></Shell>;
  if (!signedIn) return <AdminSignIn />;
  if (role.isLoading) return <Shell onSignOut={signOut}><p className="text-muted-foreground">Loading…</p></Shell>;
  if (!role.data?.ok)
    return (
      <Shell onSignOut={signOut}>
        <h1 className="mt-8 text-2xl font-semibold">
          {role.data?.request === "pending" ? "Request received" : "No access"}
        </h1>
        <p className="mt-2 max-w-xl text-muted-foreground">
          {role.data?.request === "pending"
            ? `Thanks. Your request for ${role.data.email} is waiting for an owner to approve it. Sign in again once you've been approved.`
            : role.data?.request === "declined" || role.data?.request === "revoked"
              ? `Admin Desk access for ${role.data.email} isn't active. Please speak to an owner if you think this is a mistake.`
              : `${role.data?.email} isn't an approved admin address.`}
        </p>
      </Shell>
    );

  return (
    <Shell onSignOut={signOut} email={role.data.email}>
      {role.data.owner && <AccessRequestPopup onReview={() => setTab("access")} />}
      <Tabs value={tab} onValueChange={(v) => {
        setTab(v);
        if (typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches) {
          requestAnimationFrame(() => document.getElementById("admin-content")?.scrollIntoView({ behavior: "smooth", block: "start" }));
        }
      }} orientation="vertical" className="flex flex-col gap-8 md:flex-row md:gap-10">
        <aside className="shrink-0 md:w-72">
          <TabsList className="flex h-auto w-full flex-col items-stretch gap-1 rounded-sm border border-border bg-card p-2 shadow-sm md:sticky md:top-6">
            {menu.map((group) => (
              <div key={group.heading ?? "standalone"} className="block">
                {group.heading && (
                  <p className="block px-3 pb-1 pt-5 text-[10px] font-semibold uppercase tracking-[0.25em] text-muted-foreground first:pt-2">
                    {group.heading}
                  </p>
                )}
                {group.items.map(([v, l, Icon]) => (
                  <TabsTrigger key={v} value={v}
                    className="w-full shrink-0 justify-start gap-3 whitespace-nowrap rounded-sm border-l-2 border-transparent bg-transparent px-3 py-2.5 text-sm font-medium text-foreground/70 shadow-none transition-colors hover:bg-brand-red hover:text-surface-white data-[state=active]:border-brand-red data-[state=active]:bg-brand-red/10 data-[state=active]:text-brand-red data-[state=active]:shadow-none">
                    <Icon className="h-4 w-4 shrink-0" />
                    {l}
                  </TabsTrigger>
                ))}
              </div>
            ))}
          </TabsList>
        </aside>
        <div id="admin-content" className="min-w-0 flex-1 scroll-mt-4">
        <TabsContent value="briefs" className="mt-0"><Briefs /></TabsContent>
        <TabsContent value="specialist" className="mt-0"><Specialists /></TabsContent>
        <TabsContent value="brief" className="mt-0"><Subscribers /></TabsContent>
        <TabsContent value="drafts" className="mt-0"><BriefDrafts email={role.data.email} /></TabsContent>
        <TabsContent value="social" className="mt-0"><SocialAdmin /></TabsContent>
        <TabsContent value="team" className="mt-0"><Team /></TabsContent>
        <TabsContent value="docs" className="mt-0"><SharedDocuments email={role.data.email} /></TabsContent>
        {role.data.owner && <TabsContent value="access" className="mt-0"><AccessApprovals /></TabsContent>}
        <TabsContent value="stats" className="mt-0">
          <Panel eyebrow="Audience · Sample data" title="Website Visitor Stats">
            <p className="-mt-4 mb-8 text-sm text-muted-foreground">Sample figures for layout only. Real numbers replace these at launch.</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {[["Visitors", "2,481"], ["Page views", "7,912"], ["Avg. time", "2m 48s"], ["Enquiries", "14"]].map(([k, v]) => (
                <div key={k} className="border-l-2 border-brand-red bg-muted/40 p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{k}</p>
                  <p className="mt-2 font-display text-3xl text-foreground">{v}</p>
                </div>))}
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {([["Where they came from", [["Google search", 44], ["LinkedIn", 22], ["Direct", 18], ["Facebook", 9], ["Instagram", 7]]],
                 ["Top countries", [["Australia", 38], ["Norway", 17], ["Vietnam", 14], ["United Kingdom", 11], ["United States", 9]]]] as const).map(([t, rows]) => (
                <div key={t}>
                  <h3 className="mb-4 font-display text-xl text-foreground">{t}</h3>
                  <ul className="space-y-3">
                    {rows.map(([n, p]) => (
                      <li key={n} className="text-sm">
                        <div className="flex justify-between"><span>{n}</span><span className="text-muted-foreground">{p}%</span></div>
                        <div className="mt-1.5 h-1.5 bg-muted"><div className="h-full bg-brand-deep" style={{ width: `${p}%` }} /></div>
                      </li>))}
                  </ul>
                </div>))}
            </div>
          </Panel>
        </TabsContent>
        </div>
      </Tabs>
    </Shell>
  );
}

const ADMIN_MENU: { heading?: string; items: [string, string, LucideIcon][] }[] = [
  {
    heading: "General administration",
    items: [
      ["team", "Team Register", Users],
      ["stats", "Website Visitor Stats", BarChart3],
      ["docs", "Shared Documents", FolderOpen],
    ],
  },
  {
    heading: "Website activity",
    items: [
      ["briefs", "Start a Project Inquiries", FileText],
      ["specialist", "Talk to a Specialist Requests", PhoneCall],
      ["brief", "Ocean Brief Sign Ups", Mail],
    ],
  },
  {
    heading: "Content management",
    items: [
      ["drafts", "Ocean Brief Submissions", Newspaper],
      ["social", "Social Media Submissions", Share2],
    ],
  },
];

function Shell({ children, onSignOut, email }: { children: ReactNode; onSignOut: () => void; email?: string }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="relative overflow-hidden bg-ink text-ink-foreground">
        <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[28rem] w-[28rem] rounded-full bg-brand-deep/40 blur-3xl" />
        <div aria-hidden className="pointer-events-none absolute -left-20 bottom-0 h-64 w-64 rounded-full bg-brand-sky/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-8">
          <div className="flex items-center justify-between gap-4">
            <img src={logoDark.url} alt="Global Ocean" width={1920} height={357} className="h-10 w-auto md:h-14" />
            <div className="flex items-center gap-4 text-sm">
              {email && <span className="hidden text-ink-foreground/70 sm:inline">{email}</span>}
              <Button variant="outline" size="sm" onClick={onSignOut}
                className="border-ink-foreground/30 bg-transparent text-ink-foreground hover:bg-ink-foreground/10 hover:text-ink-foreground">Sign out</Button>
            </div>
          </div>
          <div className="mt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-sky">Private · Owners only</p>
            <h1 className="mt-3 font-display text-4xl leading-tight md:text-6xl">Admin Desk</h1>
            <p className="mt-5 max-w-xl text-ink-foreground/70">Enquiries, subscribers and your Team Register, in one place.</p>
          </div>
        </div>
        <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="absolute bottom-0 left-0 h-10 w-full text-background">
          <path fill="currentColor" d="M0 40 C 360 0 1080 80 1440 20 L1440 60 L0 60 Z" />
        </svg>
      </header>
      <main className="mx-auto max-w-7xl px-6 pb-16">{children}</main>
    </div>
  );
}

function Panel({ title, count, children, action, eyebrow = "Inbox" }: { title: string; count?: number; children: ReactNode; action?: ReactNode; eyebrow?: string }) {
  return (
    <section className="mt-8 rounded-sm border border-border bg-card p-6 shadow-sm md:p-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">{eyebrow}</p>
          <h2 className="mt-2 flex items-baseline gap-3 font-display text-3xl text-foreground md:text-4xl">
            {title}
            {count !== undefined && <span className="font-sans text-base font-normal text-muted-foreground">{count}</span>}
          </h2>
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

function Empty({ text }: { text: string }) {
  return <p className="py-8 text-center text-muted-foreground">{text}</p>;
}

function CountryFilter<T>({ rows, getLocation, children }: { rows: T[]; getLocation: (r: T) => string | null; children: (filtered: T[]) => ReactNode }) {
  const [active, setActive] = useState("All");
  const countries = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of rows) {
      const c = countryFromLocation(getLocation(r));
      counts.set(c, (counts.get(c) ?? 0) + 1);
    }
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  }, [rows, getLocation]);
  const filtered = active === "All" ? rows : rows.filter((r) => countryFromLocation(getLocation(r)) === active);
  if (countries.length <= 1) return <>{children(rows)}</>;
  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Filter by country">
        {[["All", rows.length] as [string, number], ...countries].map(([c, n]) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={active === c}
            onClick={() => setActive(c)}
            className={`flex items-center gap-2 rounded-sm border px-3.5 py-1.5 text-sm font-medium transition-colors ${
              active === c
                ? "border-brand-red bg-brand-red text-surface-white"
                : "border-border bg-background text-foreground/70 hover:border-brand-red hover:text-brand-red"
            }`}
          >
            {c}
            <span className={`text-xs ${active === c ? "text-surface-white/80" : "text-muted-foreground"}`}>{n}</span>
          </button>
        ))}
      </div>
      {children(filtered)}
    </div>
  );
}

function Briefs() {
  const q = useQuery({
    queryKey: ["admin-briefs"],
    queryFn: async () => {
      const { data, error } = await supabase.from("project_briefs").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const rows = q.data ?? [];
  return (
    <Panel title="Start a Project Inquiries" count={rows.length}>
      {q.isLoading ? <Empty text="Loading…" /> : rows.length === 0 ? <Empty text="No Start a Project Inquiries yet." /> : (
        <CountryFilter rows={rows} getLocation={(r) => r.location}>
          {(filtered) => (
        <div className="space-y-4">
          {filtered.map((r) => (
            <article key={r.id} className="rounded-sm border border-border border-l-4 border-l-brand-deep bg-background p-5 transition-shadow hover:shadow-md">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">{r.name} · {r.company}</h3>
                <span className="text-sm text-muted-foreground">{fmt(r.created_at)}</span>
              </div>
              <p className="text-sm">
                <a className="text-accent hover:underline" href={`mailto:${r.email}`}>{r.email}</a>
                {r.phone && <> · {r.phone}</>}
              </p>
              <dl className="mt-3 grid gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
                <Field k="Project" v={formatProjectType(r.project_type)} />
                <Field k="Goes to" v={(() => { const t = routeBrief(r.project_type); return t.sales === t.director ? `${t.sales} (${t.service})` : `${t.sales}, sales · ${t.director}, managing director (${t.service})`; })()} />
                <Field k="Timeline" v={r.timeline} />
                <Field k="Budget" v={r.budget} />
                <Field k="Location" v={r.location} />
                <Field k="Organisation" v={r.organisation_type} />
                <Field k="Call" v={r.wants_call ? [r.call_day, r.call_window, r.call_timezone].filter(Boolean).join(" · ") || "Yes" : "No"} />
              </dl>
              <p className="mt-3 whitespace-pre-line text-sm">{r.description}</p>
            </article>
          ))}
        </div>
          )}
        </CountryFilter>
      )}
    </Panel>
  );
}

function Field({ k, v }: { k: string; v: string | null | undefined }) {
  return (
    <div><dt className="inline text-muted-foreground">{k}: </dt><dd className="inline">{v || "—"}</dd></div>
  );
}

function Specialists() {
  const q = useQuery({
    queryKey: ["admin-specialists"],
    queryFn: async () => {
      const { data, error } = await supabase.from("specialist_requests").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const rows = q.data ?? [];
  return (
    <Panel title="Talk to a Specialist Requests" count={rows.length}>
      {q.isLoading ? <Empty text="Loading…" /> : rows.length === 0 ? <Empty text="No Talk to a Specialist Requests yet." /> : (
        <CountryFilter rows={rows} getLocation={(r) => r.location}>
          {(filtered) => (
        <div className="space-y-4">
          {filtered.map((r) => (
            <article key={r.id} className="rounded-sm border border-border border-l-4 border-l-brand-deep bg-background p-5 transition-shadow hover:shadow-md">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-semibold">{r.name}</h3>
                <span className="text-sm text-muted-foreground">{fmt(r.created_at)}</span>
              </div>
              <p className="text-sm">
                <a className="text-accent hover:underline" href={`mailto:${r.email}`}>{r.email}</a>
                {" · "}{r.location}{" · prefers "}{r.preferred_time}
              </p>
              <p className="mt-3 whitespace-pre-line text-sm">{r.description}</p>
            </article>
          ))}
        </div>
          )}
        </CountryFilter>
      )}
    </Panel>
  );
}

function Subscribers() {
  const q = useQuery({
    queryKey: ["admin-subscribers"],
    queryFn: async () => {
      const { data, error } = await supabase.from("ocean_brief_subscribers").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });
  const rows = q.data ?? [];
  function exportCsv() {
    const esc = (s: string) => `"${s.replace(/"/g, '""')}"`;
    const csv = ["Name,Email,Signed up from,Date", ...rows.map((r) => [r.name, r.email, r.source, r.created_at].map(esc).join(","))].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "ocean-brief-subscribers.csv";
    a.click();
  }
  return (
    <Panel title="Ocean Brief Sign Ups" count={rows.length} action={rows.length > 0 && <Button variant="outline" size="sm" onClick={exportCsv}>Download list</Button>}>
      {q.isLoading ? <Empty text="Loading…" /> : rows.length === 0 ? <Empty text="No Ocean Brief Sign Ups yet." /> : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b text-muted-foreground">
              <tr><th className="py-2 pr-4">Name</th><th className="py-2 pr-4">Email</th><th className="py-2 pr-4">Signed up from</th><th className="py-2">Date</th></tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-b last:border-0">
                  <td className="py-2 pr-4">{r.name}</td>
                  <td className="py-2 pr-4"><a className="text-accent hover:underline" href={`mailto:${r.email}`}>{r.email}</a></td>
                  <td className="py-2 pr-4">{r.source}</td>
                  <td className="py-2">{fmt(r.created_at)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </Panel>
  );
}

type Member = {
  id: string; photo_url: string | null; first_name: string; last_name: string; known_by: string | null;
  title: string; region: string; department: string | null; brief: string | null; sort_order: number;
  show_on_site: boolean; is_leadership: boolean;
};

function TeamPhoto({ m, className }: { m: Member; className: string }) {
  const path = m.photo_url?.startsWith("team-photos/") ? m.photo_url.slice("team-photos/".length) : null;
  const signed = useQuery({
    queryKey: ["team-photo", path],
    enabled: !!path,
    staleTime: 50 * 60 * 1000,
    queryFn: async () => {
      const { data, error } = await supabase.storage.from("team-photos").createSignedUrl(path!, 3600);
      if (error) throw error;
      return data.signedUrl;
    },
  });
  const src = path ? signed.data : m.photo_url;
  if (src) return <img src={src} alt={`${m.first_name} ${m.last_name}`} className={`${className} object-cover`} loading="lazy" />;
  return (
    <div className={`${className} flex items-center justify-center bg-ink font-display text-lg text-ink-foreground`}>
      {m.first_name[0]}{m.last_name[0]}
    </div>
  );
}

function Team() {
  const qc = useQueryClient();
  const [filter, setFilter] = useState<string>("all");
  const [viewing, setViewing] = useState<Member | null>(null);
  const q = useQuery({
    queryKey: ["admin-team"],
    queryFn: async () => {
      const { data, error } = await supabase.from("team_members").select("*").order("sort_order").order("last_name");
      if (error) throw error;
      return data as Member[];
    },
  });
  const remove = useMutation({
    mutationFn: async (m: Member) => {
      const { error } = await supabase.from("team_members").delete().eq("id", m.id);
      if (error) throw error;
      if (m.photo_url?.startsWith("team-photos/"))
        await supabase.storage.from("team-photos").remove([m.photo_url.slice("team-photos/".length)]);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-team"] }),
  });
  const toggle = useMutation({
    mutationFn: async ({ id, show }: { id: string; show: boolean }) => {
      const { error } = await supabase.from("team_members").update({ show_on_site: show }).eq("id", id);
      if (error) throw error;
    },
    onMutate: ({ id, show }) => qc.setQueryData<Member[]>(["admin-team"], (old) => old?.map((m) => (m.id === id ? { ...m, show_on_site: show } : m))),
    onSettled: () => qc.invalidateQueries({ queryKey: ["admin-team"] }),
  });
  const rows = q.data ?? [];
  const groups = useMemo(() => {
    const m = new Map<string, Member[]>();
    for (const r of rows) m.set(r.region, [...(m.get(r.region) ?? []), r]);
    return [...m.entries()].sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
  }, [rows]);
  const regions = groups.map(([g]) => g);
  const shown = filter === "all" ? groups : groups.filter(([g]) => g === filter);
  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition-colors ${
      active ? "border-ink bg-ink text-ink-foreground" : "border-border bg-background text-foreground hover:border-ink"}`;

  return (
    <Panel eyebrow="People" title="Team Register" count={rows.length} action={<AddMember regions={regions} />}>
      <p className="-mt-4 mb-6 text-sm text-muted-foreground">Tick “Website” to show someone in The team section of the public Our People page. Leadership always shows.</p>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter by country">
        <button type="button" className={chip(filter === "all")} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          All team · {rows.length}
        </button>
        {groups.map(([g, people]) => (
          <button key={g} type="button" className={chip(filter === g)} aria-pressed={filter === g} onClick={() => setFilter(g)}>
            {g} · {people.length}
          </button>
        ))}
      </div>
      {q.isLoading ? <Empty text="Loading…" /> : shown.map(([region, people]) => (
        <div key={region} className="mb-12">
          <div className="mb-5 flex items-baseline gap-4">
            <h3 className="font-display text-2xl text-foreground">{region}</h3>
            <span className="h-px flex-1 bg-border" />
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{people.length} people</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                  <th className="py-3 pr-4 font-semibold">Website</th><th className="py-3 pr-4 font-semibold">Photo</th><th className="py-3 pr-4 font-semibold">First name</th><th className="py-3 pr-4 font-semibold">Last name</th>
                  <th className="py-3 pr-4 font-semibold">Title</th><th className="py-3 pr-4 font-semibold">Region</th>
                  <th className="py-3 pr-4 font-semibold">Department</th><th className="py-3 pr-4 font-semibold">Brief</th><th className="py-3" />
                </tr>
              </thead>
              <tbody>
                {people.map((p) => (
                  <tr key={p.id} tabIndex={0} aria-label={`View the profile for ${p.first_name} ${p.last_name}`}
                    onClick={() => setViewing(p)}
                    onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setViewing(p); } }}
                    className="cursor-pointer border-t border-border align-middle transition-colors hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">
                    <td className="py-3 pr-4" onClick={(e) => e.stopPropagation()}>
                      {p.is_leadership ? <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-brand-red">Leadership</span> : (
                        <input type="checkbox" className="size-5 accent-[var(--brand-red)]" aria-label={`Show ${p.first_name} ${p.last_name} on website`}
                          checked={p.show_on_site} onChange={(e) => toggle.mutate({ id: p.id, show: e.target.checked })} />)}
                    </td>
                    <td className="py-3 pr-4"><TeamPhoto m={p} className="h-16 w-12 rounded-sm" /></td>
                    <td className="py-3 pr-4 font-semibold text-foreground">{p.first_name}</td>
                    <td className="py-3 pr-4 font-semibold text-foreground">{p.last_name}</td>
                    <td className="py-3 pr-4">{p.title}</td>
                    <td className="py-3 pr-4">{p.region}</td>
                    <td className="py-3 pr-4">{p.department}</td>
                    <td className="py-3 pr-4"><Button variant="link" size="sm" className="h-auto p-0" onClick={() => setViewing(p)}>Read</Button></td>
                    <td className="py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <AlertDialog>
                        <AlertDialogTrigger asChild><Button variant="ghost" size="sm" className="text-destructive">Remove</Button></AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Remove {p.first_name} {p.last_name}?</AlertDialogTitle>
                            <AlertDialogDescription>They'll be taken off the Team Register and, if ticked, off the website.</AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => remove.mutate(p)}>Remove</AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <MemberProfile member={viewing} onClose={() => setViewing(null)} />
    </Panel>
  );
}

function MemberProfile({ member, onClose }: { member: Member | null; onClose: () => void }) {
  const website = member?.is_leadership
    ? "Leadership — always shown"
    : member?.show_on_site
      ? "Shown on the website"
      : "Not shown on the website";
  return (
    <Dialog open={!!member} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogContent className="max-h-[88vh] overflow-y-auto sm:max-w-3xl">
        {member && <>
          <DialogHeader className="border-b border-border pb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">Team register</p>
            <DialogTitle className="font-display text-3xl leading-tight">{member.first_name} {member.last_name}</DialogTitle>
            <p className="text-sm text-muted-foreground">{member.title}</p>
          </DialogHeader>
          <div className="grid gap-8 sm:grid-cols-[15rem_1fr]">
            <div className="space-y-5">
              <TeamPhoto m={member} className="aspect-[4/5] w-full rounded-sm bg-ink/5" />
              <dl className="space-y-3 text-sm">
                <Fact k="Region" v={member.region} />
                <Fact k="Department" v={member.department} />
                <Fact k="Website" v={website} />
              </dl>
            </div>
            <div>
              <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Brief</h3>
              <p className="mt-3 whitespace-pre-line border-l-2 border-brand-red pl-4 text-sm leading-relaxed">
                {member.brief || "No brief recorded yet."}
              </p>
            </div>
          </div>
        </>}
      </DialogContent>
    </Dialog>
  );
}

function Fact({ k, v }: { k: string; v: string | null }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">{k}</dt>
      <dd className="mt-0.5 text-foreground">{v || "—"}</dd>
    </div>
  );
}

function AddMember({ regions }: { regions: string[] }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [f, setF] = useState({ first_name: "", last_name: "", known_by: "", title: "", region: "", department: "", brief: "" });
  const [photo, setPhoto] = useState<File | null>(null);
  const preview = useMemo(() => (photo ? URL.createObjectURL(photo) : null), [photo]);
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });
  const add = useMutation({
    mutationFn: async () => {
      const clean = Object.fromEntries(Object.entries(f).map(([k, v]) => [k, v.trim()])) as typeof f;
      let photo_url: string | null = null;
      if (photo) {
        if (photo.size > 5 * 1024 * 1024) throw new Error("Photo must be under 5 MB");
        const ext = (photo.name.split(".").pop() || "jpg").toLowerCase();
        const path = `${crypto.randomUUID()}.${ext}`;
        const up = await supabase.storage.from("team-photos").upload(path, photo, { contentType: photo.type });
        if (up.error) throw up.error;
        photo_url = `team-photos/${path}`;
      }
      const { error } = await supabase.from("team_members").insert({
        ...clean, photo_url, known_by: clean.known_by || clean.first_name,
        department: clean.department || null, brief: clean.brief || null,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-team"] });
      setF({ first_name: "", last_name: "", known_by: "", title: "", region: "", department: "", brief: "" });
      setPhoto(null);
      setOpen(false);
    },
    onError: (e) => setErr(e instanceof Error ? e.message : "Couldn't add"),
  });
  function submit(e: FormEvent) { e.preventDefault(); setErr(null); add.mutate(); }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button size="sm">Add team member</Button></DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader><DialogTitle>Add team member</DialogTitle></DialogHeader>
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
          <div className="flex items-center gap-4 sm:col-span-2">
            {preview
              ? <img src={preview} alt="Selected photo" className="h-24 w-20 rounded-sm object-cover" />
              : <div className="flex h-24 w-20 items-center justify-center rounded-sm border border-dashed border-border text-xs text-muted-foreground">No photo</div>}
            <div className="space-y-1">
              <Label htmlFor="member-photo">Photo</Label>
              <Input id="member-photo" type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files?.[0] ?? null)} />
              <p className="text-xs text-muted-foreground">JPG or PNG, up to 5 MB.</p>
            </div>
          </div>
          <div className="space-y-1"><Label>First name</Label><Input required value={f.first_name} onChange={set("first_name")} /></div>
          <div className="space-y-1"><Label>Last name</Label><Input required value={f.last_name} onChange={set("last_name")} /></div>
          <div className="space-y-1"><Label>Title</Label><Input required value={f.title} onChange={set("title")} /></div>
          <div className="space-y-1">
            <Label>Region</Label>
            <Input required list="regions" value={f.region} onChange={set("region")} placeholder="e.g. Australia" />
            <datalist id="regions">{regions.map((r) => <option key={r} value={r} />)}</datalist>
          </div>
          <div className="space-y-1"><Label>Department</Label><Input value={f.department} onChange={set("department")} /></div>
          <div className="space-y-1 sm:col-span-2"><Label>Brief</Label><Textarea rows={6} value={f.brief} onChange={set("brief")} /></div>
          {err && <p className="text-sm text-destructive sm:col-span-2">{err}</p>}
          <Button type="submit" className="sm:col-span-2" disabled={add.isPending}>{add.isPending ? "Saving…" : "Add to Team Register"}</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}

type DraftAttachment = { path: string; name: string; type: string; caption: string; attribution: string; cover: boolean };
type DraftSource = { name: string; url: string; supports: string };
type Draft = {
  id: string; created_at: string; updated_at: string; status: string; reference: string | null; version: number;
  contributor_name: string; contributor_email: string; department: string | null; job_title: string | null;
  writing_mode: string | null; co_contributors: string | null;
  headline: string; deck: string; article_type: string | null; primary_category: string | null;
  secondary_categories: string[]; audience: string[];
  purpose: string | null; learn: string | null; why_now: string | null; why_now_detail: string | null;
  perspective: string | null; perspective_detail: string | null;
  body: string | null; key_takeaway: string | null; supports: string[]; sources_list: DraftSource[];
  attachments: DraftAttachment[]; time_sensitive: boolean; event_date: string | null;
  publish_deadline: string | null; urgency_reason: string | null;
  submitted_at: string | null; review_notes: string | null;
  // Legacy fields from the pre-rebuild form
  categories: string[]; photos: { path: string; caption: string; cover: boolean }[];
  challenge: string; solution: string; takeaway: string; sources: string | null;
};
type DraftEvent = { id: string; actor_email: string; action: string; note: string | null; version: number; created_at: string };

const EVENT_LABELS: Record<string, string> = {
  submitted: "Submitted for editorial review",
  approved_marketing: "Approved by Marketing",
  approved_matt: "Approved by Matt Wiggins",
  revision_requested: "Revisions requested by Marketing",
  changes_requested_matt: "Changes requested by Matt Wiggins",
  feedback_sent: "Feedback sent to the contributor",
  published: "Marked as published",
};

const FILTERS: [string, string][] = [
  ["all", "All"], ["awaiting_marketing", "Awaiting Marketing"], ["awaiting_matt", "Awaiting Matt"],
  ["revision_requested", "Revisions"], ["approved", "Approved"], ["published", "Published"], ["draft", "Drafts"],
];

function BriefDrafts({ email }: { email: string }) {
  const qc = useQueryClient();
  const [open, setOpen] = useState<Draft | null>(null);
  const [filter, setFilter] = useState("all");
  const q = useQuery({
    queryKey: ["admin-brief-drafts"],
    queryFn: async () => {
      const { data, error } = await supabase.from("brief_drafts").select("*").order("updated_at", { ascending: false });
      if (error) throw error;
      return (data ?? []) as unknown as Draft[];
    },
  });
  const rows = q.data ?? [];
  const count = (s: string) => rows.filter(r => r.status === s).length;
  const shown = filter === "all" ? rows : rows.filter(r => r.status === filter);
  return (
    <Panel eyebrow="Editorial" title="Ocean Brief Submissions" count={rows.length}
      action={<a href="/portal" target="_blank" rel="noreferrer" className="text-sm font-semibold underline">Open Operations Desk</a>}>
      <div className="mb-8 grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {([["awaiting_marketing", "Awaiting Marketing"], ["awaiting_matt", "Awaiting Matt"], ["revision_requested", "Revisions Requested"],
           ["approved", "Approved and Ready"], ["published", "Published"], ["draft", "Drafts"]] as const).map(([s, l]) => (
          <div key={s} className="border-l-2 border-brand-red bg-muted/40 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">{l}</p>
            <p className="mt-1 font-display text-2xl text-foreground">{count(s)}</p>
          </div>))}
      </div>
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map(([v, l]) => (
          <button key={v} type="button" onClick={() => setFilter(v)}
            className={`border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${filter === v ? "border-ink bg-ink text-ink-foreground" : "border-border hover:border-ink"}`}>{l}</button>))}
      </div>
      {q.isLoading ? <Empty text="Loading…" /> : shown.length === 0 ? <Empty text="No articles in this view. Share the Operations Desk (/portal) and the team passcode with contributors." /> : (
        <ul className="grid gap-4">
          {shown.map(d => (
            <li key={d.id}>
              <button type="button" onClick={() => setOpen(d)} className="w-full border-l-2 border-brand-deep bg-muted/30 p-5 text-left transition-colors hover:bg-muted/60">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">{DRAFT_STATUSES[d.status as DraftStatus] ?? d.status}</span>
                  <span className="text-xs text-muted-foreground">{d.reference ?? ""} · {fmt(d.updated_at)}</span>
                </div>
                <p className="mt-2 font-display text-xl text-foreground">{d.headline}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {d.contributor_name} · {d.primary_category ?? d.categories.join(", ")} · {d.attachments.length || d.photos.length} file{(d.attachments.length || d.photos.length) === 1 ? "" : "s"}
                  {d.time_sensitive ? " · Time sensitive" : ""}
                </p>
              </button>
            </li>))}
        </ul>)}
      <Dialog open={!!open} onOpenChange={v => !v && setOpen(null)}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
          {open && <DraftDetail d={open} email={email} onClose={() => setOpen(null)}
            onChanged={() => { qc.invalidateQueries({ queryKey: ["admin-brief-drafts"] }); }} />}
        </DialogContent>
      </Dialog>
    </Panel>
  );
}

function DraftDetail({ d, email, onClose, onChanged }: { d: Draft; email: string; onClose: () => void; onChanged: () => void }) {
  const review = useServerFn(reviewBriefDraft);
  const [note, setNote] = useState("");
  const [preview, setPreview] = useState(false);
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const [sentNote, setSentNote] = useState<string | null>(null);
  const [sent, setSent] = useState(false);
  const isMatt = email.toLowerCase() === MATT_EMAIL;

  const files = useQuery({
    queryKey: ["draft-files", d.id],
    queryFn: async () => Promise.all((d.attachments.length ? d.attachments : d.photos.map(p => ({ ...p, name: p.path, type: "image/jpeg", attribution: "" }))).map(async a => {
      const { data } = await supabase.storage.from("brief-drafts").createSignedUrl(a.path, 3600);
      return { ...a, url: data?.signedUrl ?? "" };
    })),
  });
  const events = useQuery({
    queryKey: ["draft-events", d.id],
    queryFn: async () => {
      const { data } = await supabase.from("brief_draft_events").select("*").eq("draft_id", d.id).order("created_at", { ascending: false });
      return (data ?? []) as DraftEvent[];
    },
  });

  async function act(action: "request_revision" | "approve_marketing" | "approve_matt" | "request_changes" | "publish" | "send_feedback", keepOpen = false) {
    setBusy(true); setErr(""); setSent(false);
    try {
      await review({ data: { id: d.id, action, note } });
      onChanged();
      if (keepOpen) { setSentNote(note); setNote(""); setSent(true); }
      else onClose();
    } catch (ex) { setErr(ex instanceof Error ? ex.message : "Something went wrong."); }
    finally { setBusy(false); }
  }

  const block = (t: string, body: string | null) => body ? (
    <div><h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">{t}</h4><p className="mt-2 whitespace-pre-line text-sm leading-relaxed">{body}</p></div>) : null;
  const images = (files.data ?? []).filter(a => a.type.startsWith("image/"));
  const docs = (files.data ?? []).filter(a => !a.type.startsWith("image/"));
  const words = d.body?.trim() ? d.body.trim().split(/\s+/).length : 0;

  return (
    <div className="grid gap-6">
      <DialogHeader>
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          {DRAFT_STATUSES[d.status as DraftStatus] ?? d.status} · Version {d.version} · {d.reference ?? ""} · {fmt(d.updated_at)}
        </p>
        <DialogTitle className="font-display text-3xl leading-tight">{d.headline}</DialogTitle>
        {d.learn && <p className="text-muted-foreground">{d.learn}</p>}
        {!d.learn && d.deck && <p className="text-muted-foreground">{d.deck}</p>}
      </DialogHeader>

      <div className="flex flex-wrap gap-2">
        <Button type="button" size="sm" variant={preview ? "default" : "outline"} onClick={() => setPreview(!preview)}>
          {preview ? "Back to details" : "Preview article"}
        </Button>
      </div>


      {preview ? (
        <article className="border border-border bg-card p-6 md:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">{d.primary_category ?? "The Ocean Brief"}</p>
          <h3 className="mt-3 font-display text-3xl leading-tight md:text-4xl">{d.headline}</h3>
          <p className="mt-2 text-sm text-muted-foreground">
            By {d.contributor_name}{d.job_title ? `, ${d.job_title}` : ""}{d.department ? ` · ${d.department}` : ""} · {words} words
          </p>
          {images.find(a => a.cover)?.url && (
            <img src={images.find(a => a.cover)!.url} alt="" className="mt-6 w-full object-cover" />)}
          {d.body
            ? <div className="mt-6 text-sm md:text-base" dangerouslySetInnerHTML={{ __html: renderBriefMarkdown(d.body) }} />
            : <p className="mt-6 text-sm text-muted-foreground">No article body yet.</p>}
          {d.key_takeaway && (
            <p className="mt-8 border-l-2 border-brand-red pl-4 text-sm font-medium">Key takeaway: {d.key_takeaway}</p>)}
        </article>
      ) : (<>
        {images.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            {images.map(p => (
              <figure key={p.path} className={p.cover ? "sm:col-span-2" : ""}>
                {p.url && <a href={p.url} target="_blank" rel="noreferrer"><img src={p.url} alt={p.caption} className="w-full object-cover" /></a>}
                <figcaption className="mt-1 text-xs text-muted-foreground">{p.cover ? "Cover · " : ""}{p.caption || "No caption"}{p.attribution ? ` · ${p.attribution}` : ""}</figcaption>
              </figure>))}
          </div>)}
        {docs.length > 0 && (
          <div className="grid gap-2">
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Supporting files</h4>
            {docs.map(a => (
              <div key={a.path} className="min-w-0 border border-border bg-card p-3">
                <ContentFilePreview url={a.url} name={a.name} type={a.type} />
                <Button asChild variant="outline" className="mt-3 min-h-11 h-auto w-full whitespace-normal break-all py-3"><a href={a.url} target="_blank" rel="noreferrer">Open / download {a.name}</a></Button>
                {a.caption && <p className="mt-2 text-sm">{a.caption}</p>}
              </div>))}
          </div>)}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">The article · {words} words</h4>
          {d.body
            ? <div className="mt-3 border border-border bg-card p-6 text-sm md:p-8 md:text-base" dangerouslySetInnerHTML={{ __html: renderBriefMarkdown(d.body) }} />
            : <p className="mt-2 text-sm text-muted-foreground">No article body yet.</p>}
          {d.key_takeaway && <p className="mt-4 border-l-2 border-brand-red pl-4 text-sm font-medium">Key takeaway: {d.key_takeaway}</p>}
        </div>
        <dl className="grid gap-3 border-y border-border py-4 text-sm sm:grid-cols-2">
          <div><dt className="text-muted-foreground">Submitted by</dt><dd>{d.contributor_name}{d.job_title ? `, ${d.job_title}` : ""} · <a className="underline" href={`mailto:${d.contributor_email}`}>{d.contributor_email}</a></dd></div>
          {d.department && <div><dt className="text-muted-foreground">Department</dt><dd>{d.department}</dd></div>}
          {d.co_contributors && <div><dt className="text-muted-foreground">Others involved</dt><dd>{d.co_contributors}</dd></div>}
          {d.article_type && <div><dt className="text-muted-foreground">Article type</dt><dd>{d.article_type}</dd></div>}
          <div><dt className="text-muted-foreground">Category</dt><dd>{[d.primary_category, ...d.secondary_categories].filter(Boolean).join(", ") || d.categories.join(", ")}</dd></div>
          {d.audience.length > 0 && <div><dt className="text-muted-foreground">Audience</dt><dd>{d.audience.join(", ")}</dd></div>}
          {d.purpose && <div><dt className="text-muted-foreground">Purpose</dt><dd>{d.purpose}</dd></div>}
          {d.perspective && <div><dt className="text-muted-foreground">Perspective</dt><dd>{d.perspective}</dd></div>}
          {d.time_sensitive && <div><dt className="text-muted-foreground">Time sensitive</dt><dd>{[d.event_date, d.publish_deadline, d.urgency_reason].filter(Boolean).join(" · ")}</dd></div>}
        </dl>
        {block("Why it matters now", d.why_now_detail)}
        {block("The challenge", d.challenge)}
        {block("The solution", d.solution)}
        {block("The takeaway", d.takeaway)}
        {d.sources_list.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Sources</h4>
            <ul className="mt-2 grid gap-1 text-sm">
              {d.sources_list.map((s, i) => (
                <li key={i}>{s.url ? <a className="underline" href={s.url} target="_blank" rel="noreferrer">{s.name || s.url}</a> : s.name}{s.supports ? ` — ${s.supports}` : ""}</li>))}
            </ul>
          </div>)}
        {block("Sources (legacy)", d.sources)}
      </>)}

      <div className="grid gap-3 border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Editorial feedback</h4>
          <span className="text-xs text-muted-foreground">{DRAFT_STATUSES[d.status as DraftStatus] ?? d.status} · version {d.version}</span>
        </div>
        {(sentNote ?? d.review_notes) && (
          <div className="border-l-4 border-brand-red bg-muted/40 p-3 text-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Feedback the contributor currently sees</p>
            <p className="mt-1 whitespace-pre-line">{sentNote ?? d.review_notes}</p>
          </div>)}
        <label className="grid gap-2 text-sm font-medium">Feedback for the contributor
          <span className="text-xs font-normal text-muted-foreground">They see this at the top of their draft when they reopen it, and beside the article in their list. Required when requesting revisions or changes.</span>
          <Textarea rows={5} value={note} onChange={e => setNote(e.target.value)}
            placeholder="e.g. Great start. Please add a source for the 30% figure and expand the section on maintenance costs." aria-label="Feedback for the contributor" />
        </label>
        {err && <p className="text-sm text-destructive">{err}</p>}
        {sent && <p className="text-sm font-medium text-brand-red">Feedback saved — the contributor sees it when they reopen this article.</p>}
        <div className="flex flex-wrap gap-2">
          <Button size="sm" disabled={busy || !note.trim()} onClick={() => act("send_feedback", true)}>Send feedback</Button>
          {d.status === "awaiting_marketing" && (<>
            <Button size="sm" disabled={busy} onClick={() => act("approve_marketing")}>Approve for Matt</Button>
            <Button size="sm" variant="outline" disabled={busy} onClick={() => act("request_revision")}>Request revision</Button>
          </>)}
          {d.status === "awaiting_matt" && isMatt && (<>
            <Button size="sm" disabled={busy} onClick={() => act("approve_matt")}>Approve for publication</Button>
            <Button size="sm" variant="outline" disabled={busy} onClick={() => act("request_changes")}>Request changes</Button>
          </>)}
          {d.status === "awaiting_matt" && !isMatt && (
            <p className="text-sm text-muted-foreground">Waiting on Matt Wiggins. Only Matt can approve or request changes at this stage.</p>)}
          {d.status === "approved" && (
            <Button size="sm" disabled={busy} onClick={() => act("publish")}>Mark as published</Button>)}
        </div>
        {d.status === "draft" && <p className="text-sm text-muted-foreground">This article hasn't been submitted for review yet, so there's nothing to approve — but you can still send feedback and it appears at the top of their draft.</p>}
        {d.status === "revision_requested" && <p className="text-sm text-muted-foreground">The contributor is working on your feedback. Approval buttons reappear when they resubmit.</p>}
        {d.status === "published" && <p className="text-sm text-muted-foreground">This article is published. You can still send feedback for future versions.</p>}
      </div>

      {(events.data ?? []).length > 0 && (
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">Approval history</h4>
          <ul className="mt-2 grid gap-2 text-sm">
            {(events.data ?? []).map(e => (
              <li key={e.id} className="border-l-2 border-brand-deep pl-3">
                <span className="font-medium">{EVENT_LABELS[e.action] ?? e.action}</span>
                <span className="text-muted-foreground"> · {e.actor_email} · v{e.version} · {fmt(e.created_at)}</span>
                {e.note && <p className="text-muted-foreground">{e.note}</p>}
              </li>))}
          </ul>
        </div>)}

    </div>
  );
}
