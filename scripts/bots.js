// scripts/bots.js
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

export async function runBot(userId, profit = 5) {
  try {
    const user = await prisma.user.update({
      where: { id: userId },
      data: { balance: { increment: profit } },
    });
    console.log(`Bot executado para ${user.name || user.id}. Lucro: R$${profit.toFixed(2)}`);
    return user;
  } catch (err) {
    console.error('Erro ao rodar bot:', err);
    throw err;
  }
}

export async function runBotsForAllUsers(userIds, profit = 5) {
  for (const id of userIds) {
    await runBot(id, profit);
  }
}
