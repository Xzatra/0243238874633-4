# Simplify the Talk to a Specialist form

## What forms like this usually ask
Name, email, a short message and, sometimes, a company or country. Most don't ask for time zone, because the visitor's device already knows it.

## Recommendation
Keep five things the visitor can see, in this order:

1. Name
2. Email
3. Country: a standard dropdown, already set to the visitor's country. Most people won't touch it. If they need to change it, phones show their native picker and computers let you jump by typing the first letter.
4. What would you like to discuss?
5. Morning or Afternoon

**Time zone is removed from the form.** It is recorded quietly from the visitor's device and saved with the request. The team still knows when "morning" means, and the visitor has one less question.

The thank-you screen shows the preferred time and the country.

## Technical details
- Replace the custom search combobox with a native `<select>` styled to the underline input look. Default the country from `navigator.language` in `useEffect`.
- Remove the visible time zone field. Read `Intl.DateTimeFormat().resolvedOptions().timeZone` on the client and send it as an optional hidden value. In the schema, `timeZone` becomes optional (max 100). Saved `location` is "Country · Time zone" when a time zone is present, otherwise just the country. No database change.
- Delete `CountrySelect.tsx` and the time zone filter helpers. Update the schema tests so time zone is optional and the country must still be valid.
