import { QueryClient } from "@tanstack/react-query";
import { createRouter, createMemoryHistory, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";

import { routeTree } from "@/routeTree.gen";

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe("App routing", () => {
  it("matches a page for / instead of falling back to not found", () => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });

    const matches = router.matchRoutes("/");

    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it.each([
    "nexus-erp",
    "crew-management",
    "safety-management",
    "transportation-management",
    "education-training",
    "financial-management",
    "hr-management",
    "procurement-management",
  ])("provides a dedicated solution route for %s", (slug) => {
    const router = createRouter({ routeTree, context: { queryClient: new QueryClient() } });
    const matches = router.matchRoutes(`/solutions/${slug}`);
    expect(matches.at(-1)?.routeId).toBe("/solutions/$slug");
    expect(matches.at(-1)?.params).toEqual({ slug });
  });

  it.each([
    ["/solutions/nexus-erp", "nexus-erp"],
    ["/services/ai", "ai"],
  ])("loads serializable catalog data for %s", async (path, slug) => {
    if (!path) throw new Error("Missing test path");
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
      history: createMemoryHistory({ initialEntries: [path] }),
    });
    await router.load();
    expect(router.state.matches.at(-1)?.loaderData).toEqual({ slug });
  });
});
