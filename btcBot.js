// Simulação BTC Bot
setInterval(() => {
  const lucro = (Math.random() * 50 - 25).toFixed(2); // ganho ou perda
  const preco = (30000 + Math.random() * 5000).toFixed(2); // preço simulado
  const texto = `Preço BTC: $${preco} | Lucro: ${lucro >= 0 ? "+" : ""}${lucro}%`;

  document.getElementById("btc-output").innerText = texto;
  localStorage.setItem("btc-output", texto);
}, 2000);

// Recupera último valor salvo
document.getElementById("btc-output").innerText = localStorage.getItem("btc-output") || "Aguardando dados...";
