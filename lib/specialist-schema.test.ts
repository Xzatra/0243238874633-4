import { describe, expect, it } from "vitest";
import { specialistSchema } from "./specialist-schema";

const request = { name: "Marine buyer", email: "buyer@example.com", description: "Discuss a workboat project", preferredTime: "Morning", country: "Canada", timeZone: "America/Vancouver" };
describe("Specialist requests", () => {
  it.each(["name", "email", "description", "country"])("requires %s", field => {
    expect(specialistSchema.safeParse({ ...request, [field]: "" }).success).toBe(false);
  });
  it("only accepts a country from the list", () => {
    expect(specialistSchema.safeParse({ ...request, country: "Atlantis" }).success).toBe(false);
  });
  it("stores country and time zone together", () => {
    expect(specialistSchema.parse(request).location).toBe("Canada · America/Vancouver");
    expect(specialistSchema.parse({ ...request, timeZone: "" }).location).toBe("Canada");
  });
  it("only accepts morning or afternoon preferences", () => {
    expect(specialistSchema.safeParse({ ...request, preferredTime: "Afternoon" }).success).toBe(true);
    expect(specialistSchema.safeParse({ ...request, preferredTime: "Evening" }).success).toBe(false);
  });
  it("limits the short description to 1000 characters", () => {
    expect(specialistSchema.safeParse({ ...request, description: "a".repeat(1000) }).success).toBe(true);
    expect(specialistSchema.safeParse({ ...request, description: "a".repeat(1001) }).success).toBe(false);
  });
  it("rejects invalid email and filled spam traps", () => {
    expect(specialistSchema.safeParse({ ...request, email: "not-an-email" }).success).toBe(false);
    expect(specialistSchema.safeParse({ ...request, website: "spam" }).success).toBe(false);
  });
});
