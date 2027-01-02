import { parseArgs } from "node:util";

import { PrismaPg } from "@prisma/adapter-pg";
import { hash } from "bcryptjs";

import { Prisma, PrismaClient } from "../src/generated/prisma/client";
import { DEMO_EMAIL, demoCollections } from "./demo-data";

const systemTypes = [
  { slug: "snippet", icon: "Code", color: "#3b82f6", kind: "TEXT" },
  { slug: "prompt", icon: "Sparkles", color: "#8b5cf6", kind: "TEXT" },
  { slug: "command", icon: "Terminal", color: "#f97316", kind: "TEXT" },
  { slug: "note", icon: "StickyNote", color: "#fde047", kind: "TEXT" },
  { slug: "file", icon: "File", color: "#6b7280", kind: "FILE" },
  { slug: "image", icon: "Image", color: "#ec4899", kind: "FILE" },
  { slug: "link", icon: "Link", color: "#10b981", kind: "URL" },
] as const;

async function seedDemo(db: Prisma.TransactionClient, passwordHash: string) {
  await db.user.createMany({
    data: {
      email: DEMO_EMAIL,
      name: "Demo User",
      passwordHash,
      isPro: false,
      emailVerified: new Date(),
    },
    skipDuplicates: true,
  });
  const { id: userId } = await db.user.findUniqueOrThrow({ where: { email: DEMO_EMAIL } });

  const types = await db.itemType.findMany({
    where: { isSystem: true, userId: null },
    select: { id: true, slug: true, kind: true },
  });
  const typesBySlug = new Map(types.map((type) => [type.slug, type]));

  await db.collection.createMany({
    data: demoCollections.map(({ name, description }) => ({ userId, name, description })),
    skipDuplicates: true,
  });

  for (const { name, items } of demoCollections) {
    const collection = await db.collection.findUniqueOrThrow({
      where: { userId_name: { userId, name } },
      select: { id: true },
    });

    const records = items.map(({ key, type, ...fields }) => {
      const itemType = typesBySlug.get(type);
      if (!itemType) throw new Error(`Missing system item type ${type}.`);
      return {
        ...fields,
        id: `devlib:demo:${key}`,
        userId,
        itemTypeId: itemType.id,
        kind: itemType.kind,
      };
    });

    await db.item.createMany({ data: records, skipDuplicates: true });
    await db.itemCollection.createMany({
      data: records.map(({ id }) => ({ userId, itemId: id, collectionId: collection.id })),
      skipDuplicates: true,
    });
  }
}

async function main() {
  const { values } = parseArgs({ options: { demo: { type: "boolean", default: false } } });
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) throw new Error("DATABASE_URL is missing. Set it in .env or .env.local.");

  const passwordHash = values.demo ? await hash("12345678", 12) : undefined;
  const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 15_000 });
  const prisma = new PrismaClient({ adapter });

  try {
    await prisma.$transaction(
      async (db) => {
        await db.itemType.createMany({
          data: systemTypes.map((type) => ({ ...type, name: type.slug, isSystem: true })),
          skipDuplicates: true,
        });
        if (passwordHash) await seedDemo(db, passwordHash);
      },
      { maxWait: 15_000, timeout: 30_000 },
    );

    console.log("Seven system item types are available.");
    if (values.demo) console.log(`Demo library for ${DEMO_EMAIL} is available.`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  const code = error instanceof Prisma.PrismaClientKnownRequestError ? ` (${error.code})` : "";
  const detail = error instanceof Error && !(error instanceof Prisma.PrismaClientKnownRequestError)
    ? ` ${error.message}`
    : " Check DATABASE_URL and the applied migrations.";
  console.error(`Database seed failed${code}.${detail}`);
  process.exitCode = 1;
});
