import shipyard from "@/assets/about-shipyard.jpg";
import engineering from "@/assets/about-engineering.jpg";
import aquaculture from "@/assets/about-aquaculture.jpg";
import systems from "@/assets/about-systems.jpg";
import construction from "@/assets/about-construction.jpg";
import finance from "@/assets/company-finance.jpg";
import marineLogo from "@/assets/company-marine-logo.png.asset.json";
import engineeringLogo from "@/assets/company-engineering-logo.png.asset.json";
import systemsLogo from "@/assets/company-systems-logo.png.asset.json";
import financeLogo from "@/assets/company-finance-logo.png.asset.json";
import engineeringExpertise from "@/assets/engine.jpg";
import systemsExpertise from "@/assets/aquaculture-oxygen-water.png.asset.json";
import financeExpertise from "@/assets/company-finance-expertise.jpg";
import bubbleCurtainUnderwater from "@/assets/bubble-curtain-underwater.png.asset.json";
import bubbleCurtainAerial from "@/assets/bubble-curtain-farm-aerial.png.asset.json";
import advancedAirUnit from "@/assets/advanced-air-unit.png.asset.json";
import oxygenManifold from "@/assets/oxygen-manifold.png.asset.json";
import oxygenMonitoring from "@/assets/oxygen-monitoring.png.asset.json";
import oxygenStorage from "@/assets/oxygen-storage.png.asset.json";

import powerGensetRoom from "@/assets/power-genset-room.png.asset.json";
import powerControlPanel from "@/assets/power-control-panel.jpg.asset.json";
import powerGensetClose from "@/assets/power-genset-close.png.asset.json";
import workboat from "@/assets/workboat.jpg";
import feedBarge from "@/assets/shipbuilding-feed-barge.jpg";
import catamaran from "@/assets/shipbuilding-catamaran.jpg";
import yardBuild from "@/assets/shipbuilding-yard-build.jpg";


type Capability = { title: string; description: string };
export type CompanySection = {
  id: string; eyebrow: string; headline: string; emphasis: string;
  paragraphs: string[]; items: Capability[];
  images: { src: string; alt: string; caption: string }[];
  flip?: boolean;
  cta?: string;
};
export type CompanyProfile = {
  hero: string; detail: string; heroAlt: string; detailAlt: string; logo: string;
  expertiseImage: string; expertiseAlt: string;
  headline: string; emphasis: string; capabilityIntro: string; approachTitle: string;
  closing: string; capabilities: Capability[]; sections?: CompanySection[];
  /** Set when a service page should present only its dedicated write-up sections. */
  sectionsOnly?: boolean;
  shipbuildingSolutions?: {
    image: string;
    imageAlt: string;
    vessels: string[];
    strengths: Capability[];
    vesselImages?: { src: string; alt: string }[];
  };
};

