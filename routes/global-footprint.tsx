import { createFileRoute } from "@tanstack/react-router";
import { BrandWave } from "@/components/BrandWave";
import { GlobalFootprint } from "@/components/GlobalFootprint";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/global-footprint")({
  head: () => ({ meta: [
    { title: "Global Footprint & Shipyards · Global Ocean" },
    { name: "description", content: "Explore Global Ocean’s regional marine network across Australia, New Zealand, Vietnam, the United Arab Emirates and Canada." },
    { property: "og:title", content: "Global Footprint & Shipyards · Global Ocean" },
    { property: "og:description", content: "Explore the regional locations connecting Global Ocean’s international marine network." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: FootprintPage,
});

function FootprintPage() {
  return <><SiteHeader /><main className="relative min-h-screen overflow-hidden bg-ink text-ink-foreground">
    <h1 className="mx-auto max-w-7xl px-6 pt-12 text-4xl md:text-6xl lg:px-10">Global Footprint & Shipyards</h1>
    <GlobalFootprint />
    <BrandWave />
  </main><SiteFooter /></>;
}