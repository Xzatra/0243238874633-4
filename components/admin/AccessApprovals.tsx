import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export type AccessRequest = {
  id: string; email: string; full_name: string | null; status: string;
  created_at: string; decided_at: string | null; decided_by: string | null;
};

const fmt = (d: string) => new Date(d).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" });

export function useAccessRequests(enabled: boolean) {
  return useQuery({
    queryKey: ["admin-access-requests"],
    enabled,
    queryFn: async () => {
      const { data, error } = await supabase.from("admin_access_requests").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as AccessRequest[];
    },
  });
}

function useDecide() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, decision }: { id: string; decision: "approved" | "declined" | "revoked" }) => {
      const { error } = await supabase.rpc("decide_admin_access", { _request_id: id, _decision: decision });
      if (error) throw error;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["admin-access-requests"] }),
  });
}

const STATUS_LABEL: Record<string, string> = { pending: "Waiting", approved: "Approved", declined: "Declined", revoked: "Access removed" };

export function AccessApprovals() {
  const q = useAccessRequests(true);
  const decide = useDecide();
  const rows = q.data ?? [];
  const pending = rows.filter((r) => r.status === "pending");
  const rest = rows.filter((r) => r.status !== "pending");

  return (
    <section className="mt-8 rounded-sm border border-border bg-card p-6 shadow-sm md:p-10">
      <div className="mb-8 border-b border-border pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-red">Owners only</p>
        <h2 className="mt-2 flex items-baseline gap-3 font-display text-3xl text-foreground md:text-4xl">
          Admin Access Approvals <span className="font-sans text-base font-normal text-muted-foreground">{pending.length} waiting</span>
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">Team members create an account on the Admin Desk sign in page. Approve them here to give full Admin Desk access.</p>
      </div>
      {decide.error && <p className="mb-4 text-sm text-destructive">{(decide.error as Error).message}</p>}
      {q.isLoading ? <p className="text-muted-foreground">Loading…</p> : rows.length === 0 ? (
        <p className="py-8 text-center text-muted-foreground">No access requests yet.</p>
      ) : (
        <ul className="divide-y divide-border">
          {[...pending, ...rest].map((r) => (
            <li key={r.id} className="flex flex-wrap items-center justify-between gap-4 py-4">
              <div>
                <p className="font-medium text-foreground">{r.full_name || r.email}</p>
                <p className="text-sm text-muted-foreground">{r.email} · requested {fmt(r.created_at)}</p>
                {r.decided_at && <p className="text-xs text-muted-foreground">{STATUS_LABEL[r.status]} by {r.decided_by} · {fmt(r.decided_at)}</p>}
              </div>
              <div className="flex items-center gap-2">
                {r.status === "pending" ? (<>
                  <Button size="sm" className="bg-brand-red text-surface-white hover:bg-brand-red/90" disabled={decide.isPending} onClick={() => decide.mutate({ id: r.id, decision: "approved" })}>Approve</Button>
                  <Button size="sm" variant="outline" disabled={decide.isPending} onClick={() => decide.mutate({ id: r.id, decision: "declined" })}>Decline</Button>
                </>) : r.status === "approved" ? (<>
                  <span className="text-sm font-medium text-brand-deep">Approved</span>
                  <Button size="sm" variant="outline" disabled={decide.isPending} onClick={() => decide.mutate({ id: r.id, decision: "revoked" })}>Remove access</Button>
                </>) : (<>
                  <span className="text-sm text-muted-foreground">{STATUS_LABEL[r.status]}</span>
                  <Button size="sm" variant="outline" disabled={decide.isPending} onClick={() => decide.mutate({ id: r.id, decision: "approved" })}>Approve</Button>
                </>)}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function AccessRequestPopup({ onReview }: { onReview: () => void }) {
  const q = useAccessRequests(true);
  const pending = (q.data ?? []).filter((r) => r.status === "pending");
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    if (!shown && pending.length > 0) { setOpen(true); setShown(true); }
  }, [pending.length, shown]);
  return (
    <AlertDialog open={open} onOpenChange={setOpen}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{pending.length} Admin Desk access {pending.length === 1 ? "request" : "requests"} waiting</AlertDialogTitle>
          <AlertDialogDescription>
            {pending.slice(0, 4).map((p) => p.full_name || p.email).join(", ")}{pending.length > 4 ? " and more" : ""} would like access to the Admin Desk.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Later</AlertDialogCancel>
          <AlertDialogAction className="bg-brand-red text-surface-white hover:bg-brand-red/90" onClick={onReview}>Review requests</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
