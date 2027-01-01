# Current Feature

## Prisma 7 and Neon PostgreSQL Setup

Set up Prisma ORM with serverless Neon PostgreSQL for DevLib.

## Status

Completed

## Goals

- [x] Configure Prisma 7 with pooled `DATABASE_URL` for app queries and unpooled `DIRECT_URL` for migrations. Use separate Neon branches for development and production.
- [x] Define the initial Prisma schema from the project overview, including the NextAuth `Account`, `Session`, and `VerificationToken` models.
- [x] Add indexes and configure cascade deletes for dependent records.
- [x] Create the initial migration and verify `migrate dev`, `migrate deploy`, and `migrate status` on disposable PostgreSQL databases.
- [x] Apply `20270101085548_init` to the confirmed Neon development branch with `prisma migrate dev` and verify it with `prisma migrate status`.

## Notes

- [Database setup spec](features/database-spec.md) and [Prisma schema](../prisma/schema.prisma).
- Create a versioned Prisma migration for every schema change and apply the same migrations to production with `prisma migrate deploy`.
- Prisma reports the Neon development database is up to date. The live schema matches the local Prisma schema.

## History

<!-- Keep this updated. Earliest to latest -->

### 2026-12-29 — Initial Next.js and Tailwind CSS setup

- Scaffolded DevLib with the Next.js App Router, TypeScript, and Tailwind CSS v4.
- Pushed the scaffold commit (`996257c`) to `origin/main`.
- Verified the production build with `npm run build`. The starter page and asset cleanup is still local.

### 2026-12-31 — Dashboard UI Phase 1

- Built the dark-by-default `/dashboard` shell with shadcn/ui, display-only search and New Item controls, and Sidebar and Main placeholders.
- Verified with lint, a production build, and Chrome at 320, 390, 768, and 1440 px.
- [Dashboard UI Phase 1 spec](features/dashboard-phase-1-spec.md)

### 2026-12-31 — Dashboard UI Phase 2

- Built the dashboard sidebar in phase 2 of 3, with an icon to toggle the desktop sidebar and a drawer on mobile.
- Listed item types, favorite collections, and the three most recent collections. Added a user avatar area at the bottom.
- Linked item types and collections to read-only pages such as `/items/snippets` and imported the [mock data](../src/lib/mock-data.ts) directly.
- Verified with lint, a production build using Turbopack worker threads for the sandbox, and Chrome checks for navigation, responsiveness, and keyboard focus.
- [Dashboard UI Phase 2 spec](features/dashboard-phase-2-spec.md) and [dashboard reference screenshot](screenshots/dashboard-ui-main.png)

### 2026-12-31 — Dashboard UI Phase 3

- Built the main dashboard with four library stats, illustrated recent collections, pinned items, and up to ten recent items from the mock data.
- Linked cards to collection pages and individual rows in the existing item type pages.
- Verified with lint, a production build using Turbopack worker threads for the sandbox, and Chrome checks at widths from 320 to 1440 px.
- [Dashboard UI Phase 3 spec](features/dashboard-phase-3-spec.md)

### 2027-01-01 — Prisma 7 and Neon PostgreSQL Setup

- Configured Prisma 7.10.1 with pooled application queries and a direct Neon connection for Prisma Migrate.
- Added the initial schema and NextAuth models. Applied `20270101085548_init` to the Neon development branch and verified migration status and schema consistency.
- Added `npm run db:test` for a read-only application connection check and `npm run db:studio` to browse the development database locally.
- [Database setup spec](features/database-spec.md)
