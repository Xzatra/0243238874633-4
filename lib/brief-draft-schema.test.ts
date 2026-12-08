import { describe, expect, it } from "vitest";
import { briefDraftSaveSchema, briefDraftSubmitSchema, CONFIRMATIONS } from "./brief-draft-schema";

const confirmations = Object.fromEntries(CONFIRMATIONS.map(c => [c.key, true]));

const complete = {
  passcode: "x",
  contributorName: "Test Person",
  contributorEmail: "t@example.com",
  department: "Engineering / Technical",
  primaryCategory: "Marine Engineering",
  headline: "A proper working headline",
  body: "word ".repeat(120),
  confirmations,
};

describe("brief draft save rules", () => {
  it("accepts a nearly empty draft so work can be saved and resumed", () => {
    expect(briefDraftSaveSchema.safeParse({ passcode: "x" }).success).toBe(true);
  });
  it("allows at most two secondary categories", () => {
    expect(briefDraftSaveSchema.safeParse({ passcode: "x", secondaryCategories: ["a", "b", "c"] }).success).toBe(false);
  });
});

describe("brief submission rules", () => {
  it("accepts a complete article", () => expect(briefDraftSubmitSchema.safeParse(complete).success).toBe(true));
  it("requires the full article body before submission", () => {
    expect(briefDraftSubmitSchema.safeParse({ ...complete, body: "" }).success).toBe(false);
  });
  it("rejects a short outline instead of an article", () => {
    expect(briefDraftSubmitSchema.safeParse({ ...complete, body: "Just an idea for now." }).success).toBe(false);
  });
  it("requires the article to be at least 100 words", () => {
    expect(briefDraftSubmitSchema.safeParse({ ...complete, body: "word ".repeat(99) }).success).toBe(false);
    expect(briefDraftSubmitSchema.safeParse({ ...complete, body: "word ".repeat(100) }).success).toBe(true);
  });
  it("requires the single confirmation checkbox", () => {
    expect(briefDraftSubmitSchema.safeParse({ ...complete, confirmations: { original: false } }).success).toBe(false);
  });
  it("requires a headline and category", () => {
    expect(briefDraftSubmitSchema.safeParse({ ...complete, headline: "" }).success).toBe(false);
    expect(briefDraftSubmitSchema.safeParse({ ...complete, primaryCategory: "" }).success).toBe(false);
  });
});
