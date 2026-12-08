import marine from "@/assets/power-genset-room.png.asset.json";
import generator from "@/assets/power-genset-close.png.asset.json";
import container from "@/assets/james-power-compressors.jpg.asset.json";
import controls from "@/assets/power-control-panel.jpg.asset.json";
import battery from "@/assets/electric-battery-room.png.asset.json";
import maintenance from "@/assets/engine.jpg";

export const powerProducts = [
  { title: "Marine Generators", description: "Reliable marine diesel generators designed to deliver dependable power for commercial vessels, workboats and offshore applications.", image: marine.url, alt: "Marine generating sets installed in a vessel engine room" },
  { title: "Industrial Generators", description: "Heavy-duty diesel power generation systems engineered for industrial, commercial and remote operations.", image: generator.url, alt: "Diesel generating set illustrating industrial power generation" },
  { title: "Containerised Power Systems", description: "Fully integrated, containerised generator solutions providing flexible, secure and transportable power generation.", image: container.url, alt: "Enclosed power equipment package illustrating transportable systems" },
  { title: "Custom Power Generation Systems", description: "Tailored power solutions designed to meet specific operational requirements, including integrated controls, synchronisation and power distribution.", image: controls.url, alt: "Power generation control panel and instrumentation" },
  { title: "Hybrid Power Systems", description: "Advanced power solutions integrating diesel generators, battery storage and intelligent energy management to improve efficiency and reduce fuel consumption.", image: battery.url, alt: "Marine battery storage installation" },
  { title: "Installation and ongoing maintenance", description: "Comprehensive installation, commissioning, preventative maintenance and technical support services, ensuring reliable operation, optimal performance and long-term equipment efficiency.", image: maintenance, alt: "Marine equipment inspection and maintenance" },
] as const;