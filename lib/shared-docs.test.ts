import { describe, expect, it } from "vitest";
import { docKind, isGoogleDocUrl } from "./shared-docs";

describe("shared documents links", () => {
  it("accepts Google Docs and Drive links only", () => {
    expect(isGoogleDocUrl("https://docs.google.com/document/d/abc/edit")).toBe(true);
    expect(isGoogleDocUrl("https://drive.google.com/drive/folders/x")).toBe(true);
    expect(isGoogleDocUrl("https://example.com/doc")).toBe(false);
    expect(isGoogleDocUrl("http://docs.google.com/document/d/abc")).toBe(false);
  });
  it("detects the document type", () => {
    expect(docKind("https://docs.google.com/spreadsheets/d/a")).toBe("Sheet");
    expect(docKind("https://docs.google.com/document/d/a")).toBe("Doc");
  });
});
