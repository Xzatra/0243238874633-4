import { describe, it, expect } from "vitest";
import { routeBrief } from "./brief-routing";
describe("routeBrief", () => {
  it("vessels go to Matt and Derek", () => expect(routeBrief("New vessel / workboat")).toMatchObject({ sales: "Matt Wiggins", director: "Derek Bewg" }));
  it("aquaculture goes to Per", () => expect(routeBrief("Aquaculture infrastructure").sales).toBe("Per Andreas Hietland"));
  it("oxygen goes to Patrick and James", () => expect(routeBrief("Oxygen / aeration system")).toMatchObject({ sales: "Patrick Miller", director: "James Bender" }));
  it("old Engineering goes to Service and Maintenance", () => expect(routeBrief("Engineering").director).toBe("James Bender"));
  it("air and power go to Patrick and Shane", () => expect(routeBrief("Air / power / compression").director).toBe("Shane O'Brien"));
  it("other goes to Matt", () => expect(routeBrief("Other marine project").sales).toBe("Matt Wiggins"));
});
