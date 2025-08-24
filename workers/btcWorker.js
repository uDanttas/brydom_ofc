// /workers/btcWorker.js
let running = false;
let timer = null;
let saldo = 1000;
let intervalMs = 3000;

function loop() {
  if (!running) return;
  const lucro = Math.floor(Math.random() * 50); // 0..49
  saldo += lucro;
  postMessage({ bot: "BTC", saldo, lucro, time: new Date().toLocaleTimeString() });
  timer = setTimeout(loop, intervalMs);
}

self.onmessage = (e) => {
  const { cmd, saldo: initSaldo, intervalMs: ms } = e.data || {};
  if (typeof initSaldo === "number") saldo = initSaldo;
  if (typeof ms === "number") intervalMs = ms;

  if (cmd === "START") {
    if (!running) {
      running = true;
      loop();
    }
  } else if (cmd === "STOP") {
    running = false;
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }
};
