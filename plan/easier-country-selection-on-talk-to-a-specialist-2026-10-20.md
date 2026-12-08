# Easier country selection on Talk to a Specialist

## Recommendation
Replace the single "City and country" box with two fields:

1. **Country**: a searchable dropdown. The visitor clicks it, types two or three letters, and the list narrows instantly (typing "can" shows Canada). Arrow keys and Enter work, so it's fast with or without a mouse. It only accepts a real country, so there are no typos.
2. **City** (optional): a plain text box beside it, so the team still knows the local time zone without making it a hurdle.

To make it quicker still, the country is **filled in automatically from the visitor's browser region** (for example Canada for someone in Vancouver). They can change it with one click. Most people only need to confirm it.

This is the most common pattern on high-converting forms. It's faster than scrolling a long list and more accurate than free typing.

## What the visitor sees
```text
Country *                      City (optional)
[ Canada               v ]     [ Vancouver        ]
  type to search...
```
The thank-you screen will show "Vancouver, Canada", or just "Canada" if no city was entered.

## Technical details
- New `CountrySelect` component: an accessible combobox with ARIA listbox and keyboard support that uses the existing `countries` list in `location-suggestions.ts`. It uses the brand's underline input styling.
- Default country comes from `navigator.language` region, read in `useEffect` to avoid hydration mismatch.
- Schema: `country` must be in the country list, and `city` is optional (max 100 characters). The server combines them into the existing `location` column, so no database change is needed.
- Remove the datalist suggestions. Update the location-suggestions tests, and add schema tests for "country required and must be valid" and "city optional".
