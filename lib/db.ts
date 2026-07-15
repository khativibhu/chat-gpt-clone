import {PrismaPg} from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";


/*
const adapter = new PrismaPg({connectionString: process.env.DATABASE_URL});
export const prisma = new PrismaClient({adapter});  //we initialized Prisma Client. Now, using this prisma object, we have power of prisma and we can talk to database.

//Because next.js works on edge runtime. So, we will use singleton pattern, so, that we dont want to reintialise new prisma client everytime.
*/

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function createPrismaClient() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  
  const adapter = new PrismaPg({ connectionString: url });
  return new PrismaClient({ adapter });
}


export const prisma = globalForPrisma.prisma ?? createPrismaClient();


if(process.env.NODE_ENV !== "production"){
    globalForPrisma.prisma = prisma;
}