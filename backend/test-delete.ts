import { PrismaClient } from './generated/prisma/client';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import { createClient } from '@libsql/client';

const libsql = createClient({ url: 'file:./prisma/dev.db' });
const adapter = new PrismaLibSql(libsql);
const prisma = new PrismaClient({ adapter });

async function main() {
  try {
    // Try deleting user 2
    await prisma.user.delete({ where: { id: 'be19c374-ff28-4070-9720-7080ffdf52c7' } });
    console.log('User 2 deleted successfully');
  } catch (err: any) {
    console.error('Error:', err.message);
    if (err.code) console.error('Code:', err.code);
    if (err.meta) console.error('Meta:', JSON.stringify(err.meta));
  }
  
  try {
    // Try deleting user 1
    await prisma.user.delete({ where: { id: 'e34ce2f0-d820-474f-b6ab-576be271b4d3' } });
    console.log('User 1 deleted successfully');
  } catch (err: any) {
    console.error('Error:', err.message);
    if (err.code) console.error('Code:', err.code);
    if (err.meta) console.error('Meta:', JSON.stringify(err.meta));
  }
}

main().catch(console.error);
