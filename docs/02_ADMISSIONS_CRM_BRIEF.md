# Module 2: Admissions CRM — Brief for ChatGPT (Free Tier)

## Owner: ChatGPT | Timeline: Weeks 4–19 | Tier: Free — broken into 4 sessions
## Depends on: Foundation's handoff (shared-types, API URL, design system, test accounts)

## What This Module Does
Tracks a prospective student from first inquiry through enrollment.

## Session Plan

### Session 1: Schema + public application form
```
I'm building the Admissions CRM module for CampusOS (college ERP/CRM
platform, part of a 5-module system). Tech stack: React + TS + Tailwind +
shadcn/ui, Node.js + Express + TS, PostgreSQL, JWT auth already built by
another module (I use requireRole() middleware and read req.user).

Shared types / API reference:
[paste Foundation's shared-types import example + API base URL]

Today's task ONLY:
1. Database schema (Prisma) for: leads, lead_notes, lead_documents,
   email_templates
2. A public-facing application form (no login required) that creates a
   lead — fields: name, email, phone, course interested in, previous
   education, message
3. Backend endpoint to receive the submission

Don't build the Kanban board or dashboard yet — just schema + form.
```
**End of session:** commit, push, update `PROGRESS.md`.

### Session 2: Kanban pipeline + lead detail
```
Continuing Admissions CRM for CampusOS. Schema and public application form
already exist (leads, lead_notes, lead_documents, email_templates tables).

Current file structure:
[paste `ls -R` of your module folders]

Today's task ONLY:
1. Kanban board (Inquiry → Contacted → Application Submitted → Interview →
   Offer Sent → Enrolled → Rejected) with drag-and-drop stage changes
2. Lead detail page: contact info, notes timeline, document uploads
   (Cloudinary)

Match the existing design system — use shared Card, Modal, Button
components, don't invent new ones.
```
**End of session:** commit, push, update `PROGRESS.md`.

### Session 3: Dashboard + email automation
```
Continuing Admissions CRM for CampusOS. Kanban board and lead detail page
are working.

Today's task ONLY:
1. Admin dashboard: total leads this month, conversion rate by stage,
   source breakdown (Recharts)
2. Email automation: when a lead's stage changes, send a templated email
   (Resend API)
3. "Stuck lead" flag: badge on leads sitting in a stage > 7 days
```
**End of session:** commit, push, update `PROGRESS.md`.

### Session 4: Polish + export
```
Continuing Admissions CRM for CampusOS. Dashboard and email automation are
working.

Today's task ONLY:
1. CSV export of filtered leads
2. Bulk actions on the lead table (assign to staff, change stage)
3. Add loading skeletons, empty states, and error states to every screen
   that doesn't have them yet — match the design system's EmptyState and
   LoadingSkeleton components
```
**End of session:** commit, push, update `PROGRESS.md`.

## Definition of Done
- [ ] Public application form works and creates leads
- [ ] Kanban board with drag-and-drop stage changes
- [ ] Dashboard with 3 real charts
- [ ] Email automation fires on stage change
- [ ] CSV export works
- [ ] Every screen has loading/empty/error states

## Coordination Notes
- Do NOT modify Foundation's `users` or `auth` tables — extend with new tables only
- Use shared `Button`, `Card`, `Table`, `Modal` components only
