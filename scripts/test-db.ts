import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

import { Prisma, PrismaClient } from "../src/generated/prisma/client";

config({ path: [".env.local", ".env"], quiet: true });

async function testDatabase() {
  const connectionString = process.env.DATABASE_URL;

  if (!connectionString) {
    console.error("DATABASE_URL is missing. Set it in .env or .env.local.");
    process.exitCode = 1;
    return;
  }

  const adapter = new PrismaPg({ connectionString, connectionTimeoutMillis: 15_000 });
  const prisma = new PrismaClient({ adapter });

  try {
    await prisma.item.findFirst({ select: { id: true } });
    console.log("Database connection and Item table check passed.");
  } finally {
    await prisma.$disconnect();
  }
}

testDatabase().catch((error: unknown) => {
  const code = error instanceof Prisma.PrismaClientKnownRequestError ? ` (${error.code})` : "";
  console.error(`Database check failed${code}. Check DATABASE_URL and the applied migrations.`);
  process.exitCode = 1;
});
