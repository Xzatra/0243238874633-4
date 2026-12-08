import cover from "@/assets/autonomous-shipping-ocean-brief.png.asset.json";
import aquaculture from "@/assets/aquaculture-closed-containment.png.asset.json";
import aquacultureSalmon from "@/assets/aquaculture-underwater-salmon.png.asset.json";
import aquacultureWater from "@/assets/aquaculture-oxygen-water.png.asset.json";
import aquacultureMonitoring from "@/assets/aquaculture-operator-monitoring.png.asset.json";
import aquacultureMaintenance from "@/assets/aquaculture-integrated-maintenance.png.asset.json";
import aquacultureSections from "@/content/aquaculture.json";
import propulsionCover from "@/assets/propulsion-carrier-sunset.png.asset.json";
import bunkeringHoses from "@/assets/propulsion-bunkering-hoses.png.asset.json";
import fuelTanks from "@/assets/propulsion-fuel-tanks.png.asset.json";
import hybridVessel from "@/assets/propulsion-hybrid-vessel.png.asset.json";
import hydrogenVessel from "@/assets/autonomous-hydrogen-vessel.png.asset.json";
import methanolVessel from "@/assets/propulsion-methanol-vessel.png.asset.json";
import propulsionSections from "@/content/marine-propulsion.json";
import autonomousSections from "@/content/autonomous-shipping.json";
import remoteOperations from "@/assets/autonomous-remote-operations.png.asset.json";
import vesselConnectivity from "@/assets/autonomous-vessel-connectivity.png.asset.json";
import marineDesign from "@/assets/autonomous-marine-design-team.png.asset.json";
import electricCover from "@/assets/electric-workboat-cover.png.asset.json";
import electricCharging from "@/assets/electric-shore-charging.png.asset.json";
import electricBatteries from "@/assets/electric-battery-room.png.asset.json";
import electricMonitoring from "@/assets/electric-hybrid-monitoring.jpg";
import electricPort from "@/assets/electric-port-infrastructure.png.asset.json";
import electricSections from "@/content/electric-vessels.json";
import fishCover from "@/assets/fish-health-cover.png.asset.json";
import fishWater from "@/assets/fish-water-quality.png.asset.json";
import fishCamera from "@/assets/fish-health-camera.png.asset.json";
import fishHandling from "@/assets/fish-gentle-handling.png.asset.json";
import fishMonitoring from "@/assets/fish-integrated-monitoring.png.asset.json";
import fishSections from "@/content/fish-health.json";

export const articleVisuals: Record<string, { image: string; alt: string }> = {
  "fish-water-quality": { image: fishWater.url, alt: "Water quality monitoring equipment on a salmon pen at sunset" },
  "fish-health-camera": { image: fishCamera.url, alt: "Underwater health monitoring camera beside swimming salmon" },
  "fish-gentle-handling": { image: fishHandling.url, alt: "Salmon passing through water filled handling equipment" },
  "fish-integrated-monitoring": { image: fishMonitoring.url, alt: "Aquaculture monitoring display showing dissolved oxygen, temperature and biomass" },
  "electric-shore-charging": { image: electricCharging.url, alt: "Shore charging equipment connected to an electric workboat at the berth" },
  "electric-battery-room": { image: electricBatteries.url, alt: "Marine battery room with battery cabinets, power cables and ventilation equipment" },
  "electric-hybrid-monitoring": { image: electricMonitoring, alt: "Operator in red Global Ocean reflective workwear monitoring vessel battery and power systems" },
  "electric-port-infrastructure": { image: electricPort.url, alt: "Ferries alongside a port with rooftop solar panels and shoreside infrastructure" },
  "aquaculture-salmon": { image: aquacultureSalmon.url, alt: "Salmon swimming beside underwater monitoring equipment" },
  "aquaculture-water": { image: aquacultureWater.url, alt: "Technicians inspecting aquaculture water treatment pipework and instruments" },
  "aquaculture-monitoring": { image: aquacultureMonitoring.url, alt: "Aquaculture operators monitoring fish tanks and feeding systems" },
  "aquaculture-maintenance": { image: aquacultureMaintenance.url, alt: "Engineers maintaining integrated tanks, pumps and piping" },
  "hydrogen-vessel": { image: hydrogenVessel.url, alt: "Crew on the deck of a modern hydrogen fuelled support vessel in harbour at dawn" },
  "methanol-vessel": { image: methanolVessel.url, alt: "Methanol fuelled vessel underway at sunset" },
  "bunkering-hoses": { image: bunkeringHoses.url, alt: "Bunkering hoses connected alongside a vessel at a fuel terminal" },
  "fuel-tanks": { image: fuelTanks.url, alt: "Engineers inspecting alternative fuel tanks and pipework on board a vessel" },
  "hybrid-vessel": { image: hybridVessel.url, alt: "Modern hybrid vessel connected to shore power at the dock" },
  "remote-operations": { image: remoteOperations.url, alt: "Illustration of operators monitoring vessels from a shore based command centre" },
  "vessel-connectivity": { image: vesselConnectivity.url, alt: "Illustration of satellite communications connecting a commercial vessel at sea" },
  "marine-design": { image: marineDesign.url, alt: "Illustration of a marine engineering team reviewing vessel designs" },
};
export type EditorialBlock = { type: string; text?: string; items?: string[]; emphasis?: string[]; visual?: string; caption?: string; align?: string };
export type EditorialSection = { title: string; blocks: EditorialBlock[] };
export type OceanStory = { slug: string; category: string; title: string; deck: string; image: string; alt: string; readTime: string; placeholder: boolean; sections: EditorialSection[]; sources?: { label: string; url: string }[]; cta: { title: string; text: string; specialistLabel?: string } };

