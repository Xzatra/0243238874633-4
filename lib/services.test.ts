import { describe, expect, it } from "vitest";

import { companies, getCompany } from "@/lib/companies";
import { companyProfiles } from "@/lib/company-profiles";
import { siteNavLinks } from "@/components/SiteHeader";
import { serviceColourStyles } from "@/lib/service-colours";
import { formatProjectType, projectTypes } from "@/lib/brief-schema";

const serviceOrder = ["Shipbuilding", "Air Systems", "Power Generation", "Oxygen Systems", "Service and Maintenance", "Finance"];

describe("Global Ocean services", () => {
  it("lists the six services in the requested order", () => {
    expect(companies.map((service) => service.name)).toEqual(serviceOrder);
  });

  it("uses the supplied colour for every service, including Ocean Blue for Finance", () => {
    expect(Object.fromEntries(companies.map((service) => [service.slug, service.colour]))).toEqual({
      marine: "navy",
      air: "pacific",
      power: "pacific",
      oxygen: "cyan",
      engineering: "red",
      finance: "ocean",
    });
  });

  it("applies the exact supplied service colour tokens, including corrected Shipbuilding #132D48", () => {
    expect(serviceColourStyles.cyan["--service"]).toBe("var(--brand-sky)"); // Global Systems #5CCCFC
    expect(serviceColourStyles.ocean["--service"]).toBe("var(--accent)"); // Aquaculture #1F9DF7
    expect(serviceColourStyles.pacific["--service"]).toBe("var(--brand-deep)"); // Power and Air #043DC6
    expect(serviceColourStyles.navy["--service"]).toBe("var(--service-shipbuilding)"); // Shipbuilding #132D48
    expect(serviceColourStyles.red["--service"]).toBe("var(--brand-red)"); // Service & Maintenance #BD1918
    expect(serviceColourStyles.red["--service-on-dark"]).toBe("var(--brand-red)"); // Exact red on navy, not the former lighter tint
  });

  it("uses Service and Maintenance as the single project enquiry option and formats older values", () => {
    expect(projectTypes).toContain("Service and Maintenance");
    expect(projectTypes).not.toContain("Engineering");
    expect(projectTypes).not.toContain("Service / maintenance");
    expect(formatProjectType("Engineering")).toBe("Service and Maintenance");
    expect(formatProjectType("Service / maintenance")).toBe("Service and Maintenance");
  });

  it("names the shared menu Services and lists each system separately", () => {
    const menu = siteNavLinks.find((item) => item.label === "Services");
    expect(menu).toBeDefined();
    expect(menu && "children" in menu ? menu.children.map((item) => item.label) : []).toEqual(["All services", ...serviceOrder]);
    expect(menu && "children" in menu ? menu.children[0]?.href : "").toBe("/services");
  });

  it.each([
    ["air", "air-systems"],
    ["power", "power-systems"],
    ["oxygen", "oxygen-systems"],
  ])("gives %s its own complete editorial section", (slug, sectionId) => {
    const service = getCompany(slug);
    const profile = companyProfiles[slug];
    const section = profile?.sections?.[0];
    if (!service || !profile || !section) throw new Error(`Missing service content for ${slug}`);
    expect(profile.sectionsOnly).toBe(true);
    expect(profile.sections).toHaveLength(1);
    expect(section.id).toBe(sectionId);
    expect(section.paragraphs.length).toBeGreaterThanOrEqual(3);
    expect(section.items.length).toBeGreaterThanOrEqual(4);
    expect(section.images.length).toBeGreaterThanOrEqual(3);
    expect(section.cta).toBe("Talk to a specialist");
  });

  it("does not expose the former combined Systems page as a current service", () => {
    expect(getCompany("systems")).toBeUndefined();
    expect(siteNavLinks.flatMap((item) => "children" in item ? item.children : [item]).some((item) => item.href === "/companies/systems")).toBe(false);
  });
});
