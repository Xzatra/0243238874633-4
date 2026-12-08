import generation from "@/assets/james-oxygenation.jpg.asset.json";
import monitoring from "@/assets/fish-integrated-monitoring.png.asset.json";
import diffusion from "@/assets/aquaculture-oxygen-water.png.asset.json";
import platform from "@/assets/shipbuilding-feed-barge.jpg";
import maintenance from "@/assets/oxygen-manifold.png.asset.json";

export const oxygenProducts = [
  { title: "Oxygen generation system", description: "High-efficiency PSA oxygen generation system designed to supply oxygen to fish farms.", image: generation.url, alt: "Oxypressor oxygenation system in the workshop" },
  { title: "Remote monitoring and control software", description: "Remote monitoring and control software for oxygen levels, airflow, pressure, fuel consumption and equipment performance.", image: monitoring.url, alt: "Integrated aquaculture monitoring display" },
  { title: "Underwater oxygen diffusion", description: "Low-energy underwater oxygen diffusion technology that improves oxygen distribution within fish pens.", image: diffusion.url, alt: "Illustrative aquaculture oxygen diffusion and water quality system" },
  { title: "Floating platforms housing oxygen generation", description: "Custom-built floating platforms housing oxygen generation and monitoring equipment. Available in enclosed and open configurations.", image: platform, alt: "Illustrative floating barge platform with enclosed equipment spaces" },
  { title: "Installation and ongoing maintenance", description: "Comprehensive installation, commissioning, preventative maintenance and technical support services, ensuring reliable operation, optimal performance and long-term equipment efficiency.", image: maintenance.url, alt: "Technician in red Global Ocean workwear checking an oxygen manifold" },
] as const;