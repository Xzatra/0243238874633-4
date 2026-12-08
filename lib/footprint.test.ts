import { describe, expect, it } from "vitest";
import { footprintCountries, footprintLocations } from "./footprint";

describe("footprint country roster", () => {
  it("lists countries only, in roster order", () => {
    expect(footprintCountries.map((region) => region.country)).toEqual([
      "Australia",
      "New Zealand",
      "Vietnam",
      "United Arab Emirates",
      "Canada",
    ]);
  });

  it("keeps individual place names out of the country roster", () => {
    const roster = JSON.stringify(footprintCountries);
    for (const location of footprintLocations) {
      expect(roster).not.toContain(location.name);
    }
  });

  it("focuses New Zealand wide enough to hold both islands", () => {
    const newZealand = footprintCountries.find((region) => region.country === "New Zealand");
    expect(newZealand?.focusId).toBe("south-island");
    expect(newZealand?.focusZoom).toBe(6);
    expect(newZealand?.placeCount).toBe(3);
  });
});
