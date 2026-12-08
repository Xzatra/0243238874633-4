# Wave-shaped bottom edge for the Our People banner

Instead of the navy banner ending in a straight line with the wave sitting on top, the navy itself will end in a flowing wave curve, so the white section below appears to rise into it. The brand blue and red ribbon lines follow that same curve along the edge.

## What changes
- The bottom of the "Many specialists. One connected team." banner becomes a smooth wave silhouette instead of a straight cut.
- The blue/red brand ribbons trace the curve, as on the homepage.
- On phones the curve gets shallower so it doesn't take up too much height.
- Only the Our People banner changes for now. If you like it, the same edge can be used on the other pages.

## Technical details
- Add a `WaveEdge` option to the shared BrandWave component: an inline SVG at the bottom of the section, with a white-filled wave path (matching the next section's background) masking the navy, plus stroked ribbon paths in the brand blues and red that follow the same curve.
- Use it in `src/routes/team.tsx` hero in place of the current `<BrandWave />`, and add bottom padding so the headline doesn't overlap the curve.
- Check in the browser at desktop and mobile widths.
