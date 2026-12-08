import compressor from "@/assets/advanced-air-unit.png.asset.json";
import marine from "@/assets/james-power-compressors.jpg.asset.json";
import aeration from "@/assets/bubble-curtain-underwater.png.asset.json";
import maintenance from "@/assets/engine.jpg";

export const airProducts = [
  { title: "Industrial Air Compressors", description: "High-performance compressed air systems designed for industrial, commercial and demanding operational environments.", image: compressor.url, alt: "Advanced Air compressor package in an acoustic enclosure" },
  { title: "Marine Air Compressors", description: "Reliable marine-grade air compressors engineered for commercial vessels, offshore operations and specialised maritime applications.", image: marine.url, alt: "Poseidon marine compressor system" },
  { title: "Aquaculture Aeration Systems", description: "Specialised aeration solutions incorporating compressors, underwater diffusers and air distribution systems to improve water circulation, support fish health and mitigate harmful algae and jellyfish blooms.", image: aeration.url, alt: "Underwater bubble curtain illustrating aquaculture aeration" },
  { title: "Air Treatment & Filtration Systems", description: "Integrated air dryers, filtration and purification equipment delivering clean, dry and reliable compressed air.", image: compressor.url, alt: "Integrated air equipment package illustrating air treatment capability" },
  { title: "Custom Compressed Air Solutions", description: "Tailored compressed air packages incorporating compressors, receivers, controls and distribution systems to meet specific operational requirements.", image: marine.url, alt: "Enclosed marine compressed air package" },
  { title: "Installation and ongoing maintenance", description: "Comprehensive installation, commissioning, preventative maintenance and technical support services, ensuring reliable operation, optimal performance and long-term equipment efficiency.", image: maintenance, alt: "Marine equipment maintenance and inspection" },
] as const;