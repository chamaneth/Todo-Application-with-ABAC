import { PrismaClient } from "@prisma/client";

// This part looks a bit weird, but it's just a "global variable" 
// to make sure we only ever have ONE connection to your DB.
const globalForPrisma = global as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma || new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;