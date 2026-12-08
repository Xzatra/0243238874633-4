import { describe, expect, it } from "vitest";
import { briefReviewActionSchema, FEEDBACK_ACTIONS, REVIEW_ACTIONS } from "./brief-draft-schema";

const ID = "9f207ce1-8bda-4133-93b4-5f371b84180b";

describe("editorial review actions", () => {
  it("lets a reviewer send feedback on an article at any stage", () => {
    const parsed = briefReviewActionSchema.safeParse({ id: ID, action: "send_feedback", note: "Add a source for the 30% figure." });
    expect(parsed.success).toBe(true);
  });

  it("requires a message when sending feedback", () => {
    expect(briefReviewActionSchema.safeParse({ id: ID, action: "send_feedback", note: "   " }).success).toBe(false);
    expect(briefReviewActionSchema.safeParse({ id: ID, action: "send_feedback" }).success).toBe(false);
  });

  it("requires a message when requesting revisions or changes", () => {
    expect(briefReviewActionSchema.safeParse({ id: ID, action: "request_revision", note: "" }).success).toBe(false);
    expect(briefReviewActionSchema.safeParse({ id: ID, action: "request_changes", note: "" }).success).toBe(false);
  });

  it("allows approvals to be recorded without a message", () => {
    expect(briefReviewActionSchema.safeParse({ id: ID, action: "approve_marketing", note: "" }).success).toBe(true);
    expect(briefReviewActionSchema.safeParse({ id: ID, action: "publish" }).success).toBe(true);
  });

  it("keeps feedback-only actions and reviewer actions in step", () => {
    for (const action of FEEDBACK_ACTIONS) expect(REVIEW_ACTIONS).toContain(action);
  });
});
