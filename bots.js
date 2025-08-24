// Objeto para armazenar workers e saldos
const bots = {
  BTC: { worker: null, saldo: 1000 },
  ETH: { worker: null, saldo: 1000 },
  SOL: { worker: null, saldo: 1000 },
  ROULETTE: { worker: null, saldo: 1000 }
};

// Função para iniciar um bot
function startBot(botName) {
  if (bots[botName].worker) return; // já está rodando

  let workerFile = '';
  switch(botName) {
    case 'BTC': workerFile = 'workers/btcWorker.js'; break;
    case 'ETH': workerFile = 'workers/ethWorker.js'; break;
    case 'SOL': workerFile = 'workers/solWorker.js'; break;
    case 'ROULETTE': workerFile = 'workers/rouletteWorker.js'; break;
  }

  bots[botName].worker = new Worker(workerFile);
  bots[botName].worker.postMessage({ saldo: bots[botName].saldo });

  bots[botName].worker.onmessage = function(e) {
    bots[botName].saldo = e.data.saldo;
    document.getElementById(botName.toLowerCase() + '-saldo').textContent = `Saldo: ${e.data.saldo}`;
    document.getElementById(botName.toLowerCase() + '-lucro').textContent = `Lucro: ${e.data.lucro}`;
  };
}

// Função para parar um bot
function stopBot(botName) {
  if (bots[botName].worker) {
    bots[botName].worker.terminate();
    bots[botName].worker = null;
  }
}
