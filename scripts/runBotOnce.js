// scripts/runBotOnce.js
import { PrismaClient } from '@prisma/client';
import { runBot } from './bots.js';

const prisma = new PrismaClient();

async function main() {
  const user = await prisma.user.findFirst();
  if (!user) {
    console.log('Nenhum usuário encontrado.');
    return;
  }

  await runBot(user.id, 10);
  console.log('Bot de teste executado!');
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
