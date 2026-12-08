import aquaculture from "@/assets/james-aquaculture.jpeg.asset.json";
import oxygenation from "@/assets/james-oxygenation.jpg.asset.json";
import power from "@/assets/james-power-compressors.jpg.asset.json";
import service from "@/assets/james-service-maintenance.jpg.asset.json";
import poseidon from "@/assets/james-poseidon.svg.asset.json";

/** Original Systems homepage content and original media, separate from the approved service page. */
export const jamesOxygen = {
  hero: aquaculture.url,
  eyebrow: "Innovative solutions for sustainable aquaculture",
  headline: "Transforming the Future of Aquaculture Technology",
  introduction: "Discover cutting-edge technology designed for the aquaculture and maritime industries. Our innovative solutions provide efficient, sustainable systems that enhance productivity and maximise production. Our goal is to provide turnkey solutions to assist in solving our clients problems whilst minimising interruptions to key operations.",
  overview: "Global Ocean delivers advanced solutions that keep fish healthier, farms more efficient, and operations future-ready. From oxygenation and aeration to custom equipment, power generation, and ongoing service & operational support, our team brings decades of expertise to every project. Backed by trusted partnerships and a commitment to sustainability, we help aquaculture operators thrive in changing conditions with technology that’s reliable, efficient, and built for the long term.",
  solutions: [
    { id: "oxygenation", title: "Oxygenation Solutions", image: oxygenation.url, alt: "Original Oxypressor oxygenation system in the workshop", description: "We design advanced oxygenation systems that enhance aquatic environments, promoting healthier and more sustainable ecosystems.", detailUrl: "https://globaloceansystems.com/our-expertise/oxygenation/" },
    { id: "power", title: "Power Generation & Compressors", image: power.url, alt: "Poseidon Air A21E marine compressor system", description: "Specialising in systems that are designed for a challenging marine environment our products are class leading in both fuel efficiency, noise mitigation & longevity. Our systems are designed to withstand extreme conditions and can be custom designed to meet your needs.", detailUrl: "https://globaloceansystems.com/advanced-systems/" },
    { id: "service", title: "Service & Maintenance Solutions", image: service.url, alt: "Global Ocean service and maintenance equipment", description: "From basic servicing to full operations support, we tailor our solutions to meet the unique challenges of the aquaculture and maritime industries.", detailUrl: "https://globaloceansystems.com/our-expertise/service-maintenance/" },
  ],
  partnerLogo: poseidon.url,
  partners: "No great operation succeeds in isolation. At Global Ocean, we understand the power of partnership. That’s why we’ve built a trusted global network of suppliers, collaborators, and industry experts who share our vision for innovation, reliability, and sustainability. By aligning ourselves with the best in the business, we’re able to deliver end-to-end solutions that combine cutting-edge technology with world-class support — ensuring our clients always receive the highest standard of service and performance.",
};