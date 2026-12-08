import { describe, expect, it } from "vitest";
import { oceanBriefSignupSchema } from "./ocean-brief-signup-schema";

const lead = { name: "Ocean Reader", email: "Reader@Example.com", consent: true, source: "/ocean-brief", website: "" };
describe("Ocean Brief opt-ins", () => {
  it("requires explicit opt-in before collecting a lead", () => {
    expect(oceanBriefSignupSchema.safeParse({ ...lead, consent: false }).success).toBe(false);
    expect(oceanBriefSignupSchema.safeParse(lead).success).toBe(true);
  });
  it("validates and normalizes email leads", () => {
    expect(oceanBriefSignupSchema.parse(lead).email).toBe("reader@example.com");
    expect(oceanBriefSignupSchema.safeParse({ ...lead, email: "invalid" }).success).toBe(false);
  });
  it("rejects automated honeypot submissions", () => {
    expect(oceanBriefSignupSchema.safeParse({ ...lead, website: "spam" }).success).toBe(false);
  });
});