export function expectedReadTime(sections: EditorialSection[]) {
  const words = sections.flatMap(section => section.blocks).filter(block => block.type !== "image").map(block => [block.text, ...(block.items ?? [])].filter(Boolean).join(" ")).join(" ").trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.ceil(words / 225))} min read`;
}

export const oceanStories: OceanStory[] = [
  {
    slug: "autonomous-shipping-new-regulatory-era",
    category: "Vessels / Technology",
    title: "Autonomous Shipping Has Entered a New Regulatory Era",
    deck: "The first global safety code for autonomous ships is now in effect. For vessel owners, designers and operators, the important question is not whether every ship is about to become autonomous. It is how autonomy will begin changing the way vessels are designed, approved and operated.",
    image: cover.url, alt: "Global Ocean autonomous shipping cover showing a commercial vessel at sea", readTime: expectedReadTime(autonomousSections), placeholder: false,
    cta: { title: "Planning the next generation of your fleet?", text: "New technology raises important design questions. Talk to Global Ocean about vessel design, engineering and systems integration shaped around your operation." },
    sections: autonomousSections,
    sources: [{ label: "IMO autonomous shipping material", url: "https://www.imo.org/en/MediaCentre/HotTopics/Pages/Autonomous-shipping.aspx" }],
  },
  {
    slug: "marine-propulsion-methanol-ammonia-hydrogen-hybrid",
    category: "Vessels / Engineering / Technology",
    title: "Methanol, Ammonia, Hydrogen or Hybrid: The 20-Year Vessel Decision With No Clear Winner",
    deck: "Shipowners are being asked to make long-life capital decisions while fuels, infrastructure and regulation are still moving. The smartest decision may not be predicting the winner. It may be designing a vessel that does not depend on being right.",
    image: propulsionCover.url, alt: "Large gas carrier arriving at a coastal fuel terminal at sunset", readTime: expectedReadTime(propulsionSections), placeholder: false,
    cta: { title: "Planning a new vessel?", text: "The decisions made before the specification is locked can shape operating cost, range, layout and flexibility for decades. Talk to Global Ocean before the specification is locked." },
    sections: propulsionSections,
    sources: [
      { label: "DNV Maritime Forecast to 2050, 2026 edition", url: "https://www.dnv.com/maritime/publications/maritime-forecast/" },
      { label: "DNV methanol fuel in shipping", url: "https://www.dnv.com/maritime/alternative-fuels/methanol/" },
      { label: "DNV safe introduction of alternative fuels", url: "https://www.dnv.com/maritime/alternative-fuels/" },
      { label: "DNV hydrogen as ship fuel", url: "https://www.dnv.com/maritime/alternative-fuels/hydrogen/" },
      { label: "IMO Net-Zero Framework", url: "https://www.imo.org/en/MediaCentre/HotTopics/Pages/IMO-Net-zero-Framework.aspx" },
    ],
  },
  {
    slug: "next-chapter-aquaculture",
    category: "Aquaculture / Engineering / Infrastructure",
    title: "The $51M Closed Containment Test: What the Marine Donut Could Change for Aquaculture",
    deck: "A major Canadian project is bringing one of the world’s most closely watched floating closed containment systems to British Columbia. The real story is bigger than one technology. It is what happens when fish farming becomes an increasingly engineered operating environment.",
    image: aquaculture.url, alt: "Global Ocean cover showing circular floating aquaculture infrastructure in a mountain fjord", readTime: expectedReadTime(aquacultureSections), placeholder: false,
    cta: { title: "Building the Next Generation of Aquaculture Infrastructure?", text: "Global Ocean designs, integrates and supports the marine systems that modern aquaculture operations depend on.", specialistLabel: "Talk to an aquaculture specialist" },
    sections: aquacultureSections,
    sources: [
      { label: "Canada’s Ocean Supercluster | C$51 Million Marine Donut Project", url: "https://oceansupercluster.ca/project/canadas-ocean-supercluster-announces-51-million-marine-donut-aquaculture-technology-project/" },
      { label: "Bluegreen | Marine Donut Comes to Canada", url: "https://bluegreengroup.no/en/about-us/news/bluegreen-brings-marine-donut-to-canada-receives-14-5-million-cad-in-grants" },
      { label: "SalMar / Bluegreen | Second Production Cycle Findings", url: "https://bluegreengroup.no/en/about-us/news/final-report-key-findings-from-the-second-marine-donut-production-cycle" },
      { label: "Bluegreen | Marine Donut 2.0", url: "https://bluegreengroup.no/en/about-us/news/from-pilot-to-product-what-we-have-improved-in-marine-donut-2-0" },
      { label: "Government of Canada | B.C. Salmon Aquaculture Transition", url: "https://www.canada.ca/en/fisheries-oceans/news/2024/06/responsible-realistic-and-achievable-the-government-of-canada-announces-transition-from-open-net-pen-salmon-aquaculture-in-coastal-british-columbia.html" },
      { label: "Marine Policy | Opportunities and Challenges in New Salmon Production Systems", url: "https://www.sciencedirect.com/science/article/pii/S0308597X24003920" },
    ],
  },
  {
    slug: "electric-vessels-are-ready-are-the-ports",
    category: "Vessels / Power / Infrastructure",
    title: "Electric Vessels Are Ready. Are the Ports?",
    deck: "Battery electric vessels are moving beyond pilots. But 2026 projects are exposing a different constraint: grid capacity, charging infrastructure and whether the shore can actually support the vessel.",
    image: electricCover.url,
    alt: "Global Ocean cover showing an electric workboat underway in a harbour at sunset",
    readTime: expectedReadTime(electricSections),
    placeholder: false,
    sections: electricSections,
    cta: { title: "Planning the Next Generation of Your Fleet?", text: "Global Ocean brings vessel design, marine engineering, power generation and project delivery together around the requirements of the complete operation." },
    sources: [
      { label: "International Chamber of Shipping | Powering the Long Haul: Batteries at Sea", url: "https://www.ics-shipping.org/news-item/powering-the-long-haul-batteries-at-sea/" },
      { label: "IMO GreenVoyage2050 | Sea of Marmara Ferry Electrification Study", url: "https://greenvoyage2050.imo.org/advancing-ferry-electrification-in-the-sea-of-marmara-turkiye/" },
      { label: "Tidal Transit | e Ginny and Mobile Battery Technology", url: "https://www.tidal-transit.com/news/fellten-mobile-battery-technology-deployed" },
      { label: "IMO | Battery Safety Regulatory Workplan", url: "https://www.imo.org/en/mediacentre/pages/whatsnew-2419.aspx" },
      { label: "IMO GreenVoyage2050 | Hybridization", url: "https://greenvoyage2050.imo.org/technology/hybridization-plug-in-or-conventional/" },
    ],
  },
  {
    slug: "fish-health-biology-and-engineering",
    category: "Aquaculture / Fish Health / Engineering",
    title: "Fish Health Is Not Just a Biology Problem. It’s an Engineering Problem Too.",
    deck: "The fish do not experience equipment specifications. They experience oxygen, flow, pressure, handling, feeding and water quality. New research is making the connection between farm infrastructure and fish welfare increasingly difficult to ignore.",
    image: fishCover.url,
    alt: "Global Ocean cover showing healthy salmon swimming beneath sunlit water",
    readTime: expectedReadTime(fishSections),
    placeholder: false,
    sections: fishSections,
    cta: { title: "Building an Aquaculture Operation Around Fish Health?", text: "Global Ocean brings aquaculture infrastructure, oxygen, marine engineering, monitoring, power and lifecycle support together around the requirements of the complete operation.", specialistLabel: "Talk to an aquaculture specialist" },
    sources: [
      { label: "Aquaculture | Mechanical Stress in Salmon Piping and Handling Systems", url: "https://doi.org/10.1016/j.aquaculture.2026.744402" },
      { label: "Aquaculture Reports | Hypoxia in Atlantic Salmon Aquaculture", url: "https://doi.org/10.1016/j.aqrep.2026.103739" },
      { label: "Aquaculture | Chronic Hypoxia and Salmon Growth", url: "https://doi.org/10.1016/j.aquaculture.2025.743043" },
      { label: "Aquaculture | Gas Bubble Disease and Well Boat Operations", url: "https://doi.org/10.1016/j.aquaculture.2026.744195" },
      { label: "Aquaculture Reports | Camera Based Gill Health Monitoring", url: "https://doi.org/10.1016/j.aqrep.2026.103449" },
      { label: "Aquaculture | Semi Closed Cage Welfare Study", url: "https://doi.org/10.1016/j.aquaculture.2025.743601" },
    ],
  },
];

oceanStories.forEach(story => { story.readTime = expectedReadTime(story.sections); });

/** Editorial homepage slots are independent of the complete publication archive. */
export function selectHomepageStories(stories: OceanStory[] = oceanStories) {
  const featureSlugs = ["autonomous-shipping-new-regulatory-era", "fish-health-biology-and-engineering"];
  const featured = featureSlugs.flatMap(slug => {
    const story = stories.find(item => item.slug === slug && !item.placeholder);
    return story ? [story] : [];
  });
  const featuredSlugs = new Set(featured.map(story => story.slug));
  const sidebar = stories.filter(story => !story.placeholder && !featuredSlugs.has(story.slug)).slice(-3).reverse();
  return { featured, sidebar };
}

export const sectionId = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");