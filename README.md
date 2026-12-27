# Syntax Studio

Syntax Studio is a calm, hands-on JavaScript learning experience for beginners and early intermediate learners. This MVP includes a structured curriculum, browser-only code runner, exercise feedback, local progress, course catalog, dashboard, and profile views.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Demo mode is the default and does not need a database or credentials. Progress is stored in the browser's local storage.

## Optional persistence

Copy `.env.example` to `.env`, set `DATABASE_URL`, then run:

```bash
npx prisma migrate dev --name init
npx prisma db seed
```

The UI intentionally remains usable without PostgreSQL. Auth.js and Prisma are represented by the documented environment boundary for the next increment; demo mode is the complete local MVP path.

## Checks

```bash
npm run typecheck
npm run lint
npm test
```

## Deploy to Cloudflare Pages

This MVP uses Next.js static export. Set the Cloudflare Pages framework preset to **Next.js (Static HTML Export)**, the build command to `npx next build`, and the build output directory to `out`. Do not use `.next` as the output directory; it contains internal build cache files that Pages should not upload. The app's current pages use browser-local demo data and do not require a server runtime.

## Routes

- `/` — landing page
- `/courses` — course catalog with search and filters
- `/courses/foundations` — course overview and lesson sequence
- `/lesson/first-program` — interactive lesson and browser worker editor
- `/dashboard` — continue learning, progress, activity, and badges
- `/profile` — learner profile and progress summary

The browser runner has a strict timeout and is not a production-grade security sandbox. Learner code never runs on the server.
