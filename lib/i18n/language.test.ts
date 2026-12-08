import { describe, expect, it } from "vitest";
import { isTranslatablePath, translateText } from "./language";

describe("Arabic toggle scope", () => {
  it("translates public pages", () => {
    for (const p of ["/", "/about", "/services", "/companies/marine", "/ocean-brief", "/start-project"]) expect(isTranslatablePath(p)).toBe(true);
  });
  it("keeps Admin Desk, Operations Desk and team forms in English", () => {
    for (const p of ["/admin", "/portal", "/submit/brief", "/submit/social", "/auth"]) expect(isTranslatablePath(p)).toBe(false);
  });
  it("translates known menu text and leaves unknown text alone", () => {
    expect(translateText("About")).not.toBeNull();
    expect(translateText("zz not on the site zz")).toBeNull();
  });
});
