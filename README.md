This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Database setup

Use Node.js 24 LTS or Node.js 22.18 and later in the 22.x line. Run `npm ci` with dev dependencies to install the Prisma 7 CLI and generate Prisma Client. Client generation and schema validation work without a database connection.

Copy `.env.example` to `.env.local` and fill in both connection strings from the same Neon development branch and database.

- `DATABASE_URL` is the pooled connection for server-side app queries through the Prisma PostgreSQL adapter.
- `DIRECT_URL` is the unpooled connection that `prisma.config.ts` passes to Prisma Migrate.

Apply and check the versioned migrations on your development branch.

```bash
npx prisma migrate dev
npx prisma migrate status
```

Run `npm run db:test` to check the app's pooled database connection and display the system item types, demo account, collections, and items. The script loads `.env.local` and `.env` and uses read-only Prisma queries. If the demo account is missing, run `npx prisma db seed -- --demo` against your development database.

Run `npm run db:studio` to browse the Neon development database in your browser. Prisma Studio uses the direct connection from `prisma.config.ts` and serves the interface locally.

When changing the schema, use `npx prisma migrate dev --name describe_change` to create a migration, then run `npx prisma generate` to refresh the client. Prisma 7 treats client generation as a separate command.

Configure the same two variables for the separate production branch in your deployment environment. Run `npx prisma migrate deploy` before starting the app in production.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
