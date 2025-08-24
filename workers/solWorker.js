// workers/solWorker.js
let price = 150; // preço inicial SOL
let profit = 0;

setInterval(() => {
  const delta = (Math.random() - 0.5) * 5;
  price += delta;

  const profitDelta = (Math.random() - 0.5) * 2;
  profit += profitDelta;

  postMessage({
    tick: new Date().toLocaleTimeString(),
    price: price.toFixed(2),
    profit: profit.toFixed(2)
  });
}, 1200);
