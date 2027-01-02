# Current Feature

## Development Database Seed

Populate DevLib with its built-in item types and an optional demo library for development. [Seed data specification](features/seed-spec.md)

## Status

Completed. Seeded and verified on the configured Neon development database. Rerun behavior was verified on disposable PostgreSQL.

## Goals

- [x] Configure `npx prisma db seed` to install the seven shared system item types.
- [x] Use `npx prisma db seed -- --demo` on a development database to add the verified free demo user and the sample library. Store the demo password as a bcrypt hash with cost 12.
- [x] Verify that all 18 items belong to the demo user and the expected collections, and that rerunning the seed preserves the records.

## Demo collections

| Collection | Expected items |
| --- | --- |
| React Patterns | 3 TypeScript snippets |
| AI Workflows | 3 prompts |
| DevOps | 1 snippet, 1 command, 2 links |
| Terminal Commands | 4 commands |
| Design Resources | 4 links |

## Run the seed

Apply the existing Prisma migrations to your development database, then choose a command. [Prisma seeding documentation](https://www.prisma.io/docs/orm/v7/prisma-migrate/workflows/seeding)

| Command | Data added |
| --- | --- |
| `npx prisma db seed` | Seven shared system item types |
| `npx prisma db seed -- --demo` | System types and the demo library for `demo@devstash.io` |

Run `npm run db:test` to display the system item types and demo library from the configured database.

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

### 2027-01-02 — Development Database Seed

- Seeded seven system item types and an optional demo library with one account, five collections, and 18 items.
- Extended `npm run db:test` to display the seeded records and retry a timed-out read once. Verified both the npm and direct `tsx` commands against Neon.
- [Seed data specification](features/seed-spec.md)
