// workers/ethWorker.js
let price = 3500; // preço inicial ETH
let profit = 0;

setInterval(() => {
  // simula pequenas variações no preço
  const delta = (Math.random() - 0.5) * 20;
  price += delta;

  // simula lucro/perda
  const profitDelta = (Math.random() - 0.5) * 5;
  profit += profitDelta;

  postMessage({
    tick: new Date().toLocaleTimeString(),
    price: price.toFixed(2),
    profit: profit.toFixed(2)
  });
}, 1200);
