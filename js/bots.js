// === CONFIGURAÇÕES ===
const bots = ['btcBot', 'ethBot', 'solBot', 'roletaBot'];
const metaDiaria = 100; // Meta diária por cliente
let lucroExtra = parseFloat(localStorage.getItem('lucroExtraMestre') || 0);

// Função que verifica se estamos no horário de operação
function estaNoHorario() {
  const agora = new Date();
  const h = agora.getHours();
  const m = agora.getMinutes();
  return (h > 0 && h < 23) || (h === 0) || (h === 23 && m < 55);
}

// Função para atualizar os lucros dos bots
function atualizarBots() {
  if (!estaNoHorario()) return;

  let lucroTotal = 0;

  bots.forEach(botId => {
    const ativo = localStorage.getItem(`${botId}_ativo`) === 'true';
    if (!ativo) return;

    let lucro = parseFloat(localStorage.getItem(`${botId}_lucro`) || 0);
    const incremento = parseFloat((Math.random() * 5).toFixed(2));
    lucro += incremento;

    // Se ultrapassar a meta diária
    if (lucro > metaDiaria) {
      lucroExtra += lucro - metaDiaria;
      lucro = metaDiaria;
    }

    localStorage.setItem(`${botId}_lucro`, lucro.toFixed(2));

    // Atualiza na tela
    const botDiv = document.getElementById(botId);
    if (botDiv) {
      const lucroSpan = botDiv.querySelector('.bot-lucro');
      if (lucroSpan) lucroSpan.textContent = lucro.toFixed(2);
    }

    lucroTotal += lucro;
  });

  // Atualiza saldo e lucro do cliente
  localStorage.setItem('lucro', lucroTotal.toFixed(2));
  localStorage.setItem('lucroExtraMestre', lucroExtra.toFixed(2));

  const saldoEl = document.getElementById('saldo');
  const lucroEl = document.getElementById('lucro');
  if (saldoEl && lucroEl) {
    const saldo = parseFloat(localStorage.getItem('saldo') || 0);
    saldoEl.textContent = `R$ ${(saldo + lucroTotal).toFixed(2)}`;
    lucroEl.textContent = `R$ ${lucroTotal.toFixed(2)}`;
  }
}

// Atualiza bots a cada 5 segundos
setInterval(atualizarBots, 5000);

// Atualiza imediatamente ao carregar
document.addEventListener('DOMContentLoaded', atualizarBots);
