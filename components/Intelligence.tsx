import { BriefMasthead, BriefStories, editorialWrap } from "@/components/OceanBriefEditorial";
import { OceanBriefSignup } from "@/components/OceanBriefSignup";

export function Intelligence() {
  return (
    <section id="intelligence" aria-labelledby="intelligence-title" className="bg-surface-white py-24 text-ink md:py-32">
      <div className={editorialWrap}>
        <BriefMasthead homepage />
        <BriefStories />
        <div className="mt-16"><OceanBriefSignup source="/" /></div>
      </div>
    </section>
  );
}
