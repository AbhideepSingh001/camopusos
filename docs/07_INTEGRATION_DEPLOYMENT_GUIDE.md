# Integration & Deployment Guide

## Owner: Integration Lead (you, or your strongest teammate) — used continuously, critical in Weeks 20–24

## 1. Git Workflow (prevents 5 people's code from colliding)
- One GitHub repo, monorepo structure (see `00_MASTER_PLAN.md` section 5)
- Branch naming: `module/admissions`, `module/academics`, `module/faculty-alumni`, `module/placements`, `module/foundation`
- Each module owner works only inside their `apps/web/src/modules/<name>/` and `apps/api/src/modules/<name>/` folders
- Weekly merge to `main` — don't let branches diverge for more than 2 weeks, or merge conflicts become brutal
- Integration Lead reviews every PR for: design system compliance, no modification of other modules' folders, no hardcoded secrets

## 2. Weekly Integration Checklist
- [ ] Pull latest `main` into your module branch, resolve conflicts early
- [ ] Run the full app locally with all merged modules — click through each new feature
- [ ] Check no console errors introduced
- [ ] Confirm new DB migrations don't conflict with another module's migration

## 3. Environment Variables (consolidate into one `.env.example` at repo root)

```
# Database
DATABASE_URL=postgresql://...
# Redis
REDIS_URL=redis://...
# Auth
JWT_SECRET=
JWT_REFRESH_SECRET=
# Email
RESEND_API_KEY=
# File storage
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
# AI
GROQ_API_KEY=
# or GEMINI_API_KEY=
```

## 4. Deployment Steps

### Database (Neon)
1. Create free Neon project → get connection string
2. Run all modules' migrations in order (Foundation's first, always)
3. Seed with demo data (see section 6 below) before final presentation

### Redis (Upstash)
1. Create free Upstash Redis database → get connection URL
2. Used for session storage and any rate-limiting/caching

### Backend (Render)
1. Connect GitHub repo, set root directory to `apps/api`
2. Build command: `npm install && npm run build`
3. Start command: `npm run start`
4. Add all environment variables from section 3
5. Free tier note: service sleeps after 15 min inactivity — first request after sleep takes ~30s. **Ping it 10 minutes before your live demo** to warm it up, or use a free uptime pinger (e.g., UptimeRobot) to keep it awake during presentation week

### Frontend (Vercel)
1. Connect GitHub repo, set root directory to `apps/web`
2. Framework preset: Vite (or CRA, whichever you used)
3. Add `VITE_API_URL` pointing to your Render backend URL
4. Auto-deploys on push to `main`

### File Storage (Cloudinary)
1. Free account, get cloud name + API keys
2. Used by Admissions (documents), Academics (assignment files), Placements (resumes)

## 5. Load Testing (for your presentation credibility)
Simple k6 script to simulate concurrent users:

```js
import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
  vus: 20,          // 20 virtual users
  duration: '30s',
};

export default function () {
  http.get('https://your-backend.onrender.com/api/health');
  sleep(1);
}
```

Run with `k6 run loadtest.js` — document the results (requests/sec, response times) as a slide. Even modest numbers show you thought about performance.

## 6. Demo Data Seeding
Before presentation, seed the database with realistic demo data:
- 30-50 fake students, 10 faculty, 5 admins
- 15-20 admission leads across different pipeline stages
- 3-4 months of attendance/grade history
- 5-6 placement drives with applications at various stages
- A handful of alumni profiles, events, donations

Write one seed script per module, run them all via a single `npm run seed` command at repo root.

## 7. Pre-Demo Checklist
- [ ] Backend pinged and warm (not sleeping)
- [ ] Demo data seeded and looks realistic (not "Test User 1", "Test User 2")
- [ ] Test the full user journey once, end to end, morning of presentation
- [ ] Have a backup: screen recording of the working demo, in case live wifi fails
- [ ] Clear browser cache / use incognito for the actual demo to avoid stale state
