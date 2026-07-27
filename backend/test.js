import { PrismaClient } from './generated/prisma/client.js';

const prisma = new PrismaClient();
async function main() {
  const users = await prisma.user.findMany();
  console.log('Users:', users);
}
main().catch(console.error);
