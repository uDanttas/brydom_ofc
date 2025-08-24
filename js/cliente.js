import * as API from "./mockAPI.js";

let clienteAtual = null;
let saldo = parseFloat(localStorage.getItem('saldo') || 0);
let botsCliente = [];
let lucroDiario = parseFloat(localStorage.getItem('lucroDiario') || 0);

async function iniciar(cpf) {
  clienteAtual = await API.fetchCliente(cpf);
  saldo = parseFloat(clienteAtual.saldo) || saldo;
  botsCliente = await API.fetchBots(clienteAtual.id);
  atualizarTela();
  atualizarGrafico();
  renderizarBots();
}

function atualizarTela() {
  document.getElementById("saldo").innerText = `R$ ${saldo.toLocaleString("pt-BR",{minimumFractionDigits:2})}`;
  document.getElementById("bots").innerText = botsCliente.length > 0 ? `${botsCliente.length} Bhacanna(s)` : "Nenhum bot ativo";
  document.getElementById("lucro").innerText = `R$ ${lucroDiario.toLocaleString("pt-BR",{minimumFractionDigits:2})}`;
  localStorage.setItem('saldo', saldo);
  localStorage.setItem('lucroDiario', lucroDiario);
}

// === Renderiza bots animados ===
function renderizarBots() {
  const container = document.getElementById("bots-container");
  container.innerHTML = "";
  botsCliente.forEach(bot => {
    const div = document.createElement("div");
    div.className = "bot-card ativo";
    div.innerHTML = `
      <h4>${bot.nome}</h4>
      <p>Status: <span class="status ativo">Trabalhando</span></p>
      <p>Lucro: R$ <span class="bot-lucro">${bot.lucro.toFixed(2)}</span></p>
      <div class="progresso-lucro">
        <div class="preenchimento" style="width:0%;"></div>
      </div>
      <button class="btn-toggle">Desativar</button>
    `;
    container.appendChild(div);

    const preenchimento = div.querySelector(".preenchimento");
    let largura = 0;
    const intervalo = setInterval(() => {
      if (!bot.ativo) { clearInterval(intervalo); return; }
      largura += 2;
      if (largura > 100) largura = 0;
      preenchimento.style.width = largura + "%";
    }, 100);

    div.querySelector(".btn-toggle").onclick = () => {
      bot.ativo = !bot.ativo;
      div.querySelector(".status").innerText = bot.ativo ? "Trabalhando" : "Parado";
      div.querySelector(".status").className = `status ${bot.ativo ? "ativo" : "inativo"}`;
      div.querySelector(".btn-toggle").innerText = bot.ativo ? "Desativar" : "Ativar";
    };
  });
}

// === Ativar um novo bot ===
async function ativarBot() {
  const bot = await API.ativarBot(clienteAtual.id);
  bot.lucro = Math.floor(Math.random() * 100 + 50);
  bot.ativo = true;
  botsCliente.push(bot);
  saldo += bot.lucro;
  lucroDiario += bot.lucro;
  atualizarTela();
  atualizarGrafico();
  renderizarBots();
}

// === Solicitar saque ===
async function sacar() {
  const valor = parseFloat(prompt("Digite o valor do saque:"));
  if (isNaN(valor) || valor <= 0) return alert("Valor inválido!");
  try {
    const res = await API.solicitarSaque(clienteAtual.id, valor);
    saldo = parseFloat(res.saldoAtual);
    alert("Saque efetuado com sucesso!");
    atualizarTela();
    atualizarGrafico();
  } catch(e) {
    alert(e.message);
  }
}

// === Gráfico de lucro diário ===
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
    plugins: { legend: { labels: { color: '#FFD700' } } },
    scales: {
      x: { ticks: { color: '#FFD700' }, grid: { color: '#333' } },
      y: { ticks: { color: '#FFD700' }, grid: { color: '#333' } }
    }
  }
}) : null;

function atualizarGrafico() {
  if (!grafico) return;
  dias.push(`Dia ${dias.length + 1}`);
  lucros.push(lucroDiario);
  grafico.update();
}

// === Inicialização do painel ===
document.addEventListener("DOMContentLoaded", () => {
  iniciar("123.456.789-00");

  document.getElementById("btn-ativar-bot")?.addEventListener("click", ativarBot);
  document.getElementById("btn-comprar-bot")?.addEventListener("click", () => alert("Em breve: compra de bots via PIX!"));
  document.getElementById("btn-sacar")?.addEventListener("click", sacar);
});
