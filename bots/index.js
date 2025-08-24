import { spawn } from "child_process";
import chalk from "chalk";

const bots = [
  { name: "btcBot", file: "./bots/btcBot.js" },
  { name: "ethBot", file: "./bots/ethBot.js" },
  { name: "solBot", file: "./bots/solBot.js" },
  { name: "roletaBot", file: "./bots/roletaBot.js" },
];

console.log(chalk.magenta("🚀 Iniciando todos os bots...\n"));

bots.forEach(bot => {
  const processo = spawn("node", [bot.file], { stdio: "inherit" });

  processo.on("close", code => {
    console.log(chalk.red(`❌ ${bot.name} parou com código ${code}`));
  });
});
