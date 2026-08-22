# Module 1: Foundation & Platform — Brief for Claude (Free Tier)

## Owner: Claude | Timeline: Weeks 1–3 | Tier: Free — broken into 4 sessions

## Why This Module Blocks Everything Else
Every other module depends on: how login works, what the database looks like, what the API responses look like, and what UI components exist. Get this wrong and all 4 other modules build on sand.

## Session Plan

### Session 1: Repo skeleton + DB schema
**Goal:** monorepo structure + PostgreSQL schema, nothing else.

```
I'm building the Foundation module for a college ERP/CRM platform called
CampusOS. Tech stack: React + TypeScript + Tailwind + shadcn/ui (frontend),
Node.js + Express + TypeScript (backend), PostgreSQL via Neon, Redis via
Upstash, JWT auth.

Today's task ONLY: set up the project skeleton and database schema.

1. A monorepo structure (npm workspaces) with apps/web, apps/api,
   packages/shared-types — give me the folder tree and root package.json
2. PostgreSQL schema (Prisma schema preferred) for: users, roles,
   audit_logs, notifications — with role-based access in mind (admin,
   faculty, student, recruiter, alumni)
3. .env.example files for both apps

Don't build auth or UI yet — just the skeleton and schema. Give me every
file to create, in order.
```

**End of session:** `git init`, commit, push. Update `PROGRESS.md`.

### Session 2: Auth system
**Goal:** JWT auth end-to-end, nothing else.

```
Continuing the Foundation module for CampusOS. Repo skeleton and DB schema
already exist (Prisma schema for users/roles/audit_logs/notifications).

Current file structure:
[paste output of `ls -R apps/api/src`]

Today's task ONLY: full JWT auth flow.
1. Register, login, refresh token, logout endpoints
2. bcrypt password hashing
3. Password reset flow via email (Resend API)
4. Role-based middleware (requireRole(['admin', 'faculty']))
5. Rate limiting on login endpoint

Match the existing Prisma schema exactly. Give me every file to create/edit.
```

**End of session:** test register→login→protected route manually. Commit, push, update `PROGRESS.md`.

### Session 3: API contract + shared types
**Goal:** the contract every other module will build against.

```
Continuing the Foundation module for CampusOS. Auth is working (JWT,
register/login/refresh/logout, role middleware).

Today's task ONLY: publish the API contract for the rest of the team.
1. Set up packages/shared-types with TypeScript types for every existing
   endpoint's request/response shape
2. Define a shared response envelope: { success, data, error, meta }
3. Write an openapi.yaml OR a well-commented types file documenting every
   endpoint (auth endpoints + placeholders for what other modules will add)

This will be copy-pasted into 4 other AI tools building separate modules,
so make it self-explanatory with comments.
```

**End of session:** commit, push, update `PROGRESS.md`. This is the file you'll paste into the other 4 briefs' `[PASTE: ...]` placeholders.

### Session 4: Design system
**Goal:** shared components + role-aware app shell.

```
Continuing the Foundation module for CampusOS. Auth and API contract are
done. Reference this design system spec exactly:
[paste contents of 06_UI_DESIGN_SYSTEM.md]

Today's task ONLY: build the shared React component library and app shell.
1. Button, Input, Card, Table, Modal, Sidebar, Navbar, Badge, Toast,
   LoadingSkeleton, EmptyState — in apps/web/src/shared/components/
2. A role-aware app shell layout (sidebar menu items change based on
   logged-in user's role)
3. A /design-system demo page rendering every component so teammates can
   see them without hunting through code

Use Tailwind + shadcn/ui, lucide-react for icons, Inter font.
```

**End of session:** commit, push, update `PROGRESS.md`.

## Definition of Done
- [ ] A teammate can `git clone`, `npm install`, `npm run dev`, and see a working login page hitting a real backend
- [ ] JWT auth works end-to-end
- [ ] `/design-system` demo page shows all shared components
- [ ] `shared-types` package is published and importable
- [ ] Audit log writes automatically on login, role changes, deletions

## Handoff Checklist (give this to the other 4 module owners once done)
1. The `shared-types` package location and an import example
2. The API base URL and how auth headers work
3. Test account credentials for each role
4. Link/path to the `/design-system` demo page
5. The `apps/web/src/modules/` folder convention
