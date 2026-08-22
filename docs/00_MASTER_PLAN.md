# CampusOS — Master Plan & Architecture

## 1. Project Vision
A unified ERP + CRM platform for the college covering Admissions, Academics, Faculty, Alumni, and Placements — built to look and perform like a product a Fortune 500 company would ship, at zero infrastructure cost.

## 2. Team Structure

| Role | Tool Assigned | Tier | Module Owned | Sessions Needed |
|---|---|---|---|---|
| Platform Architect | Claude | Free | Foundation (Auth, DB, API, Design System) | 4 |
| CRM Engineer | ChatGPT | Free | Admissions CRM | 4 |
| Portal Engineer | Gemini | **Premium** | Student Academic Portal | 1–2 long sessions |
| Ops Engineer | Kimi | Free | Faculty Workload + Alumni CRM | 5 |
| AI/Automation Engineer | Manus | **Premium** | Placement Cell + AI Features + Deployment | 1–2 long sessions |
| Integration Lead | You / strongest teammate | — | Merges all modules, resolves conflicts, final polish | Ongoing |

### Free-tier vs premium approach
Free-tier tools (Claude, ChatGPT, Kimi) lose context between sessions, so their briefs are broken into small, single-purpose sessions (4-5 per module) — each session builds one piece, ends with a git commit, and the next session opens with a short recap prompt (see `PROGRESS.md`). Premium tools (Gemini, Manus) can hold longer context, so their briefs stay as single comprehensive prompts — but still commit code frequently rather than in one giant dump at the end.

## 3. System Architecture

```
                        ┌─────────────────────┐
                        │   React + TS SPA     │
                        │  (Vercel hosting)    │
                        └──────────┬───────────┘
                                   │ REST API (JWT auth)
                        ┌──────────▼───────────┐
                        │  Node.js/Express API  │
                        │   (Render hosting)    │
                        └──────────┬───────────┘
              ┌────────────────────┼────────────────────┐
      ┌───────▼──────┐    ┌────────▼────────┐   ┌────────▼────────┐
      │ PostgreSQL   │    │  Redis (Upstash) │   │  Cloudinary     │
      │ (Neon/Supabase)│  │  sessions/cache  │   │  file storage   │
      └──────────────┘    └─────────────────┘   └─────────────────┘
                                   │
                        ┌──────────▼───────────┐
                        │  Groq/Gemini API      │
                        │  (AI features)        │
                        └───────────────────────┘
```

## 4. Tech Stack (all free tier)

| Layer | Choice | Free Tier Limit |
|---|---|---|
| Frontend | React + TypeScript + Tailwind + shadcn/ui | Unlimited (Vercel) |
| Backend | Node.js + Express + TypeScript | 750 hrs/mo (Render) |
| Database | PostgreSQL via Neon | 0.5GB storage |
| Cache/Session | Redis via Upstash | 10k commands/day |
| File Storage | Cloudinary | 25GB storage |
| Auth | JWT + bcrypt (self-rolled) | Free forever |
| Email | Resend | 3000 emails/mo |
| AI | Groq (Llama 3.3) or Gemini API | Generous free tier |
| Charts | Recharts | Free |
| Deployment | Vercel (frontend) + Render (backend) | Free |
| Repo/CI | GitHub + GitHub Actions | Free for public/student repos |

## 5. Repository Structure (single monorepo — critical for merging 5 people's work)

```
campusos/
├── apps/
│   ├── web/                 # React frontend (all modules live here as feature folders)
│   │   └── src/
│   │       ├── modules/
│   │       │   ├── admissions/
│   │       │   ├── academics/
│   │       │   ├── faculty-alumni/
│   │       │   └── placements/
│   │       ├── shared/       # design system, owned by Foundation
│   │       └── lib/
│   └── api/                  # Express backend
│       └── src/
│           ├── modules/      # same folder names as frontend
│           ├── shared/       # auth, middleware, DB client
│           └── db/
├── packages/
│   └── shared-types/         # TypeScript types shared frontend/backend
└── docs/                     # all the .md files from this planning
```

**Rule: every module gets its own folder under `modules/`. Nobody touches another module's folder or `shared/` without the Integration Lead's sign-off.**

## 6. Timeline (26 weeks)

| Weeks | Phase | Milestone |
|---|---|---|
| 1–3 | Foundation Sprint | Auth, DB schema, design system, API skeleton live. Everyone else blocked until this ships basics. |
| 4–5 | Kickoff parallel work | All 4 feature modules start against Foundation's API contracts |
| 6–12 | Core build | Each module builds CRUD + business logic independently |
| 13–14 | Mid-review | Integration Lead merges all branches, smoke test end-to-end |
| 15–19 | Feature completion | AI features, notifications, polish, edge cases |
| 20–21 | Integration Week | Full merge, cross-module testing, bug bash |
| 22–23 | UI polish pass | Design consistency, animations, responsive check |
| 24 | Deployment | Production deploy, load testing |
| 25 | Demo prep | Seed data, demo script, PPT build |
| 26 | Buffer + Presentation | Final rehearsal, submission |

## 7. Order of Operations
1. Read `01_FOUNDATION_MODULE_BRIEF.md` first — nothing else can start until Auth + DB schema + API contract are defined (Weeks 1–3). Work through its 4 sessions on Claude, committing after each.
2. Once Foundation's handoff checklist is complete (shared-types, API URL, test accounts, design system link), fill in the `[PASTE: ...]` placeholders in the other 4 briefs with real values.
3. Hand off `02_ADMISSIONS_CRM_BRIEF.md` (ChatGPT), `03_ACADEMIC_PORTAL_BRIEF.md` (Gemini), `04_FACULTY_ALUMNI_BRIEF.md` (Kimi), `05_PLACEMENT_AI_BRIEF.md` (Manus) — all 4 can now run in parallel.
4. For free-tier modules (Admissions, Faculty+Alumni), work through the numbered sessions in order — one session per sitting, commit at the end of each, log progress in `PROGRESS.md`.
5. For premium modules (Academic Portal, Placement), build in fewer, longer sessions — still commit frequently.
6. `07_INTEGRATION_DEPLOYMENT_GUIDE.md` is used continuously by whoever merges code — not just at the end.
7. `06_UI_DESIGN_SYSTEM.md` must be shared with every module owner before they write a single component.
8. `PROGRESS.md` gets a new line after every session, on every module — this is what makes resuming a free-tier tool painless.
9. `08_PPT_PRESENTATION_STRUCTURE.md` is used in the final two weeks.

## 8. Success Criteria (what makes this "look Fortune 500")
- Consistent design system across all modules (not 5 different UI styles stitched together)
- Real RBAC (admin/faculty/student/recruiter see different things)
- Audit logging on sensitive actions
- Empty states, loading states, error states everywhere (not just happy path)
- One working AI feature that's genuinely useful, not a gimmick
- Deployed, working URL — not just localhost screenshots
