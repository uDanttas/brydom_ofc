// === Importando bots simulados ===
import './btcBot.js';
import './ethBot.js';
import './solBot.js';
import './roletaBot.js';

// === Dados iniciais ===
let saldo = 0;
let bots = 0;

// Atualiza tela
function atualizarTela() {
  document.getElementById("saldo").innerText =
    "R$ " + saldo.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  
  document.getElementById("bots").innerText =
    bots > 0 ? `${bots} Bhacanna(s) ativo(s)` : "Nenhum bot ativo";
}

// Funções que precisam ser globais
window.ativarBot = function() {
  bots++;
  saldo += Math.floor(Math.random() * 500) + 100;
  atualizarTela();
  atualizarGrafico();
};

window.comprarBots = function() {
  alert("Em breve: compra de bots via PIX!");
};

window.sacar = function() {
  alert("Solicitação de saque enviada!");
};

// === Gráfico de lucros ===
const ctx = document.getElementById("graficoLucro").getContext("2d");
let dias = ["Dia 1"];
let lucros = [0];

const grafico = new Chart(ctx, {
  type: "line",
  data: {
    labels: dias,
    datasets: [{
      label: "Lucro Diário (R$)",
      data: lucros,
      borderColor: "#FFD700",
      borderWidth: 3,
      fill: false,
      tension: 0.3,
      pointBackgroundColor: "#FFA500",
      pointBorderColor: "#FFD700",
      pointRadius: 5
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#FFD700', font: { size: 14 } } }
    },
    scales: {
      x: { ticks: { color: '#FFD700' }, grid: { color: '#333' } },
      y: { ticks: { color: '#FFD700' }, grid: { color: '#333' } }
    }
  }
});

function atualizarGrafico() {
  dias.push(`Dia ${dias.length + 1}`);
  lucros.push(saldo);
  grafico.update();
}

// === Simulação de bots ===
function iniciarBot(nome) {
  console.log(`🔹 Bot ${nome} iniciado!`);
  let lucroBot = 0;

  setInterval(() => {
    const ganho = Math.floor(Math.random() * 100);
    lucroBot += ganho;
    saldo += ganho;
    atualizarTela();
    atualizarGrafico();
    console.log(`💰 [${nome}] Lucro atual: R$${lucroBot}`);
  }, 3000);
}

['btcBot','ethBot','solBot','roletaBot'].forEach(bot => iniciarBot(bot));

// Inicializa tela
atualizarTela();
