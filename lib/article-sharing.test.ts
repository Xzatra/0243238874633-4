import { expect, it } from "vitest";
import { articleShareLinks } from "./article-sharing";
it("shares the exact article URL and title on social platforms", () => {
  const url = "https://globalocean.com.au/ocean-brief/fuel";
  const title = "Oxygen & Power";
  const links = articleShareLinks(url, title);
  expect(links.map(link => link.name)).toEqual(["LinkedIn", "Facebook", "X", "WhatsApp"]);
  expect(new URL(links[0].href).searchParams.get("url")).toBe(url);
  expect(new URL(links[1].href).searchParams.get("u")).toBe(url);
  expect(new URL(links[2].href).searchParams.get("text")).toBe(title);
  expect(new URL(links[3].href).searchParams.get("text")).toBe(`${title} ${url}`);
});