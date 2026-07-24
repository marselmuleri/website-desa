<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# website-desa — Kalender Digital Desa

Next.js 16.2.10 · React 19.2.4 · TypeScript 5 · Tailwind CSS 4 · Bun

## Commands

| Command | What it runs |
|---------|-------------|
| `bun dev` | next dev |
| `bun run build` | next build |
| `bun run lint` | eslint (flat config, `eslint.config.mjs`) |

No test runner, no typecheck script, no codegen.

## Architecture

- **`src/app/`** — App Router: `/` (calendar), `/profil-desa`, `/sejarah-desa`, `/login`
- **`src/app/api/`** — Route handlers: `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/events`
- **`src/components/`** — Client components. `app-provider.tsx` is the root context (state + localStorage persistence + server-side event fetch).
- **`src/lib/`** — Pure logic. `village-data.ts` = types, defaults, helpers. `events-source.ts` = CSV fetch & parse. `auth.ts` = cookie name constant.
- All imports use `@/` alias → `./src/`.

## Data model

- **Events** are fetched at runtime via `GET /api/events` → fetches `GOOGLE_SHEET_CSV_URL` env var, parses CSV, falls back to hardcoded defaults in `village-data.ts`. No database.
- **Profile & History** stored in `localStorage` only (keys: `website-desa-profile`, `website-desa-history`). Editable in-browser by admin, lost on cache clear.
- **Admin auth**: cookie `website-desa-admin=1` (httpOnly, 7-day expiry). Credentials hardcoded: `admin` / `desa123` in `village-data.ts`.

## Environment

Copy `.env.example` — three vars for Google Forms/Sheets integration. All public routes work without them (fallback defaults used).

## Style

- Tailwind CSS v4 (`@import "tailwindcss"`, no `tailwind.config`). Use `@theme inline` / `@variant` — the v4 API differs significantly from v3.
- Design tokens defined in `globals.css` `@theme inline`: `primary`, `secondary`, `surface`, `on-*` text colors, `border`/`border-light`, `font-serif`/`font-sans`.
- Light theme only. `"use client"` on interactive components only (server components elsewhere).
- Indonesian language throughout UI.
- `whitespace-pre-line` on multi-line text content.