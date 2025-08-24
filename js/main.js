// === Dados iniciais do cliente ===
let saldo = parseFloat(localStorage.getItem('saldo') || 0);
let bots = parseInt(localStorage.getItem('bots') || 0);
let lucroDiario = parseFloat(localStorage.getItem('lucroDiario') || 0);

// === Atualiza elementos na tela ===
function atualizarTela() {
  const saldoEl = document.getElementById("saldo");
  const botsEl = document.getElementById("bots");
  const lucroEl = document.getElementById("lucro");

  if (saldoEl) {
    saldoEl.innerText = "R$ " + saldo.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  }

  if (botsEl) {
    botsEl.innerText = bots > 0 ? `${bots} Bhacanna(s) ativo(s)` : "Nenhum bot ativo";
  }

  if (lucroEl) {
    lucroEl.innerText = "R$ " + lucroDiario.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
  }

  // Salvar no localStorage
  localStorage.setItem('saldo', saldo);
  localStorage.setItem('bots', bots);
  localStorage.setItem('lucroDiario', lucroDiario);
}

// === Funções de interação ===

// Ativar um bot (adiciona lucro e atualiza gráfico)
function ativarBot() {
  bots++;
  const lucroGerado = Math.floor(Math.random() * 100) + 50; // lucro aleatório 50~150
  saldo += lucroGerado;
  lucroDiario += lucroGerado;
  atualizarTela();
  atualizarGrafico();
  animarBot();
}

// Comprar bots (simulação)
function comprarBots() {
  alert("Em breve: compra de bots via PIX!");
}

// Sacar saldo (simulação)
function sacar() {
  alert("Solicitação de saque enviada!");
}

// === Animação de bot ativo (barra de progresso) ===
function animarBot() {
  const container = document.querySelector('.bot-container');
  if (!container) return;

  const div = document.createElement('div');
  div.className = 'bot-card ativo';
  div.innerHTML = `
    <h4>Bhacanna Bot</h4>
    <p>Status: <span class="status ativo">Trabalhando</span></p>
    <p>Lucro: R$ ${Math.floor(Math.random() * 100 + 50)}</p>
    <div class="progresso-lucro">
      <div class="preenchimento" style="width: 0%;"></div>
    </div>
  `;
  container.appendChild(div);

  const preenchimento = div.querySelector('.preenchimento');
  let largura = 0;
  const intervalo = setInterval(() => {
    largura += 2; // velocidade da barra
    if (largura >= 100) {
      largura = 0; // reinicia animação
    }
    preenchimento.style.width = largura + '%';
  }, 100);
}

// === Configuração do gráfico de lucros ===
const ctx = document.getElementById("graficoLucro")?.getContext("2d");

let dias = ["Dia 1"];
let lucros = [lucroDiario];

const grafico = ctx ? new Chart(ctx, {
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
}) : null;

// Atualiza o gráfico com o lucro diário atual
function atualizarGrafico() {
  if (!grafico) return;
  dias.push(`Dia ${dias.length + 1}`);
  lucros.push(lucroDiario);
  grafico.update();
}

// Inicializa a tela
document.addEventListener('DOMContentLoaded', () => {
  atualizarTela();

  // Botões principais
  document.getElementById('btn-ativar-bot')?.addEventListener('click', ativarBot);
  document.getElementById('btn-comprar-bot')?.addEventListener('click', comprarBots);
  document.getElementById('btn-sacar')?.addEventListener('click', sacar);
});
