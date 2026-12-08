import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/(legacy)/submit-brief")({
  validateSearch: (s: Record<string, unknown>): { continue?: number } => (s["continue"] ? { continue: 1 } : {}),
  beforeLoad: ({ search }) => { throw redirect({ to: "/submit/brief", search, replace: true }); },
});
