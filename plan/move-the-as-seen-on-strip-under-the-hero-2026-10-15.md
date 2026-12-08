# Move the "As seen on" strip under the hero

## My recommendation

Yes — right under the hero is the strongest placement. Press mentions do their best work as an early credibility signal, before the visitor has formed an opinion. High-end corporate and editorial sites (Monocle, Lloyd's List-style players, big consultancies) nearly always place the coverage band within the first screen, not buried mid-page. Moving it up also keeps the strip from competing with the featured project and the "How we work" story.

## What changes

1. **Move the strip to directly after the hero** (before "An international marine group").
   - New top-of-page rhythm: navy hero → white scrolling strip → warm ivory solutions section.

2. **Restore the alternation where the strip used to sit.** The strip leaves a gap between the featured project and "How we work" — both currently pure white. To keep the navy/light rhythm:
   - Give the featured project a warm ivory background (`bg-background`) instead of pure white, so it reads as its own band between the navy "One team" section and the white "How we work" section.

No content, copy, or component redesign — the strip stays exactly as chosen (option D: greyed logos drifting continuously, hairline borders, edge fade, pause on hover).

## Verification

- Playwright check: strip appears once, directly after the hero; logos load and the marquee animates.
- Confirm section background rhythm down the full page and no overflow at desktop and mobile widths.
- Build log clean.

## Technical notes

- `src/routes/index.tsx`: move the `<PressBar />` call from between `<FeaturedProject />` and the "How we work" section to just after the hero `</section>`.
- `src/components/FeaturedProject.tsx`: swap `bg-surface-white` for `bg-background`.
