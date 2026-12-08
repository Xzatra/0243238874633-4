import { describe, it, expect } from "vitest";
import { tierOf, groupByTier, splitEngineers } from "./team-tiers";
describe("team tiers", () => {
  it("puts Matt with the executives", () => expect(tierOf("Matthew Wiggins")).toBe("executives"));
  it("places chart executives", () => expect(tierOf("Shane O'Brien")).toBe("executives"));
  it("places managers", () => expect(tierOf("Megan Annan")).toBe("managers"));
  it("places supervisors", () => expect(tierOf("Quang Hung Tran")).toBe("supervisors"));
  it("puts engineers on the additional team", () => expect(tierOf("Rohan Langford")).toBe("engineers"));
  it("orders executives Matt, James, Per, Patrick, Derek, Shane", () =>
    expect(groupByTier([{ name: "Derek Bewg" }, { name: "Shane O'Brien" }, { name: "James Bender" }, { name: "Matthew Wiggins" }, { name: "Patrick Miller" }, { name: "Per Andreas Hietland" }]).executives.map((p) => p.name)).toEqual(["Matthew Wiggins", "James Bender", "Per Andreas Hietland", "Patrick Miller", "Derek Bewg", "Shane O'Brien"]));
  it("orders supervisors Quang, John, Chris, Peter, Yara", () =>
    expect(groupByTier([{ name: "Nesreen Abudalo" }, { name: "Chris Hudson" }, { name: "John Polmear" }, { name: "Peter Upton" }, { name: "Quang Hung Tran" }]).supervisors.map((p) => p.name)).toEqual(["Quang Hung Tran", "John Polmear", "Chris Hudson", "Peter Upton", "Nesreen Abudalo"]));
  it("splits the additional team into engineers and technicians", () => {
    const { engineers, technicians } = splitEngineers(groupByTier([{ name: "Alex Malcolm" }, { name: "Marcus Carter" }, { name: "Keith Bowen" }, { name: "Rohan Langford" }]).engineers);
    expect(engineers.map((p) => p.name)).toEqual(["Rohan Langford", "Marcus Carter"]);
    expect(technicians.map((p) => p.name)).toEqual(["Alex Malcolm", "Keith Bowen"]);
  });
});
