import { getDefaultAutoSelectFamilyAttemptTimeout, setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";

import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

import { DEMO_EMAIL } from "../prisma/demo-data";
import { Prisma, PrismaClient } from "../src/generated/prisma/client";

config({ path: [".env.local", ".env"], quiet: true });

setDefaultAutoSelectFamilyAttemptTimeout(Math.max(getDefaultAutoSelectFamilyAttemptTimeout(), 1_500));

async function readDatabase(connectionString: string) {
  const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 15_000 });
  const prisma = new PrismaClient({ adapter });

  try {
    const types = await prisma.itemType.findMany({
      where: { isSystem: true, userId: null },
      orderBy: { slug: "asc" },
      select: { slug: true, icon: true, color: true, kind: true },
    });
    const demo = await prisma.user.findUnique({
      where: { email: DEMO_EMAIL },
      select: {
        name: true,
        email: true,
        emailVerified: true,
        isPro: true,
        collections: {
          orderBy: { name: "asc" },
          select: { name: true, description: true, _count: { select: { items: true } } },
        },
        items: {
          orderBy: [{ title: "asc" }, { id: "asc" }],
          select: {
            title: true,
            language: true,
            content: true,
            url: true,
            fileName: true,
            itemType: { select: { slug: true } },
            collectionItems: { select: { collection: { select: { name: true } } } },
          },
        },
      },
    });
    return { types, demo };
  } finally {
    await prisma.$disconnect();
  }
}

function isDatabaseTimeout(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError &&
    (error.code === "ETIMEDOUT" || error.code === "P1008");
}

async function testDatabase() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error("DATABASE_URL is missing. Set it in .env or .env.local.");
    process.exitCode = 1;
    return;
  }

  const { types, demo } = await readDatabase(connectionString).catch((error: unknown) => {
    if (!isDatabaseTimeout(error)) throw error;
    console.warn("Database read timed out. Retrying once.");
    return readDatabase(connectionString);
  });

  console.log(`Database connection passed. System item types (${types.length})`);
  console.table(types);

  if (!demo) {
    console.error(`Demo account ${DEMO_EMAIL} is missing. Run npx prisma db seed -- --demo on your development database.`);
    process.exitCode = 1;
    return;
  }

  const plan = demo.isPro ? "Pro" : "Free";
  const emailStatus = demo.emailVerified ? "email verified" : "email unverified";
  console.log(`\n${demo.name ?? "Demo account"} (${demo.email}) · ${plan} · ${emailStatus}`);
  console.log(`\nCollections (${demo.collections.length})`);
  console.table(demo.collections.map(({ name, description, _count }) => ({ name, description, items: _count.items })));

  console.log(`\nItems (${demo.items.length})`);
  for (const item of demo.items) {
    const collections = item.collectionItems.map(({ collection }) => collection.name).sort().join(", ");
    const details = [item.itemType.slug, item.language, collections].filter(Boolean).join(" · ");
    console.log(`\n${item.title} (${details})`);
    console.log(item.url ?? item.content ?? item.fileName ?? "No content");
  }
}

testDatabase().catch((error: unknown) => {
  const code = error instanceof Prisma.PrismaClientKnownRequestError ? ` (${error.code})` : "";
  const message = isDatabaseTimeout(error)
    ? "The database read timed out after two attempts. Check connectivity to your Neon endpoint."
    : "Check DATABASE_URL and the applied migrations.";
  console.error(`Database check failed${code}. ${message}`);
  process.exitCode = 1;
});
