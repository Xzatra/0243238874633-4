import { describe, expect, it } from "vitest";
import { contentUploadSchema, contentFileType } from "./content-files";
import { socialSubmitSchema } from "./social-schema";
describe("team content uploads", () => {
  for (const [name, type] of [["sample.pdf", "application/pdf"], ["phone.heic", "image/heic"], ["photo.jpg", "image/jpeg"], ["phone.mov", "video/quicktime"], ["clip.mp4", "video/mp4"], ["voice.m4a", "audio/mp4"], ["notes.docx", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"]]) {
    it(`accepts ${name} on both forms`, () => expect(contentUploadSchema.safeParse({ passcode: "test", name, type, size: 1024 }).success).toBe(true));
  }
  it("recognises phone files without a MIME type", () => expect(contentFileType("phone.HEIC", "")).toBe("image/heic"));
  it("rejects executable files", () => expect(contentUploadSchema.safeParse({ passcode: "test", name: "unsafe.exe", type: "application/octet-stream", size: 1024 }).success).toBe(false));
  it("allows a PDF-only social submission without identifying people", () => {
    const d = { passcode: "test", contributorName: "Zevora Testwing", contributorEmail: "zevora@example.com", department: "Operations", contentType: "Company News", story: "A complete fictional update with supporting documents.", captionMeta: "A fictional caption with enough content for review.", significance: "Team recognition", significanceNote: "A fictional team achievement.", permissionStatus: "not_sure", media: [{ path: "social/test.pdf", name: "test.pdf", type: "application/pdf" }] };
    expect(socialSubmitSchema.safeParse(d).success).toBe(true);
    expect(socialSubmitSchema.safeParse({ ...d, media: [{ path: "social/test.jpg", name: "test.jpg", type: "image/jpeg" }] }).success).toBe(false);
  });
  it("accepts 200 MB but rejects anything larger", () => {
    const f = { passcode: "test", name: "clip.mp4", type: "video/mp4", size: 200 * 1024 * 1024 };
    expect(contentUploadSchema.safeParse(f).success).toBe(true);
    expect(contentUploadSchema.safeParse({ ...f, size: f.size + 1 }).success).toBe(false);
  });
});