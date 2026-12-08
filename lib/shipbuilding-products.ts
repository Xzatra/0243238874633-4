import workboat from "@/assets/workboat.jpg";
import feedBarge from "@/assets/shipbuilding-feed-barge.jpg";
import catamaran from "@/assets/shipbuilding-catamaran.jpg";
import yardBuild from "@/assets/shipbuilding-yard-build.jpg";
import shipyard from "@/assets/about-shipyard.jpg";
import design from "@/assets/design.jpg";
import carrier from "@/assets/propulsion-carrier-sunset.png.asset.json";

/** Product descriptions supplied by the client; photographs illustrate the capability, not a specific delivered product. */
export const shipbuildingProducts = [
  { title: "Specialised Workboats (Steel & Aluminium)", description: "Purpose-built commercial workboats engineered for demanding marine operations, including aquaculture, offshore support, maintenance and specialised industrial applications.", image: workboat, alt: "Commercial workboat on the water" },
  { title: "Feed Barges", description: "Custom-designed aquaculture feed barges incorporating integrated feeding systems, storage facilities, power generation and operational infrastructure to support efficient fish farming operations.", image: feedBarge, alt: "Illustrative feed barge with integrated feed storage" },
  { title: "Floating Warehouses", description: "Specialised floating storage and logistics platforms designed to provide secure, accessible and efficient warehousing solutions for marine, offshore and remote operations.", image: feedBarge, alt: "Floating barge illustrating marine storage infrastructure" },
  { title: "Dumb Barges", description: "Robust, non-propelled barges designed for cargo transport, equipment storage, heavy lifting support and specialised marine operations.", image: feedBarge, alt: "Barge illustrating a floating marine platform" },
  { title: "Catamarans (Steel & Aluminium)", description: "High-performance steel and aluminium catamarans engineered for stability, efficiency and operational versatility across commercial, passenger and offshore applications.", image: catamaran, alt: "Illustrative aluminium catamaran travelling on open water" },
  { title: "Landing Craft", description: "Versatile landing craft designed for efficient transportation and deployment of vehicles, equipment, personnel and cargo to remote or undeveloped coastal locations.", image: shipyard, alt: "Coastal shipyard illustrating commercial vessel capability" },
  { title: "Cargo Vessels", description: "Purpose-built commercial cargo vessels designed for efficient, reliable transportation of freight, equipment and bulk materials across coastal and offshore environments.", image: carrier.url, alt: "Commercial cargo carrier at sea" },
  { title: "High Speed Craft", description: "Advanced high-speed vessels engineered for performance, manoeuvrability and efficiency, supporting passenger transport, crew transfers and specialised marine operations.", image: catamaran, alt: "Fast catamaran illustrating high speed vessel capability" },
  { title: "Design Packages", description: "Comprehensive naval architecture and marine engineering services, delivering concept designs, detailed construction drawings, technical specifications and production-ready vessel design packages.", image: design, alt: "Marine design drawings and vessel planning" },
  { title: "Project Management", description: "End-to-end shipbuilding project management, overseeing design, procurement, construction, quality assurance, commissioning and delivery to ensure successful project outcomes.", image: yardBuild, alt: "Vessel under construction in a shipbuilding hall" },
] as const;