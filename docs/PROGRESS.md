# CampusOS — Progress Log

Update this after every single session, on every module. This is your source of truth — not chat history, since free-tier tools lose context between sessions.

**Format:** `[Module] Session N — date — what got done — what's next`

## How to use this file
1. Before starting a session on a free-tier tool (Claude/ChatGPT/Kimi), copy your module's most recent 2-3 lines from here into the "session recap" prompt (template below).
2. After the session, add a new line summarizing what shipped.
3. Commit this file to git alongside your code changes — same commit, so progress and code never drift apart.

---

## Session Recap Prompt (paste this at the start of every resumed session)

```
Continuing the [MODULE NAME] module for CampusOS (college ERP/CRM platform).
Tech stack: React + TS + Tailwind + shadcn/ui, Node.js + Express + TS, PostgreSQL.

Progress so far:
[paste your last 2-3 log lines from PROGRESS.md]

Current file structure:
[paste output of `ls -R apps/web/src/modules/<yourmodule> apps/api/src/modules/<yourmodule>`]

Design system reference: [paste 1-2 component examples if the tool needs a reminder]

Today's task: [paste the specific session goal from your module brief]

Build only this piece, matching the existing code style and design system.
```

---

## Log

### Foundation (Claude)
- Session 1 — [23-Aug] — [Started] — Goal: DB schema + auth backend
### Foundation (Claude)
- Session 1 — Aug 23 — repo skeleton (npm workspaces: apps/web, apps/api, packages/shared-types) + Prisma schema (User, Role, UserRole, AuditLog, Notification) migrated to Neon, verified in Prisma Studio — Goal next: JWT auth flow
- Session 2 — Aug 23 — JWT auth flow complete (register/login/refresh/logout endpoints, bcrypt hashing, password reset via Resend, role-based middleware, rate limiting on login), tested end-to-end, secrets rotated post-build — Goal next: API contract + shared-types package
- Session 3 — [date] — API contract published (shared-types package with auth endpoint types, response envelope, endpoint documentation) — Goal next: design system + shared UI components
- Session 4 — [date] — Shared component library (11 components: Button, Input, Card, Table, Modal, Sidebar, Navbar, Badge, Toast, LoadingSkeleton, EmptyState), role-aware AppShell, /design-system demo page — FOUNDATION MODULE COMPLETE

### Admissions CRM (ChatGPT)
- Session 1 — [date] — [not started] — Goal: DB schema + backend routes

### Academic Portal (Gemini)
- Session 1 — [date] — [not started] — Goal: full module (premium, longer sessions OK)

### Faculty + Alumni (Kimi)
- Session 1 — [date] — [not started] — Goal: DB schema + backend routes (Part A: Faculty)

### Placement + AI + Deployment (Manus)
- Session 1 — [date] — [not started] — Goal: full module (premium, longer sessions OK)
