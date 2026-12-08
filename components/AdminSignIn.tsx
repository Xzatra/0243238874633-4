import { useState, type FormEvent } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import logoDark from "@/assets/global-ocean-logo-dark.png.asset.json";

type Mode = "signin" | "signup" | "forgot";

export function AdminSignIn() {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setErr(null);
    setMsg(null);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      } else if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin`, data: { full_name: name.trim() } },
        });
        if (error) throw error;
        setMsg("Request sent. Confirm your email from your inbox, then an owner will approve your access.");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setMsg("If that address has an account, a reset link is on its way.");
      }
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 bg-primary px-4">
      <img src={logoDark.url} alt="Global Ocean" width={1920} height={357} className="h-14 w-auto md:h-16" />
      <div className="w-full max-w-md rounded-lg bg-background p-8 shadow-xl">
        <h1 className="text-2xl font-semibold text-foreground">
          {mode === "signin" ? "Admin Desk sign in" : mode === "signup" ? "Request Admin Desk access" : "Reset password"}
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {mode === "signup"
            ? "Create your account. An owner will review and approve your access."
            : "Only approved team members can open the Admin Desk."}
        </p>
        <form onSubmit={submit} method="post" action="/admin" autoComplete="on" className="mt-6 space-y-4">
          {mode === "signup" && (
            <div className="space-y-1.5">
              <Label htmlFor="name">Full name</Label>
              <Input id="name" name="name" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} />
            </div>
          )}
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="username webauthn" inputMode="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          {mode !== "forgot" && (
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" type="password" autoComplete={mode === "signup" ? "new-password" : "current-password webauthn"} required minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
          )}
          {err && <p className="text-sm text-destructive">{err}</p>}
          {msg && <p className="text-sm text-foreground">{msg}</p>}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy ? "Please wait…" : mode === "signin" ? "Sign in" : mode === "signup" ? "Request access" : "Send reset link"}
          </Button>
        </form>
        <div className="mt-6 flex flex-wrap justify-between gap-2 text-sm">
          {mode !== "signin" && <button className="text-accent hover:underline" onClick={() => setMode("signin")}>Back to sign in</button>}
          {mode === "signin" && <button className="text-accent hover:underline" onClick={() => setMode("signup")}>New team member? Request access</button>}
          {mode === "signin" && <button className="text-muted-foreground hover:underline" onClick={() => setMode("forgot")}>Forgot password</button>}
        </div>
      </div>
    </main>
  );
}
