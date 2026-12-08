import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";
import { siteNavLinks } from "@/components/SiteHeader";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("opens the dedicated About page", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/about").at(-1)?.routeId).toBe("/about");
  });
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it("opens the universal services overview", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/services").at(-1)?.routeId).toBe("/services");
  });

  it("opens an individual page for every service", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    for (const slug of ["marine", "air", "power", "oxygen", "engineering", "finance"]) {
      const match = router.matchRoutes("/companies/$slug", { params: { slug } });
      expect(match.at(-1)?.routeId, slug).toBe("/companies/$slug");
    }
  });

  it("points every menu entry at a page that exists", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const hrefs = siteNavLinks.flatMap((item) => ("children" in item ? item.children.map((c) => c.href) : [item.href]));
    const pages = hrefs.filter((href) => !href.includes("#"));
    expect(pages.length).toBeGreaterThan(0);
    for (const href of pages) {
      expect(router.matchRoutes(href).at(-1)?.routeId, href).not.toBe(rootRouteId);
    }
  });

  it("opens the Ocean Brief listing independently of its article pages", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    expect(router.matchRoutes("/ocean-brief").at(-1)?.routeId).toBe("/ocean-brief");
    const article = router.matchRoutes("/ocean-brief/autonomous-shipping-new-regulatory-era");
    expect(article.at(-1)?.routeId).toBe("/ocean-brief_/$slug");
    expect(article.map(match => match.routeId)).not.toContain("/ocean-brief");
  });

  it("serves the Admin Desk at /admin with no extra path segment", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const admin = router.matchRoutes("/admin");
    expect(admin.at(-1)?.routeId).toBe("/admin");
    expect(admin.map(match => match.routeId)).not.toContain("/_authenticated");
    // The old sign-in address must still resolve, so bookmarked links keep working.
    expect(router.matchRoutes("/auth").at(-1)?.routeId).toBe("/auth");
  });
});
