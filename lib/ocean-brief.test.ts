import { describe, expect, it } from "vitest";
import { expectedReadTime, oceanStories, selectHomepageStories } from "./ocean-brief";

describe("Ocean Brief editorial roster", () => {
  it("contains five supplied articles while preserving the original stories", () => {
    expect(oceanStories).toHaveLength(5);
    expect(oceanStories.filter(story => story.placeholder)).toHaveLength(0);
    expect(oceanStories.map(story => story.slug)).toEqual(["autonomous-shipping-new-regulatory-era", "marine-propulsion-methanol-ammonia-hydrogen-hybrid", "next-chapter-aquaculture", "electric-vessels-are-ready-are-the-ports", "fish-health-biology-and-engineering"]);
  });
  it("places fish health beneath the original main story in two large slots", () => {
    expect(selectHomepageStories().featured.map(story => story.slug)).toEqual(["autonomous-shipping-new-regulatory-era", "fish-health-biology-and-engineering"]);
  });
  it("limits the homepage to five with three separate side stories even as the archive grows", () => {
    const template = oceanStories[0];
    if (!template) throw new Error("Missing article fixture");
    const archive = [...oceanStories, ...Array.from({ length: 4 }, (_, i) => ({ ...template, slug: `future-story-${i}` }))];
    const { featured, sidebar } = selectHomepageStories(archive);
    expect(featured).toHaveLength(2);
    expect(sidebar).toHaveLength(3);
    expect(new Set([...featured, ...sidebar].map(story => story.slug)).size).toBe(5);
    expect(sidebar.map(story => story.slug)).toEqual(["future-story-3", "future-story-2", "future-story-1"]);
    expect(archive).toHaveLength(9);
  });
  it("estimates reading time from actual body words rather than image captions", () => {
    expect(expectedReadTime([{ title: "Test", blocks: [{ type: "paragraph", text: Array(451).fill("word").join(" ") }, { type: "image", caption: "Image caption" }] }])).toBe("3 min read");
    expect(oceanStories.slice(0, 3).map(story => story.readTime)).toEqual(["7 min read", "6 min read", "7 min read"]);
  });
  it("places remote operations after Why It Matters before the crewless discussion", () => {
    const sections = oceanStories[0]?.sections ?? [];
    const index = sections.findIndex(section => section.title === "Why It Matters");
    expect(sections[index]?.blocks.at(-1)?.visual).toBe("remote-operations");
    expect(sections[index + 1]?.title).toBe("Autonomous Does Not Necessarily Mean Crewless");
  });
  it("places connectivity after its introductory safety paragraphs", () => {
    const blocks = oceanStories[0]?.sections.find(section => section.title === "What Operators Should Know")?.blocks ?? [];
    const index = blocks.findIndex(block => block.visual === "vessel-connectivity");
    expect(index).toBeGreaterThan(0);
    expect(blocks[index - 1]?.text).toBe("The MASS Code specifically addresses connectivity and remote operations.");
  });
  it("places design imagery before the Global Ocean View", () => {
    const sections = oceanStories[0]?.sections ?? [];
    const index = sections.findIndex(section => section.title === "What Happens Next");
    expect(sections[index]?.blocks.at(-1)?.visual).toBe("marine-design");
    expect(sections[index + 1]?.title).toBe("The Global Ocean View");
  });
});