// Connects straight to MongoDB. (Prisma Accelerate was retired, so no edge client or
// withAccelerate extension: DATABASE_URL must be the mongodb+srv:// connection string.)
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// One client per server instance, reused across requests and hot reloads.
const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "production" ? ["error"] : ["warn", "error"],
  });

globalForPrisma.prisma = prisma;

export default prisma;
