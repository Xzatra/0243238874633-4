# Start a Project: guided brief

Turn the Start a project page into a premium, step-by-step brief that actually delivers enquiries to the team.

## The experience
A full navy page with the same header and back link it has now, and a slim progress line showing "Step 1 of 4".

1. **What are you building?** The 10 existing project types as large selectable tiles.
2. **Scope and timing.** A short description of the project, plus:
   - Timeline: Within 3 months / 3–6 months / 6–12 months / 12+ months / Exploring
   - Budget range (optional): Under $250k / $250k–$1M / $1M–$5M / $5M+ / Prefer not to say
3. **Where will it operate?** Region or location, plus organisation type (aquaculture operator, port or infrastructure, offshore, government, other).
4. **Your details.** Name, company, email, phone (optional), and a choice of next step:
   - "Send my brief", or
   - "Send and book a call", which adds a preferred day and time window (morning, afternoon or evening) plus a time zone.

Back and Continue buttons on every step. Each answer can be edited before sending, and every field is checked before moving on. The confirmation screen thanks them by name, recaps their brief and says a specialist will be in touch. It won't promise a response time.

Every "Start a project" and "Talk to a marine specialist" button already goes to this page, and they stay that way.

## Delivery
- **Saved list:** every brief is saved in Lovable Cloud as one row, with spam protection (a hidden trap field and a limit on how often one person can submit).
- **Email to your team:** this needs a sender domain you own. None is set up yet. Until it is, briefs are saved but no email goes out. Once the domain is verified, a branded "New project brief" email goes to your team's inbox for each submission.

## Technical details
- Enable Lovable Cloud and add a `project_briefs` table with GRANTs and RLS. Anonymous visitors get no read, update or delete access, and inserts happen server-side only.
- A server function in `src/lib/briefs.functions.ts` validates input with zod on both client and server, checks the honeypot and rate limit, then inserts the row.
- Rebuild `ProjectEnquiry.tsx` as a multi-step component, with step state in local React state.
- Once the domain is verified, scaffold app emails and add an owner-notification template, sent after the insert with an idempotency key based on the brief id.
- Test with one real submission, check the saved row, then delete only that test row.

## Needed from you
- The email address that should receive new briefs.
- Whether "book a call" should link to an existing calendar tool you use (for example Calendly). If not, the brief just asks for their preferred time.
