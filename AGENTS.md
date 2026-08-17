<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# website-desa — Kalender Digital Desa

Next.js 16.2.10 · React 19.2.4 · TypeScript 5 · Tailwind CSS 4 · Bun
Dep also includes `postgres` (postgres.js) — the DB driver for self-hosted PostgreSQL (news storage). No Vercel/Neon/Blob.

## Commands

| Command | What it runs |
|---------|-------------|
| `bun dev` | next dev |
| `bun run build` | next build |
| `bun run lint` | eslint (flat config, `eslint.config.mjs`) |
| `bun run db:setup` | create `news` table in Postgres + seed defaults (`db/seed.ts`) |

No test runner, no typecheck script, no codegen. Self-hosted deployment: `bun run build` then `bunx pm2 start ecosystem.config.js` (or `bun start`).

## Architecture

- **`src/app/`** — App Router: `/` (calendar), `/profil-desa`, `/sejarah-desa`, `/berita-desa`, `/berita-desa/[slug]`, `/login`. Also `sitemap.ts` / `robots.ts` (use `NEXT_PUBLIC_SITE_URL`, default `https://website-desa.vercel.app`).
- **`src/app/api/`** — Route handlers: `GET /api/events`, `GET+POST /api/news`, `POST /api/auth/login`, `POST /api/auth/logout`.
- **`src/components/`** — Client components. `app-provider.tsx` is the root context: holds `profile`, `history`, `events`, `news` state, localStorage persistence, and a 30s polling loop (+ re-sync on tab focus/visibility) that fetches `/api/events` and `/api/news`. `news-editor.tsx` renders only when `isAdmin`.
- **`src/lib/`** — Pure logic. `village-data.ts` = types, defaults, helpers. `village-news.ts` = news types + hardcoded fallback articles. `news-db.ts` = Postgres layer via `postgres` (postgres.js), env-guarded. `auth.ts` = cookie name constant. **`events-source.ts` (CSV parsing) and `fetchVillageEvents()` (in `village-data.ts`) are dead code** — nothing imports them.
- All imports use `@/` alias → `./src/`.

## Data model

- **Events**: client polls `GET /api/events` → fetches `APPS_SCRIPT_EVENTS_URL` (a Google Apps Script endpoint returning a JSON array), then falls back to localStorage key `website-desa-events`, then `defaultVillageEvents`. No DB. `GOOGLE_SHEET_CSV_URL` and `events-source.ts` are legacy/unused.
- **Profile & History**: localStorage only (keys `website-desa-profile`, `website-desa-history`). Editable in-browser by admin, lost on cache clear.
- **News**: `GET /api/news` / `POST /api/news` read & write the `news` table in self-hosted Postgres via `src/lib/news-db.ts` (admin-only POST, cookie-checked). Requires `DATABASE_URL` (postgres.js, TCP); without it GET returns `{news: null}` and the app silently uses hardcoded `villageNews` + localStorage key `website-desa-news`. `updateNews()` POSTs on every edit and surfaces sync success/failure to the UI. DB schema lives in `db/schema.sql`; `bun run db:setup` creates the table + seeds defaults. admin `.env`/`.env.local` are git-ignored — create them on the VPS manually.
- **Admin auth**: cookie `website-desa-admin=1` (httpOnly, 7-day). Credentials come from `ADMIN_USERNAME` / `ADMIN_PASSWORD` env vars (not hardcoded); username is lowercased before compare. If either var is unset, login always fails.

## Environment

Copy `.env.example`. Caveats:
- The events API actually reads `APPS_SCRIPT_EVENTS_URL`, which is **missing from `.env.example`** — add it or events fall back to defaults.
- `.env.example` still lists legacy `GOOGLE_SHEET_CSV_URL`; nothing in the live path uses it.
- `ADMIN_USERNAME` / `ADMIN_PASSWORD` / `DATABASE_URL` gate admin login and news sync.
- `.env` / `.env.local` are git-ignored.

## Style

- Tailwind CSS v4 (`@import "tailwindcss"`, no `tailwind.config`). Use `@theme inline` / `@variant` — the v4 API differs significantly from v3.
- Design tokens defined in `globals.css` `@theme inline`: `primary`, `secondary`, `surface`, `on-*` text colors, `border`/`border-light`, `font-serif`/`font-sans`.
- Light theme only. `"use client"` on interactive components only (server components elsewhere).
- Indonesian language throughout UI.
- `whitespace-pre-line` on multi-line text content.
