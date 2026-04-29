import { PrismaClient } from '@prisma/client';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// In Next.js, we need to initialize Prisma Client this way to prevent multiple instances
// in development mode due to hot reloading.
export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter: new PrismaBetterSqlite3({ url: 'dev.db' }),
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
