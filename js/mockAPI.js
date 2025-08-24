// js/mockAPI.js
export let clientes = [
  { id: 1, nome: "Felipe Dantas", cpf: "123.456.789-00", saldo: 1000, bots: [] },
  { id: 2, nome: "Cliente Demo", cpf: "111.222.333-44", saldo: 500, bots: [] }
];

export let bots = [
  { id: 1, clienteId: 1, nome: "Bhacanna 1", ativo: true, lucro: 500, meta: 500 },
  { id: 2, clienteId: 2, nome: "Bhacanna 2", ativo: false, lucro: 0, meta: 500 }
];

// Inicializa painel do Cliente
export async function iniciar(cpf) {
  const cliente = clientes.find(c => c.cpf === cpf);
  if (!cliente) throw new Error("Cliente não encontrado");
  localStorage.setItem("cpfAtual", cpf);
  return cliente;
}

// Inicializa painel do Mestre
export async function iniciarMestre() {
  return { clientes, bots };
}

// Ativar Bot
export async function ativarBot(cpf) {
  const cliente = clientes.find(c => c.cpf === cpf);
  if (!cliente) throw new Error("Cliente não encontrado");
  const novoBot = { id: bots.length + 1, clienteId: cliente.id, nome: `Bhacanna ${bots.length + 1}`, ativo: true, lucro: 500, meta: 500 };
  bots.push(novoBot);
  cliente.bots.push(novoBot.id);
  cliente.saldo += 500; // lucro inicial simulado
  return novoBot;
}

// Solicitar Saque
export async function solicitarSaque(cpf, valor) {
  const cliente = clientes.find(c => c.cpf === cpf);
  if (!cliente) throw new Error("Cliente não encontrado");
  if (valor > cliente.saldo) throw new Error("Saldo insuficiente");
  cliente.saldo -= valor;
  return cliente;
}

// Depositar
export async function depositar(cpf, valor) {
  const cliente = clientes.find(c => c.cpf === cpf);
  if (!cliente) throw new Error("Cliente não encontrado");
  cliente.saldo += valor;
  return cliente;
}

// Alterar Meta do Bot
export async function alterarMeta(botId, novaMeta) {
  const bot = bots.find(b => b.id === botId);
  if (!bot) throw new Error("Bot não encontrado");
  bot.meta = novaMeta;
  return bot;
}

// Buscar clientes (Mestre)
export async function fetchClientes() {
  return clientes;
}

// Buscar bots (Mestre)
export async function fetchBots(clienteId) {
  return bots.filter(b => b.clienteId === clienteId);
}
