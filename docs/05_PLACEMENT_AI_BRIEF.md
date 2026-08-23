# Module 5: Placement Cell + AI Features + Deployment — Brief for Manus

## Owner: Manus | Timeline: Weeks 4–21 (build weeks 4–14, AI + deploy weeks 15–21)
## Depends on: Foundation module's API contract + design system (wait for handoff)

## What This Module Does
Manages campus placement drives end-to-end, PLUS owns the AI differentiator features and final deployment orchestration (Manus's agentic strengths fit both jobs well).

## Part A: Placement Cell

### Features
- Company drive creation (admin/placement officer): company name, role, eligibility criteria (min CGPA, branch), deadline, package offered
- Student application: eligible students apply to open drives
- Application pipeline: Applied → Shortlisted → Interview → Selected → Rejected
- Interview scheduling with calendar slots
- Placement statistics dashboard: placement %, average package, company-wise breakdown, department-wise breakdown

### Tables
- `companies` (id, name, website, industry)
- `drives` (id, company_id, role, min_cgpa, eligible_departments, package_lpa, deadline)
- `applications` (id, drive_id, student_id, stage, resume_url, applied_at)
- `interview_slots` (id, drive_id, student_id, datetime, mode, status)

## Part B: AI Features (pick 2, don't overbuild)

### 1. Resume-to-Job Match Score
- When a student applies to a drive, use an LLM (Groq/Gemini API) to compare their resume text against the job description and return a match score + 2-3 line explanation
- Display as a badge on the application card

### 2. Campus FAQ Chatbot
- Simple RAG-style chatbot (or even just a well-prompted LLM with context injection) answering common questions: fee deadlines, placement eligibility, attendance rules
- Floating chat widget available across the whole app

### 3. (Stretch) Attendance Risk Flagging
- Simple rule-based or LLM-assisted flag for students trending toward attendance shortfall, surfaced to admin dashboard

## Part C: Deployment Orchestration (Weeks 20–24, coordinate with Integration Lead)
- Set up Vercel project for frontend, Render for backend
- Environment variable management across both
- Set up Neon PostgreSQL production instance + run migrations
- Set up Upstash Redis production instance
- Configure custom domain (if college allows) or use free subdomain
- Basic load testing (e.g., using `k6` free tier or Apache Bench) to confirm the app holds up under simulated concurrent users — this is a strong talking point for your presentation

## Definition of Done
- [ ] Drive creation + eligibility-based application flow works
- [ ] Application pipeline with stage tracking works
- [ ] Placement stats dashboard has at least 3 charts
- [ ] Resume match score feature works and displays sensibly
- [ ] FAQ chatbot answers at least 10 pre-seeded common questions accurately
- [ ] App is deployed and reachable via a public URL
- [ ] Load test results documented (even simple ones) for the PPT

## Prompt to Paste Into Manus

```
I'm building the Placement Cell + AI Features module for a college ERP/CRM
platform called CampusOS (part of a 5-module system built by a team, all
sharing one design system and backend conventions). You're also responsible
for final deployment orchestration once all modules are integrated.

Tech stack: React + TypeScript + Tailwind + shadcn/ui (frontend), Node.js +
Express + TypeScript (backend), PostgreSQL, JWT auth already handled elsewhere.
AI features should use Groq API (Llama 3.3) or Gemini API free tier.

[PASTE: your shared-types import example, API base URL, and 2-3 example design
system components here once Foundation hands them off]

Build:
1. A Placement Cell system: company drive creation with eligibility criteria
   (min CGPA, department), student application flow that checks eligibility
   automatically, an application pipeline (Applied/Shortlisted/Interview/
   Selected/Rejected), interview slot scheduling, and a placement statistics
   dashboard with charts (placement %, avg package, company/department breakdown)
2. An AI resume-to-job match feature: when a student applies, send their resume
   text + job description to an LLM and return a match score (0-100) with a
   short explanation, shown as a badge on their application
3. A campus FAQ chatbot (floating widget, usable app-wide) that answers common
   student questions using a well-structured system prompt with injected FAQ
   context (RAG-lite is fine, doesn't need a vector DB for this scale)
4. Database schema (Prisma or SQL) for companies, drives, applications,
   interview_slots

Also prepare a deployment plan: Vercel for frontend, Render for backend, Neon
for PostgreSQL, Upstash for Redis, with environment variable checklists for
each. Include a simple load-testing script (k6 or similar) I can run before
the final presentation.

Match the existing design system's look and feel exactly. Give me the file
structure first, then build file by file, flag any API contract questions
for the Foundation team, and separately give me the deployment checklist as
its own document.
```

## Coordination Notes
- This module reads from Academic Portal's grade data (CGPA) for eligibility checks — confirm the exact endpoint/field name with Gemini's module before hardcoding
- Deployment work should not start until Integration Week (~Week 20) — build locally against a local Postgres instance until then
