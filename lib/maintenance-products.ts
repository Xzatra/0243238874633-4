import marine from "@/assets/engine.jpg";
import aquaculture from "@/assets/about-systems.jpg";
import workboat from "@/assets/workboat.jpg";
import fabrication from "@/assets/about-construction.jpg";
import installation from "@/assets/about-engineering.jpg";
import monitoring from "@/assets/oxygen-monitoring.png.asset.json";

export const maintenanceProducts = [
  { title: "Marine Engineering & Vessel Maintenance", description: "Comprehensive mechanical, electrical and engineering services for commercial vessels, workboats and marine equipment, including preventative maintenance, repairs, upgrades and technical support.", image: marine, alt: "Marine equipment maintenance with a technician adjusting a valve" },
  { title: "Aquaculture Systems Maintenance", description: "Specialised servicing, maintenance and repair of aquaculture infrastructure, including aeration, oxygen generation, feeding systems and associated mechanical and electrical equipment.", image: aquaculture, alt: "Technician inspecting marine process equipment in branded red workwear" },
  { title: "On-Water Service & Technical Support", description: "Responsive on-water engineering and technical support services, providing inspections, diagnostics, troubleshooting and repairs to vessels, floating infrastructure and aquaculture facilities.", image: workboat, alt: "Commercial workboat illustrating on-water service capability" },
  { title: "Mechanical Engineering & Fabrication", description: "Custom mechanical engineering, fabrication, welding and equipment modification services, delivering practical solutions for marine, industrial and aquaculture applications.", image: fabrication, alt: "Vessel hull fabrication with a specialist in Global Ocean red workwear" },
  { title: "Equipment Installation & Commissioning", description: "Professional installation, integration, testing and commissioning of marine equipment, compressors, generators and specialised aquaculture systems, ensuring safe and reliable operation.", image: installation, alt: "Global Ocean engineers reviewing vessel equipment plans" },
  { title: "Preventative Maintenance & Asset Management", description: "Tailored maintenance programmes, equipment inspections, condition monitoring and asset lifecycle management services designed to maximise reliability, minimise downtime and extend equipment service life.", image: monitoring.url, alt: "Equipment monitoring controls illustrating condition monitoring capability" },
] as const;