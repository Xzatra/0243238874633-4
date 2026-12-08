# Shared Documents library in the Admin Desk

## The idea
Keep the documents themselves in Google Docs, where everyone sees the latest version. The Admin Desk only holds labelled shortcuts to them, so nothing gets copied or goes out of date.

## What you'll see
- A new menu item, **Shared Documents**, under GENERAL ADMINISTRATION, below Website Visitor Stats. The menu design stays exactly the same.
- Documents shown as branded cards, grouped by category (for example Brand & Guidelines, Content & Editorial, Operations, Templates). Each card has:
  - Document name and a one-line "what this is for"
  - A small Google Docs, Sheets, Slides or Drive icon, picked automatically from the link
  - A red **Open document** button that opens Google in a new tab
  - "Last added by" and the date
- A search box plus category filters (All, or one category), like the Team Register country toggles.
- An **Add document** button: paste the link, give it a name, choose a category, add an optional note. Edit and remove work the same way.
- Some safeguards:
  - Only Google links (docs/sheets/slides/drive) are accepted, so wrong links can't be pasted in.
  - Removing a document asks for confirmation.
  - A note on the page explains that whoever opens a document still needs access to it in Google ("Anyone with the link" or shared with them).
- The link you sent is added as the first card. Once this is built you can rename it and choose its category.

## What this does not do
- It doesn't copy, store or edit the Google files inside the site. Changes are made in Google, as they are now.
- It doesn't change who can see a document in Google.

## Technical details
- New table `shared_documents` (id, title, url, description, category, created_by, timestamps), RLS restricted to admins via `has_role`. The table holds links only.
- Server-side and client-side checks that the URL is https and on docs.google.com or drive.google.com. The doc type is read from the URL path.
- New `SharedDocuments` admin panel component, added to the existing sidebar group config. No changes to the existing styling.
- Seed row for the supplied doc URL (`1K00MgTe…`), titled "Shared document" until it's renamed.
