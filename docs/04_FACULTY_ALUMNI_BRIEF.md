# Module 4: Faculty Workload + Alumni CRM — Brief for Kimi (Free Tier)

## Owner: Kimi | Timeline: Weeks 4–19 | Tier: Free — broken into 5 sessions
## Depends on: Foundation's handoff (shared-types, API URL, design system, test accounts)

## What This Module Does
Two bundled features: internal faculty scheduling/leave management, and an external-facing alumni CRM.

## Session Plan

### Session 1: Faculty schema + class allocation
```
I'm building the Faculty Workload + Alumni CRM module for CampusOS (college
ERP/CRM platform, part of a 5-module system). Tech stack: React + TS +
Tailwind + shadcn/ui, Node.js + Express + TS, PostgreSQL, JWT auth already
built by another module (I use requireRole() middleware and read req.user).

Shared types / API reference:
[paste Foundation's shared-types import example + API base URL]

Today's task ONLY (Part A - Faculty, piece 1):
1. Database schema (Prisma) for: faculty_profiles, class_allocations,
   leave_requests
2. Class allocation interface — admin assigns faculty to course sections
3. Faculty profile page (qualifications, subjects taught)
```
**End of session:** commit, push, update `PROGRESS.md`.

### Session 2: Workload dashboard + leave requests
```
Continuing Faculty + Alumni module for CampusOS. Faculty schema and class
allocation already exist.

Today's task ONLY (Part A - Faculty, piece 2):
1. Workload dashboard: hours/week per faculty, flag anyone over a
   configurable overload threshold
2. Leave request flow: faculty applies → admin approves/rejects → status
   updates, reflected on a simple calendar view
```
**End of session:** commit, push, update `PROGRESS.md`.

### Session 3: Alumni schema + directory
```
Continuing Faculty + Alumni module for CampusOS. Part A (Faculty) is
complete.

Today's task ONLY (Part B - Alumni, piece 1):
1. Database schema (Prisma) for: alumni_profiles, events, event_rsvps,
   donations, job_postings
2. Searchable/filterable alumni directory (batch year, department, company)
3. Alumni self-registration and profile editing
```
**End of session:** commit, push, update `PROGRESS.md`.

### Session 4: Events + donations
```
Continuing Faculty + Alumni module for CampusOS. Alumni directory and
registration are working.

Today's task ONLY (Part B - Alumni, piece 2):
1. Event management: create events, RSVP tracking
2. Donation logging with a dashboard showing total raised over time
   (Recharts)
```
**End of session:** commit, push, update `PROGRESS.md`.

### Session 5: Job board + polish
```
Continuing Faculty + Alumni module for CampusOS. Events and donations are
working.

Today's task ONLY:
1. Job referral board — alumni post openings, students can browse
   (read-only for students)
2. Add loading skeletons, empty states, and error states to every screen
   missing them — match the design system's EmptyState and
   LoadingSkeleton components
```
**End of session:** commit, push, update `PROGRESS.md`.

## Definition of Done
- [ ] Class allocation + workload dashboard works with overload warnings
- [ ] Leave request flow works end-to-end
- [ ] Alumni directory is searchable and filterable
- [ ] Event creation + RSVP tracking works
- [ ] Donation dashboard shows running total with a chart
- [ ] Job board displays postings, students can view

## Coordination Notes
- Job postings should be readable by the Placement module (Manus) too — keep the endpoint public/documented
