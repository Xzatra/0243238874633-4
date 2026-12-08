import { describe, expect, it } from "vitest";
import { countries, countryFromLocale, filterCountries } from "./location-suggestions";

describe("Country picker", () => {
  it("uses one consistent Falkland Islands value for selection and locale detection", () => {
    expect(countries.filter(country => country.startsWith("Falkland"))).toEqual(["Falkland Islands"]);
    expect(countryFromLocale("en-FK")).toBe("Falkland Islands");
  });
  it("pins labels that differ between server and browser locale data", () => {
    // Chrome renders HK as "Hong Kong SAR China" while server ICU said "Hong Kong";
    // the static list must keep one value everywhere or hydration fails.
    expect(countries.filter(c => c.startsWith("Hong Kong"))).toEqual(["Hong Kong SAR China"]);
    expect(countryFromLocale("zh-HK")).toBe("Hong Kong SAR China");
  });
  it("narrows the list from the first letters", () => {
    expect(filterCountries("can")[0]).toBe("Canada");
  });
  it("detects the country from the browser region", () => {
    expect(countryFromLocale("en-CA")).toBe("Canada");
    expect(countryFromLocale("en")).toBe("");
  });
});
