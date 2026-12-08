import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { BookOpen, Camera, ShieldCheck, ArrowRight } from "lucide-react";
import { PortalShell } from "@/components/PortalGate";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { listMySubmissions } from "@/lib/social.functions";
import { DRAFT_STATUSES, type DraftStatus } from "@/lib/brief-draft-schema";
import { SOCIAL_STATUSES, type SocialStatus } from "@/lib/social-schema";
import { getPortalEmail, setPortalEmail } from "@/lib/portal-session";

export const Route = createFileRoute("/portal")({
  ssr: false,
  head: () => ({ meta: [
    { title: "Operations Desk · Global Ocean" },
    { name: "description", content: "Private Global Ocean Operations Desk for Ocean Brief articles, social media content and the Admin Desk." },
    { property: "og:title", content: "Operations Desk · Global Ocean" },
    { property: "og:description", content: "Private Operations Desk for the Global Ocean team." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: SubmitPortal,
});

function SubmitPortal() {
  return (
    <PortalShell eyebrow="Global Ocean · Operations Desk" title="Good stories start with the people doing the work."
      subtitle="From the shipyard to the boardroom, the best stories come from the people closest to the work. Share your expertise, projects and experiences with the wider marine and aquaculture community.">
      {passcode => <Landing passcode={passcode} />}
    </PortalShell>
  );
}

function Landing({ passcode }: { passcode: string }) {
  const [mine, setMine] = useState(false);
  return (
    <div className="grid gap-12">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <PortalCard icon={<BookOpen className="h-7 w-7" />} title="The Ocean Brief" label="Industry intelligence & thought leadership"
          body="Share industry expertise, technical insights and original articles that educate and inform marine and aquaculture professionals."
          cta="Submit an article" to="/submit/brief" />
        <PortalCard icon={<Camera className="h-7 w-7" />} title="Social Media" label="Instagram • Facebook • LinkedIn"
          body="Share project milestones, behind the scenes moments, team stories, equipment updates and company news."
          cta="Submit social content" to="/submit/social" />
        <PortalCard icon={<ShieldCheck className="h-7 w-7" />} title="Admin Desk" label="Management & editorial review"
          body="Review article drafts and social posts, sign off approvals, and manage leads and the Team Register."
          cta="Open Admin Desk" to="/admin" />
      </div>
      <div className="border-t border-border pt-8">
        {!mine
          ? <button type="button" onClick={() => setMine(true)} className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-red hover:underline">My submissions →</button>
          : <MySubmissions passcode={passcode} />}
      </div>
    </div>
  );
}

function PortalCard({ icon, title, label, body, cta, to }: { icon: React.ReactNode; title: string; label: string; body: string; cta: string; to: "/submit/brief" | "/submit/social" | "/admin" }) {
  return (
    <Link to={to} className="group flex flex-col border border-border bg-card p-8 transition-colors hover:border-brand-red">
      <span className="text-brand-deep">{icon}</span>
      <h2 className="mt-6 font-display text-3xl">{title}</h2>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-red">{label}</p>
      <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{body}</p>
      <span className="mt-8 inline-flex items-center gap-2 self-start bg-brand-red px-5 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary-foreground">
        {cta} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

type Lists = Awaited<ReturnType<typeof listMySubmissions>>;

function MySubmissions({ passcode }: { passcode: string }) {
  const list = useServerFn(listMySubmissions);
  const [email, setEmail] = useState(getPortalEmail());
  const [data, setData] = useState<Lists | null>(null);
  const [tab, setTab] = useState<"brief" | "social">("brief");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);

  async function load(e: FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try { setData(await list({ data: { passcode, email } })); setPortalEmail(email); }
    catch (ex) { setErr(ex instanceof Error ? ex.message : "Something went wrong."); } finally { setBusy(false); }
  }

  return (
    <div>
      <h2 className="font-display text-3xl">My submissions</h2>
      <form onSubmit={load} className="mt-4 flex max-w-lg gap-2">
        <Input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="The email you submitted with" aria-label="Your email" />
        <Button type="submit" disabled={busy || !email} className="bg-brand-red text-primary-foreground hover:bg-brand-red/90">{busy ? "Loading…" : "Show"}</Button>
      </form>
      {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
      {data && (
        <div className="mt-8">
          <div className="flex gap-6 border-b border-border">
            {(["brief", "social"] as const).map(t => (
              <button key={t} type="button" onClick={() => setTab(t)}
                className={`-mb-px border-b-2 pb-3 text-xs font-semibold uppercase tracking-[0.2em] ${tab === t ? "border-brand-red text-foreground" : "border-transparent text-muted-foreground"}`}>
                {t === "brief" ? `Ocean Brief (${data.briefs.length})` : `Social Media (${data.social.length})`}
              </button>))}
          </div>
          <ul className="mt-4 grid gap-3">
            {tab === "brief" && (data.briefs.length === 0 ? <li className="text-sm text-muted-foreground">No articles yet.</li>
              : data.briefs.map(r => (
                <Row key={r.id} status={DRAFT_STATUSES[r.status as DraftStatus] ?? r.status} title={r.headline} reference={r.reference}
                  date={r.submitted_at ?? r.updated_at} feedback={r.review_notes}
                  action={["draft", "revision_requested"].includes(r.status) ? <Link to="/submit/brief" search={{ continue: 1 }} className="text-sm font-semibold text-brand-red hover:underline">Open draft →</Link> : null} />)))}
            {tab === "social" && (data.social.length === 0 ? <li className="text-sm text-muted-foreground">No social submissions yet.</li>
              : data.social.map(r => (
                <Row key={r.id} status={SOCIAL_STATUSES[r.status as SocialStatus] ?? r.status} title={r.content_type || (r.story ?? "Untitled").slice(0, 80)} reference={r.reference}
                  date={r.submitted_at ?? r.updated_at} feedback={r.contributor_feedback}
                  action={["draft", "needs_info"].includes(r.status) ? <Link to="/submit/social" search={{ id: r.id }} className="text-sm font-semibold text-brand-red hover:underline">{r.status === "needs_info" ? "Add information →" : "Open draft →"}</Link> : null} />)))}
          </ul>
        </div>)}
    </div>
  );
}

function Row({ status, title, reference, date, feedback, action }: { status: string; title: string; reference: string | null; date: string; feedback: string | null; action: React.ReactNode }) {
  return (
    <li className="border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-red">{status}</span>
        <span className="text-xs text-muted-foreground">{reference} · {new Date(date).toLocaleDateString()}</span>
      </div>
      <p className="mt-1 font-display text-lg">{title}</p>
      {feedback && <p className="mt-2 border-l-2 border-brand-red pl-3 text-sm"><span className="font-semibold">Feedback: </span>{feedback}</p>}
      {action && <div className="mt-3">{action}</div>}
    </li>
  );
}