/** Source-grounded page detail, separate from the approved homepage showcase. */
export const companyProfiles: Record<string, CompanyProfile> = {
  marine: {
    expertiseImage: construction, expertiseAlt: "Illustrative shipbuilding specialist welding a commercial vessel hull in Global Ocean red workwear",
    hero: shipyard, detail: construction, heroAlt: "Illustrative commercial vessel at a coastal shipyard", detailAlt: "Illustrative vessel construction in a shipbuilding hall", logo: marineLogo.url,
    headline: "Built for the ocean.", emphasis: "Backed for the operation.",
    capabilityIntro: "From the first design decision to the vessel in service, bringing shipbuilding and operational expertise around your project.",
    approachTitle: "Experience that stays with the vessel.", closing: "Your next vessel. Our collective expertise.",
    shipbuildingSolutions: {
      image: workboat,
      imageAlt: "Commercial workboat operating on the water",
      vessels: [
        "Specialised workboats", "Feed barges", "Floating warehouses",
        "Dumb barges", "Catamarans (steel & aluminium)", "Landing craft",
        "Cargo vessels", "High speed craft", "Design packages",
      ],
      strengths: [
        { title: "Custom design", description: "Purpose built vessels tailored to your operational needs." },
        { title: "Proven builds", description: "A strong track record delivering high quality, reliable vessels." },
        { title: "Experienced team", description: "Naval architects, engineers and project specialists with deep industry expertise." },
        { title: "Quality & compliance", description: "Built to recognised international standards with a focus on safety, reliability and performance." },
        { title: "Project delivery", description: "End to end management from concept design through construction, commissioning and delivery." },
        { title: "Global capability", description: "Design, build and delivery solutions for clients across Australia, New Zealand, the Middle East and globally." },
      ],
      vesselImages: [
        { src: feedBarge, alt: "Illustrative aquaculture feed barge with feed silos on calm water" },
        { src: catamaran, alt: "Illustrative aluminium catamaran workboat cruising at speed" },
        { src: yardBuild, alt: "Illustrative vessel hull under construction in a shipyard hall with Global Ocean red workwear" },
      ],
    },
    capabilities: [
      { title: "Vessel design", description: "Purpose built vessel design informed by naval architecture, marine engineering and practical shipbuilding experience." },
      { title: "Shipbuilding & delivery", description: "Turnkey construction and delivery of vessels built for demanding Global Ocean conditions." },
      { title: "Marine operations", description: "Operational services supported by senior shipbuilders, technicians and marine engineers." },
      { title: "Project accountability", description: "Services negotiated, managed and insured within Australia and New Zealand, with quality, functionality and compliance at the centre." },
    ],
  },
  engineering: {
    expertiseImage: engineeringExpertise, expertiseAlt: "Illustrative close view of marine equipment maintenance, showing a technician adjusting a valve beside a pressure gauge",
    hero: engineering, detail: systems, heroAlt: "Illustrative Global Ocean uniformed engineers reviewing plans beside a vessel hull", detailAlt: "Illustrative technician inspecting marine equipment in branded red workwear", logo: engineeringLogo.url,
    headline: "Equipment deployed.", emphasis: "Performance sustained.",
    capabilityIntro: "A practical link between suppliers and operators, from precise installation to the data that demonstrates how equipment performs.",
    approachTitle: "The commitment does not end at installation.", closing: "Keep your equipment delivering.",
    capabilities: [
      { title: "Installation & project management", description: "On site equipment and technology deployment, managed around the needs of your operation." },
      { title: "Training & maintenance", description: "Training, ongoing support and proactive maintenance to keep equipment performing." },
      { title: "Troubleshooting & repairs", description: "Practical fault finding and rapid repairs across Australia and New Zealand." },
      { title: "Performance intelligence", description: "Data collection, trend analysis, reporting and maintenance records that support informed decisions." },
    ],
    sections: [
      {
        id: "engineering-services",
        eyebrow: "Service, maintenance & general engineering",
        headline: "Reliable systems.",
        emphasis: "Expert support.",
        cta: "Talk to a specialist",
        flip: true,
        paragraphs: [
          "Global Ocean provides specialist engineering, maintenance and technical support across marine, aquaculture and industrial operations, with a local team available around the clock for rapid response.",
          "From planned maintenance and expert diagnostics to custom fabrication and asset lifecycle management, the focus is safe, dependable performance, maximum uptime and long term value. Workshop, parts and service capability are based in Kettering, Tasmania.",
        ],
        items: [
          { title: "Marine engineering & vessel maintenance", description: "Mechanical, electrical and engineering services for vessels, including servicing, repairs, upgrades and preventative maintenance." },
          { title: "Aquaculture systems maintenance", description: "Servicing and repair of aquaculture infrastructure, including aeration, oxygen generation, feeding systems and associated equipment." },
          { title: "On water service & technical support", description: "Responsive engineering support, inspections, diagnostics, troubleshooting and repairs for vessels and floating infrastructure." },
          { title: "Mechanical engineering & fabrication", description: "Custom engineering, fabrication, welding and equipment modification for marine, industrial and aquaculture applications." },
          { title: "Equipment installation & commissioning", description: "Professional installation, integration, testing and commissioning of marine equipment, compressors, generators and specialised aquaculture systems." },
          { title: "Preventative maintenance & asset management", description: "Tailored maintenance programmes, inspections, condition monitoring and asset lifecycle management to maximise reliability and reduce downtime." },
        ],
        images: [
          { src: construction, alt: "Illustrative marine fabrication specialist welding a vessel structure in Global Ocean red workwear", caption: "Mechanical engineering, fabrication and vessel support" },
          { src: advancedAirUnit.url, alt: "Advanced Air compressor package installed inside a weatherproof acoustic enclosure", caption: "Equipment installation, integration and commissioning" },
          { src: powerControlPanel.url, alt: "Marine generating set control panel with instrumentation and emergency stop", caption: "Technical support across specialised marine equipment" },
        ],
      },
    ],
  },
  air: {
    expertiseImage: advancedAirUnit.url, expertiseAlt: "Advanced Air compressor skid inside a weatherproof acoustic enclosure",
    hero: bubbleCurtainAerial.url, detail: advancedAirUnit.url, heroAlt: "Aerial view of a floating aquaculture lease with net pens ringed by perimeter aeration", detailAlt: "Advanced Air compressor package before dispatch", logo: systemsLogo.url,
    headline: "Air under pressure.", emphasis: "Held exactly where it works.",
    capabilityIntro: "In house compressor packages, diffuser lines and complete air systems engineered around the demands of your marine operation.",
    approachTitle: "Generation, distribution and control designed together.", closing: "Put reliable air behind your operation.",
    capabilities: [
      { title: "Compressor packages", description: "In house Advanced Air compressor skids, specified and built around your pressure, volume and duty cycle." },
      { title: "Acoustic enclosures", description: "Weatherproof, sound attenuated housings built for deck, barge and shoreline installation, with safe access for service." },
      { title: "Diffuser & curtain lines", description: "Subsea diffuser hose, manifolds and curtain lines engineered to deliver air evenly along the full length of the run." },
      { title: "Control & support", description: "Automated control and monitoring, with ongoing service across Australia and New Zealand." },
    ],
    sectionsOnly: true,
    sections: [
      {
        id: "air-systems",
        eyebrow: "Air systems",
        headline: "Air under pressure.",
        emphasis: "Held exactly where it works.",
        cta: "Talk to a specialist",
        flip: true,
        paragraphs: [
          "Compressed air is the quiet workhorse of a marine site. It drives the bubble curtain, feeds the diffuser line, holds the water column moving and keeps treatment systems doing their job. It is only ever noticed when it stops.",
          "Advanced Air builds the packages in house. Compressor skids engineered for marine service, housed in weatherproof acoustic enclosures, configured around the pressure, volume and duty cycle your operation actually needs.",
          "From a single skid on a barge to a site wide network feeding several curtain lines, the whole path is designed together: generation, distribution, diffuser and control. The air arrives where it does the most work, at the rate it is needed, with the redundancy to hold when conditions turn.",
          "Designed and tested for continuous operation in harsh marine environments, the packages use premium non-corrosive materials, including 316 stainless steel. Advanced compressor technology, acoustic engineering and service friendly access support fuel efficiency, quiet operation and straightforward maintenance.",
        ],
        items: [
          { title: "Compressor packages", description: "High performance rotary screw compressor skids, specified and built in house around your pressure, volume and duty cycle." },
          { title: "Acoustic enclosures", description: "Weatherproof, sound attenuated housings built for deck, barge and shoreline installation, optimised for quiet operation and safe service access." },
          { title: "Air dryers", description: "Reliable air treatment that removes moisture, protects downstream equipment and improves overall system performance." },
          { title: "Diffuser & curtain lines", description: "Subsea diffuser hose, manifolds and curtain lines engineered to deliver air evenly along the full length of the run." },
          { title: "Complete air systems", description: "Compressed air systems brought together through design, supply, installation, integration and commissioning." },
          { title: "Key applications", description: "Purpose built systems for aquaculture operations, marine vessels, offshore support and land based facilities." },
          { title: "Efficiency & serviceability", description: "Advanced compressor technology for improved fuel economy and lower operating costs, with easy access to all critical components." },
          { title: "Control & support", description: "Automated control and monitoring, premium components from trusted suppliers and ongoing support through the Global Ocean service network." },
        ],
        images: [
          { src: advancedAirUnit.url, alt: "A blue Advanced Air compressor skid inside a weatherproof acoustic enclosure, built in house", caption: "An Advanced Air compressor package before dispatch" },
          { src: bubbleCurtainUnderwater.url, alt: "A subsea bubble curtain rising from a diffuser hose clamped to a frame above the seabed", caption: "A curtain line in operation: air delivered along the full run" },
          { src: bubbleCurtainAerial.url, alt: "Aerial view of a floating aquaculture lease with net pens ringed by perimeter aeration", caption: "Site wide air systems protecting a working lease" },
        ],
      },
    ],
  },
  power: {
    expertiseImage: powerGensetRoom.url, expertiseAlt: "Two Advanced Power generating sets installed in a vessel engine room",
    hero: powerGensetRoom.url, detail: powerControlPanel.url, heroAlt: "Two blue Advanced Power generating sets installed facing each other in a vessel engine room", detailAlt: "Advanced Power genset control panel with instrumentation", logo: systemsLogo.url,
    headline: "Power that holds.", emphasis: "From first start to last watch.",
    capabilityIntro: "Marine generating sets, control, installation and ongoing support configured around the electrical demands of your vessel or site.",
    approachTitle: "Configured around your operation, not a catalogue.", closing: "Build dependable power into your next operation.",
    capabilities: [
      { title: "Marine generating sets", description: "Generating sets specified and built around the electrical and operational demands of your vessel or site." },
      { title: "Control & instrumentation", description: "Control panels, metering, alarms and shutdown protection that put the state of your power system in front of the crew." },
      { title: "Installation & commissioning", description: "Supply, installation and commissioning managed on site, delivered ready for service." },
      { title: "Service & support", description: "Ongoing maintenance, troubleshooting and parts support across Australia and New Zealand." },
    ],
    sectionsOnly: true,
    sections: [
      {
        id: "power-systems",
        eyebrow: "Power Generation",
        headline: "Power that holds.",
        emphasis: "From first start to last watch.",
        cta: "Talk to a specialist",
        paragraphs: [
          "On the water, power is not a convenience. It is the system every other system depends on: pumps, feeding, monitoring, lighting, comms, life support. When generation holds, the operation holds.",
          "Advanced Power generating sets are engineered for marine service, then configured around the requirements of your operation. Output, redundancy, footprint, control and the way your crew actually work: the design starts with your vessel or site, not a catalogue.",
          "From single sets to matched installations, every package is delivered with the control and instrumentation to run it with confidence, and backed by the same people who installed it.",
          "Robust, fuel efficient and durable, each solution is designed and tested for continuous operation in harsh marine environments. Premium non-corrosive materials, including 316 stainless steel, protect the equipment while acoustic engineering supports quiet operation on board.",
        ],
        items: [
          { title: "Marine generating sets", description: "Rugged, fuel efficient generators specified and built for continuous marine operation, demanding duty cycles and the electrical needs of your vessel or site." },
          { title: "Power systems & switchboards", description: "Complete power solutions bringing together generator sets, switchboards, controls and power management systems." },
          { title: "Integrated packages", description: "Containerised and modular power systems for fast, reliable deployment across marine and remote locations." },
          { title: "Control & instrumentation", description: "Control panels, metering, alarms and shutdown protection that put the state of your power system in front of the crew." },
          { title: "Marine grade construction", description: "Premium non-corrosive materials, including 316 stainless steel, with robust construction for reliability in harsh marine environments." },
          { title: "Efficiency & low noise", description: "Advanced engine technology for improved fuel economy, combined with optimised acoustic design for quiet operation on board." },
          { title: "Key applications", description: "Power solutions for aquaculture operations, marine vessels, floating facilities and remote or off grid sites." },
          { title: "Installation & commissioning", description: "Supply, installation and commissioning managed on site, delivered ready for service." },
          { title: "Service & support", description: "Service friendly access to critical components, quality parts from trusted suppliers and ongoing maintenance through the Global Ocean support network." },
        ],
        images: [
          { src: powerGensetRoom.url, alt: "Two blue Advanced Power generating sets installed facing each other in a vessel engine room", caption: "Advanced Power generating sets installed in an engine room" },
          { src: powerControlPanel.url, alt: "An Advanced Power genset control panel with analogue meters, a digital controller and emergency stop beside a marine diesel engine", caption: "Control and instrumentation at the genset panel" },
          { src: powerGensetClose.url, alt: "A close view of an Advanced Power generating set with a second matched set in the background", caption: "Matched sets configured for shared service" },
        ],
      },
    ],
  },
  oxygen: {
    expertiseImage: systemsExpertise.url, expertiseAlt: "Illustrative aquaculture oxygenation and water quality systems",
    hero: aquaculture, detail: systems, heroAlt: "Illustrative marine aquaculture pens and a support vessel", detailAlt: "Illustrative marine systems technician inspecting process equipment", logo: systemsLogo.url,
    headline: "Oxygen where it counts.", emphasis: "Delivered when it matters.",
    capabilityIntro: "Complete oxygen supply, storage, diffusion, monitoring and backup systems engineered for fish health and reliable farm performance.",
    approachTitle: "Engineered for working water and its worst day.", closing: "Build a stronger oxygen system around your operation.",
    capabilities: [
      { title: "Supply & storage", description: "Bulk and on demand oxygen supply, engineered for continuous delivery across your site infrastructure." },
      { title: "Diffusion & aeration", description: "Engineered diffusion that moves oxygen where it does the most work, efficiently and quietly." },
      { title: "Redundancy & backup", description: "Backup supply and automatic changeover engineered in, so a single fault never becomes a stock event." },
      { title: "Monitoring & control", description: "Continuous dissolved oxygen monitoring with automated control, alarms and escalation." },
    ],
    sectionsOnly: true,
    sections: [
      {
        id: "oxygen-systems",
        eyebrow: "Oxygen systems",
        headline: "Oxygen where it counts.",
        emphasis: "Delivered when it matters.",
        cta: "Talk to a specialist",
        paragraphs: [
          "Dissolved oxygen is the defining variable of any farm. When it holds, everything behind it follows: appetite, growth, feed conversion, fish health. When it slips, every hour counts.",
          "We engineer oxygen systems around that reality. From supply and storage to diffusion and monitoring, every system is designed for working water: variable loads, changing seasons, and the demand for redundancy that performs on its worst day, not its best.",
          "Through collaborations with leading oxygen and subsea infrastructure providers, we deliver complete oxygen solutions with guarantees on performance, reliability and long term value.",
        ],
        items: [
          { title: "Supply & storage", description: "Bulk and on demand oxygen supply, engineered for continuous delivery across your site infrastructure." },
          { title: "Diffusion & aeration", description: "Engineered diffusion that moves oxygen where it does the most work, efficiently and quietly." },
          { title: "Redundancy & backup", description: "Backup supply and automatic changeover engineered in, so a single fault never becomes a stock event." },
          { title: "Monitoring & control", description: "Continuous dissolved oxygen monitoring with automated control, alarms and escalation." },
        ],
        images: [
          { src: oxygenStorage.url, alt: "A worker in red Global Ocean workwear checking regulator valves on a stainless liquid oxygen storage tank aboard a working barge", caption: "Bulk oxygen storage and vapouriser on deck, ready for the site" },
          { src: oxygenManifold.url, alt: "A technician in red Global Ocean workwear checking a gauge on a stainless oxygen injection manifold aboard a working barge", caption: "Supply and dosing engineered around the site" },
          { src: oxygenMonitoring.url, alt: "A technician in red Global Ocean workwear reading a handheld dissolved oxygen meter at the edge of a net pen", caption: "Continuous measurement that drives every dosing decision" },
        ],
      },
    ],
  },
  finance: {
    expertiseImage: financeExpertise, expertiseAlt: "Illustrative maritime investment planning with financial charts and a calculator overlooking a commercial harbour",
    hero: finance, detail: shipyard, heroAlt: "Illustrative commercial maritime harbour with working vessels and port infrastructure", detailAlt: "Illustrative commercial vessel and shipyard infrastructure", logo: financeLogo.url,
    headline: "Capital for ambition.", emphasis: "Flexibility for growth.",
    capabilityIntro: "Specialised financial solutions connecting business ambition with the equipment, technology and infrastructure needed to move forward.",
    approachTitle: "Financial thinking built around the business.", closing: "Turn your next ambition into a conversation.",
    capabilities: [
      { title: "Capital expenditure", description: "Tailored financing options to help address the capital requirements of business investment." },
      { title: "Cash flow flexibility", description: "Financial solutions designed to ease cash flow pressures around growth and investment." },
      { title: "Equipment & technology", description: "Supporting investment in new technology, resources and operational infrastructure." },
      { title: "Business growth", description: "Supporting businesses scaling their operations, including aquaculture, advanced manufacturing and other industries." },
    ],
  },
};