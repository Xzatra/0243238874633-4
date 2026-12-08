<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Import supplied external brand artwork and employee portraits through `.asset.json` pointers; this keeps original media on the asset service rather than embedding downloaded binaries in source.
- Keep the homepage team carousel in a dedicated component; pause automatic rotation during interaction and for reduced-motion preferences to keep browsing accessible.
- Use Embla for persistent, smoothly looping team slides and share the portrait roster with the team page; this avoids remount flashes and keeps employee details consistent.
- Keep pointer-activity pauses in the tested carousel-interaction hook and release them when the pointer is idle; a stationary cursor must not indefinitely block autoplay.
- Keep Ocean Brief story metadata, structured article bodies and homepage slot selection in the shared story roster, independent of the complete publication archive; this keeps previews consistent while enforcing homepage limits without hiding archived articles. Article detail routes are un-nested from the listing so each renders a complete page.
- Keep Ocean Brief opt-ins in a reusable, consent-validated form and private server-only storage; this captures leads without implying newsletter delivery is configured.
- Keep article image placement and emphasis in structured content, reading estimates derived from body words, and closing CTA copy including optional specialist labels in the shared story roster; this preserves editorial consistency without coupling content to page layout.
- Keep article sharing in a reusable end-of-article strip using encoded public article URLs; this supports all stories without tracking widgets.
- Keep the interactive footprint on its own route and its homepage editorial preview in a dedicated component using the shared regional location roster; this avoids inventing facility addresses or duplicating map loading on the homepage.
- Render the footprint with a self-drawn SVG world map (bundled country outlines, d3-geo projection, d3-zoom gestures) and the shared regional location roster; this keeps the map working on any domain with no map-provider account, key or usage charges.

- Homepage follows Hero, Who We Are, Services Reveal, What We Do, Logo Colour Story, Our Companies, Footprint, Intelligence, final CTA with strict dark/light alternation; the questionnaire lives only on /start-project so the homepage stays uncluttered.
- Keep every homepage What We Do card linked to the matching service page rather than the project form, so its explore arrow leads to capability detail before any enquiry.
- Project briefs are validated by the shared schema in src/lib/brief-schema.ts on client and server, and inserted only by a server function. The briefs table has no public access, so visitors can't read submissions.
- Keep specialist conversation requests separate from project briefs; /talk-to-a-specialist uses a shared client/server schema and a server-only insert into a locked table with a database-backed rate limit, so requests remain private without a calendar dependency.
- Keep specialist location suggestions local and optional, preserving city prefixes and free typing; this avoids external lookup costs and does not restrict where visitors can be located.
- Keep How We Work in one component with shared stage content and expanding stage panels that respect reduced motion; this preserves lifecycle consistency and accessible movement.
- Keep About as its own route, with illustrative photography kept distinct from supplied employee portraits.
- Keep one shared SiteFooter rendered on every route, owning site navigation and the official social profiles from a single roster; this keeps contact details consistent and stops pages drifting apart as new routes are added.
- Present Marine, Engineering, Systems and Finance as services of one Global Ocean business, never as separate companies or a group of companies; the service roster lives in src/lib/companies.ts with page detail in src/lib/company-profiles.ts.
- Keep source-grounded service-page capabilities, official logo pointers and illustrative imagery, including a distinct expertise photo beneath each service headline, in the shared service profile roster separate from homepage service summaries; this gives each service its own visual identity without altering the approved homepage showcase.
- Keep one shared SiteHeader rendered on every route (overlay mode on the homepage hero, sticky solid navy elsewhere), owning the primary navigation and Start a project CTA from a single roster; this keeps navigation consistent and stops pages drifting apart as new routes are added.
- Use default per-history-entry scroll restoration, preserving position only for service navigation tabs via resetScroll={false}; bottom service cards open at the new page header so visitors can see the selected service.
- Keep the separate Oxygen, Air and Power page write-ups in the shared service roster with their existing editorial sections and each enquiry button under its last capability item.

- Keep the admin panel at the plain /admin address, gated by a session check inside that route rather than a pathless layout; /auth redirects there so older links keep working. Admin access still comes from user_roles (trigger-granted to approved owner emails) plus RLS. The /team page loads its people from team register rows (anon RLS limited to rows flagged show_on_site or is_leadership, and their photos), falling back to the static roster when none load, so owners curate the site without code changes.
- Gate contributor pages with the shared server-checked passcode; keep writes server-only and uploads private. Link the guide only from the article welcome screen; scope its canvas and typography to its wrapper so submissions stay unchanged.
