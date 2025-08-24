// bots/cripto/solBot.js
const solWorker = new Worker("/workers/solWorker.js");
const solOutput = document.getElementById("sol-output");

solWorker.onmessage = (e) => {
  const { tick, price, profit } = e.data;
  solOutput.innerHTML = `
    <p><b>Último Tick:</b> ${tick}</p>
    <p><b>Preço SOL:</b> $${price}</p>
    <p><b>Lucro:</b> $${profit}</p>
  `;
};
