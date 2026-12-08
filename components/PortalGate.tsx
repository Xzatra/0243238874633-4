import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import logoDark from "@/assets/global-ocean-logo-dark.png.asset.json";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { checkEditorialPasscode } from "@/lib/brief-drafts.functions";
import { getPortalPass, setPortalPass } from "@/lib/portal-session";

/** Branded contributor portal shell with the shared team passcode gate. */
export function PortalShell({ eyebrow, title, subtitle, children }: { eyebrow: string; title: string; subtitle?: string; children: (passcode: string) => ReactNode }) {
  const check = useServerFn(checkEditorialPasscode);
  const [passcode, setPasscode] = useState("");
  const [unlocked, setUnlocked] = useState<boolean | null>(null);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);

  useEffect(() => {
    const saved = getPortalPass();
    if (!saved) { setUnlocked(false); return; }
    check({ data: { passcode: saved } }).then(r => { if (r.ok) { setPasscode(saved); setUnlocked(true); } else setUnlocked(false); })
      .catch(() => setUnlocked(false));
  }, [check]);

  async function go(e: FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      const r = await check({ data: { passcode } });
      if (r.ok) { setPortalPass(passcode); setUnlocked(true); } else setErr("That passcode isn't right. Ask the editorial team for the current one.");
    } catch { setErr("Something went wrong. Please try again."); } finally { setBusy(false); }
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="bg-ink text-ink-foreground">
        <div className="mx-auto max-w-5xl px-6 pb-14 pt-8">
          <a href="/portal"><img src={logoDark.url} alt="Global Ocean" width={1920} height={357} className="h-10 w-auto md:h-12" /></a>
          <p className="mt-12 text-xs font-semibold uppercase tracking-[0.3em] text-brand-sky">{eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl leading-tight md:text-6xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-ink-foreground/80 md:text-lg">{subtitle}</p>}
        </div>
      </header>
      <div className="mx-auto max-w-5xl px-6 py-12">
        {unlocked === null ? <p className="text-muted-foreground">Loading…</p>
          : unlocked ? children(passcode)
          : (
            <form onSubmit={go} className="max-w-md border border-border bg-card p-8">
              <h2 className="font-display text-2xl">Team passcode</h2>
              <p className="mt-2 text-sm text-muted-foreground">Enter the passcode shared with the Global Ocean team.</p>
              <Input type="password" autoComplete="current-password" value={passcode} onChange={e => setPasscode(e.target.value)} className="mt-6" aria-label="Team passcode" />
              {err && <p className="mt-3 text-sm text-destructive">{err}</p>}
              <Button type="submit" disabled={busy || !passcode} className="mt-6 w-full bg-brand-red text-primary-foreground hover:bg-brand-red/90">{busy ? "Checking…" : "Continue"}</Button>
            </form>)}
      </div>
    </main>
  );
}
