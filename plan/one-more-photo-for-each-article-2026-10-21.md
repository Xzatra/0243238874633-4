# One more photo for each article

## What you'll send
**Article 1, Autonomous Shipping**
- Photo idea: a crewed bridge using new navigation or monitoring screens. This shows that autonomous doesn't have to mean crewless.
- Where it goes: the section "Autonomous Does Not Necessarily Mean Crewless", between "What Happened" and "What Operators Should Know". This part of the article is the longest run of text with no photo.
- Layout: set to the left of the text, with the text running beside it.

**Article 2, Marine Propulsion**
- Photo idea: a new vessel being designed or built, such as a hull in the shipyard or engineers looking over vessel plans.
- Where it goes: the section "The Question Owners Should Be Asking Now". After the hybrid photo there are about 530 words with no photo.
- Layout: set to the right of the text, so the photos keep switching sides down the page.

## After you send them
- I'll upload each photo and place it with a short caption in the same style as the other captions.
- I'll update the checks that confirm where each photo sits.
- I'll look at both articles on a computer screen and on a phone to make sure the layout holds up.

## Technical details
- Add two entries to `articleVisuals` in `src/lib/ocean-brief.ts`.
- Add the image blocks, with `align` set to "left" or "right", in `src/content/autonomous-shipping.json` and `src/content/marine-propulsion.json`.
- Store the photos as `.asset.json` pointers.
- Reading times stay the same, because images aren't counted.
