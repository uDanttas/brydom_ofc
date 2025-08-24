// workers/roletaWorker.js
let saldo = 1000; // saldo inicial do bot
let profit = 0;

setInterval(() => {
  // aposta fictícia de 10
  const aposta = 10;
  const ganhou = Math.random() > 0.48; // 48% chance

  if (ganhou) {
    saldo += aposta;
    profit += aposta;
  } else {
    saldo -= aposta;
    profit -= aposta;
  }

  postMessage({
    tick: new Date().toLocaleTimeString(),
    saldo: saldo.toFixed(2),
    profit: profit.toFixed(2),
    resultado: ganhou ? "Vitória" : "Derrota"
  });
}, 2000);
