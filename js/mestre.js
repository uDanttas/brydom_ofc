import * as API from "./mockAPI.js";

let clientes = [];
let bots = [];
let lucroExtraMestre = parseFloat(localStorage.getItem('lucroExtraMestre') || 0);

// === Inicializa dados do Mestre ===
async function iniciarMestre() {
  clientes = await API.fetchClientes();
  bots = [];
  for(const c of clientes){
    const b = await API.fetchBots(c.id);
    bots = bots.concat(b);
  }
  atualizarClientes();
  atualizarBots();
  atualizarLucroExtra();
  atualizarGrafico();
}

// === Lista de Clientes ===
function atualizarClientes() {
  const ul = document.getElementById("lista-clientes");
  if(!ul) return;
  ul.innerHTML = "";
  clientes.forEach(c => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${c.nome}</strong> | CPF: ${c.cpf} | Saldo: R$ ${c.saldo.toFixed(2)} | Lucro: R$ ${c.lucro.toFixed(2)} | Bots: ${c.bots.length}
      <button onclick="verPerfil('${c.id}')">Ver Perfil</button>
      <button onclick="alterarLucroCliente('${c.id}')">Alterar Lucro</button>
    `;
    ul.appendChild(li);
  });
}

// === Lista de Bots ===
function atualizarBots() {
  const container = document.getElementById("lista-bots");
  if(!container) return;
  container.innerHTML = "";
  bots.forEach((b) => {
    const div = document.createElement("div");
    div.className = `bot-card ${b.status.toLowerCase()}`;
    div.innerHTML = `
      <h3>${b.nome}</h3>
      <p>Status: ${b.status}</p>
      <p>Meta: R$ ${b.meta.toFixed(2)}</p>
      <p>Lucro: R$ ${b.lucro.toFixed(2)}</p>
      <button onclick="alterarMeta('${b.id}')">Alterar Meta</button>
    `;
    container.appendChild(div);
  });
}

// === Alterar meta de bot ===
window.alterarMeta = async function(botId){
  const novaMeta = parseFloat(prompt("Digite a nova meta para o bot:"));
  if(!isNaN(novaMeta)){
    await API.alterarMetaBot(botId, novaMeta);
    bots = [];
    for(const c of clientes){ bots = bots.concat(await API.fetchBots(c.id)); }
    atualizarBots();
    atualizarGrafico();
  }
}

// === Alterar lucro de cliente diretamente ===
window.alterarLucroCliente = async function(clienteId){
  const novoLucro = parseFloat(prompt("Digite o novo lucro do cliente:"));
  if(isNaN(novoLucro)) return alert("Valor inválido!");
  await API.alterarLucroCliente(clienteId, novoLucro);
  clientes = await API.fetchClientes();
  bots = [];
  for(const c of clientes){ bots = bots.concat(await API.fetchBots(c.id)); }
  atualizarClientes();
  atualizarBots();
  atualizarGrafico();
}

// === Ver perfil do cliente ===
window.verPerfil = function(clienteId){
  localStorage.setItem("verClienteId", clienteId);
  window.location.href = "perfil-cliente.html";
}

// === Lucro Extra Mestre ===
function atualizarLucroExtra() {
  document.getElementById("lucro-extra").innerText = lucroExtraMestre.toFixed(2);
  localStorage.setItem('lucroExtraMestre', lucroExtraMestre);
}

// === Gráfico de Lucro Total vs Meta ===
const ctx = document.getElementById("graficoMestre")?.getContext("2d");
let grafico = ctx ? new Chart(ctx, {
  type: "bar",
  data: {
    labels: [],
    datasets: [
      {
        label: "Lucro Atual",
        data: [],
        backgroundColor: []
      },
      {
        label: "Meta",
        data: [],
        type: "line",
        borderColor: "#FFD700",
        borderWidth: 3,
        fill: false,
        tension: 0.3,
        pointBackgroundColor: "#FFD700",
        pointBorderColor: "#FFA500",
        pointRadius: 5
      }
    ]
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

function atualizarGrafico(){
  if(!grafico) return;
  grafico.data.labels = bots.map(b => b.nome);
  grafico.data.datasets[0].data = bots.map(b => b.lucro);
  grafico.data.datasets[0].backgroundColor = bots.map(b => b.status==="Ativo"?"#00FF00":"#FF0000");
  grafico.data.datasets[1].data = bots.map(b => b.meta);
  grafico.update();
}

// Atualização automática a cada 5s
setInterval(async () => {
  clientes = await API.fetchClientes();
  bots = [];
  for(const c of clientes){ bots = bots.concat(await API.fetchBots(c.id)); }
  atualizarClientes();
  atualizarBots();
  atualizarGrafico();
  atualizarLucroExtra();
}, 5000);

// Inicializa
iniciarMestre();
