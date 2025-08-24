// bots/roleta/roletaBot.js
const roletaWorker = new Worker("/workers/roletaWorker.js");
const roletaOutput = document.getElementById("roleta-output");

roletaWorker.onmessage = (e) => {
  const { tick, saldo, profit, resultado } = e.data;
  roletaOutput.innerHTML = `
    <p><b>Último Tick:</b> ${tick}</p>
    <p><b>Resultado:</b> ${resultado}</p>
    <p><b>Saldo:</b> R$${saldo}</p>
    <p><b>Lucro:</b> R$${profit}</p>
  `;
};
