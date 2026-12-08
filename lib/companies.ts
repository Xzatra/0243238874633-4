import workboat from "@/assets/workboat.jpg";
import engine from "@/assets/engine.jpg";
import aquaculture from "@/assets/aquaculture.jpg";
import hero from "@/assets/hero.jpg";
import bubbleCurtainAerial from "@/assets/bubble-curtain-farm-aerial.png.asset.json";
import powerGensetRoom from "@/assets/power-genset-room.png.asset.json";
import oxygenWater from "@/assets/aquaculture-oxygen-water.png.asset.json";

export type ServiceColour = "navy" | "pacific" | "cyan" | "red" | "ocean";

export type Company = {
  slug: string;
  colour: ServiceColour;
  name: string;
  short: string;
  sector: string;
  lede: string;
  summary: string;
  body: string[];
  image: string;
};

/** Global Ocean's service lines, presented as services of one business rather than separate companies. */
export const companies: Company[] = [
  {
    slug: "marine",
    colour: "navy",
    name: "Shipbuilding",
    short: "Shipbuilding and marine services",
    sector: "Ship Building & Marine Services",
    lede: "Purpose built vessels and marine services, designed, delivered and supported for the harsh demands of Global Ocean operations and their crews.",
    summary: "Turnkey vessels built for Global Ocean operations, guaranteed from design to operation.",
    body: [
      "Global Ocean's shipbuilding and marine services bring together a team of former shipyard owners, naval architects, marine engineers, technicians and senior shipbuilders. With their collective expertise, the team works seamlessly to deliver fully guaranteed turnkey projects and operational services.",
      "Backed by real time knowledge and extensive experience, we specialise in designing, building, delivering and operating vessels built to endure the challenges of harsh Global Ocean operations.",
      "We take pride in offering clients guarantees on quality, functionality and future proofed operational compliance. Every aspect of our services is negotiated, managed and insured within Australia and New Zealand, ensuring unmatched reliability and excellence.",
    ],
    image: workboat,
  },
  {
    slug: "air",
    colour: "pacific",
    name: "Air Systems",
    short: "Compressed air and bubble curtain systems",
    sector: "Compressed Air & Bubble Curtain Systems",
    lede: "In house compressor packages, diffuser lines and complete air systems engineered around the pressure, volume and duty cycle of your marine operation.",
    summary: "Advanced Air compressor packages and site wide bubble curtain systems for demanding marine operations.",
    body: [
      "Compressed air is the quiet workhorse of a marine site. It drives the bubble curtain, feeds the diffuser line, holds the water column moving and keeps treatment systems doing their job. It is only ever noticed when it stops.",
      "Advanced Air builds the packages in house. Compressor skids engineered for marine service, housed in weatherproof acoustic enclosures, configured around the pressure, volume and duty cycle your operation actually needs.",
      "From a single skid on a barge to a site wide network feeding several curtain lines, the whole path is designed together: generation, distribution, diffuser and control. The air arrives where it does the most work, at the rate it is needed, with the redundancy to hold when conditions turn.",
    ],
    image: bubbleCurtainAerial.url,
  },
  {
    slug: "power",
    colour: "pacific",
    name: "Power Generation",
    short: "Marine power generation and support",
    sector: "Marine Power Generation",
    lede: "Marine generating sets, control, installation and ongoing support configured around the electrical demands of your vessel or site.",
    summary: "Advanced Power generating sets and control systems built around the requirements of your operation.",
    body: [
      "On the water, power is not a convenience. It is the system every other system depends on: pumps, feeding, monitoring, lighting, comms, life support. When generation holds, the operation holds.",
      "Advanced Power generating sets are engineered for marine service, then configured around the requirements of your operation. Output, redundancy, footprint, control and the way your crew actually work: the design starts with your vessel or site, not a catalogue.",
      "From single sets to matched installations, every package is delivered with the control and instrumentation to run it with confidence, and backed by the same people who installed it.",
    ],
    image: powerGensetRoom.url,
  },
  {
    slug: "oxygen",
    colour: "cyan",
    name: "Oxygen Systems",
    short: "Oxygenation, monitoring and control",
    sector: "Oxygenation & Monitoring Systems",
    lede: "Complete oxygen supply, storage, diffusion, monitoring and backup systems engineered for fish health and reliable farm performance.",
    summary: "Complete oxygen solutions designed for working water, changing demand and continuous operational reliability.",
    body: [
      "Dissolved oxygen is the defining variable of any farm. When it holds, everything behind it follows: appetite, growth, feed conversion, fish health. When it slips, every hour counts.",
      "We engineer oxygen systems around that reality. From supply and storage to diffusion and monitoring, every system is designed for working water: variable loads, changing seasons, and the demand for redundancy that performs on its worst day, not its best.",
      "Through collaborations with leading oxygen and subsea infrastructure providers, we deliver complete oxygen solutions with guarantees on performance, reliability and long term value.",
    ],
    image: oxygenWater.url,
  },
  {
    slug: "engineering",
    colour: "red",
    name: "Service and Maintenance",
    short: "Service, maintenance and technical support",
    sector: "Maintenance, Repair & Technical Support",
    lede: "Your trusted partner for precise equipment deployment, expert project management and ongoing support across Australia and New Zealand.",
    summary: "On site installation, maintenance and performance data that keeps equipment delivering.",
    body: [
      "At its core, our service and maintenance team is a trusted partner in deploying equipment and technology for industry clients, delivering precise on site installations and continuous support. Our team, with deep experience in project management, engineering and technology, ensures every project is completed right and keeps equipment performing at its best.",
      "Operating across Australia and New Zealand, our comprehensive services allow customers to focus on their core business while we manage their equipment. From troubleshooting and rapid repairs to data collection and trend analysis, our engineers ensure products perform as promised.",
      "Serving as the essential link between suppliers and customers, we ensure commitments are met. We provide data driven insights that prove equipment performance, protect customer investments and pave the way for long term success.",
    ],
    image: engine,
  },
  {
    slug: "finance",
    colour: "ocean",
    name: "Finance",
    short: "Specialised financial services",
    sector: "Specialised Financial Services",
    lede: "Flexible, strategic financing that eases cash flow pressure, addresses capital expenditure and funds your next phase of sustainable growth.",
    summary: "Tailored financing that eases cash flow and capital expenditure pressure.",
    body: [
      "Established in 2024, our finance service was created to help clients turn their aspirations into reality through innovative financial solutions that ease cash flow pressures and address capital expenditure challenges.",
      "This specialised service has achieved steady, strategic growth, supporting a diverse range of industries from aquaculture to advanced manufacturing and beyond.",
      "Whether it is scaling operations, investing in new technology or navigating complex financial landscapes, our tailored financing gives clients access to the resources and infrastructure they need for sustainable, long term growth.",
    ],
    image: hero,
  },
];

export const getCompany = (slug: string) => companies.find((c) => c.slug === slug);
