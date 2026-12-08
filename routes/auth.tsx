import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Admin sign in · Global Ocean" },
      { name: "description", content: "Secure owner access to Global Ocean’s administration panel." },
      { property: "og:title", content: "Admin sign in · Global Ocean" },
      { property: "og:description", content: "Secure owner access to Global Ocean’s administration panel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  beforeLoad: () => {
    throw redirect({ to: "/admin", replace: true });
  },
  component: () => null,
});
