// bots/cripto/ethBot.js
const ethWorker = new Worker("/workers/ethWorker.js");
const ethOutput = document.getElementById("eth-output");

ethWorker.onmessage = (e) => {
  const { tick, price, profit } = e.data;
  ethOutput.innerHTML = `
    <p><b>Último Tick:</b> ${tick}</p>
    <p><b>Preço ETH:</b> $${price}</p>
    <p><b>Lucro:</b> $${profit}</p>
  `;
};
