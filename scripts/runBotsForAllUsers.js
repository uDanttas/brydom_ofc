// scripts/runBotsForAllUsers.js
import { PrismaClient } from '@prisma/client';
import { runBotsForAllUsers } from './bots.js';

const prisma = new PrismaClient();

async function main() {
  const users = await prisma.user.findMany({ select: { id: true } });
  if (users.length === 0) {
    console.log('Nenhum usuário encontrado.');
    return;
  }

  await runBotsForAllUsers(users.map(u => u.id), 5);
  console.log('Bots de todos os usuários executados!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
