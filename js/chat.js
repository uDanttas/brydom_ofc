// === CHAT DO BRYDOM BANK ===

// Estrutura de dados no localStorage
// chatMensagens = [
//   { de: 'cliente', para: 'mestre', msg: 'Oi!', hora: '21:22' },
//   { de: 'mestre', para: 'cliente', msg: 'Olá!', hora: '21:23' }
// ]

const chatContainer = document.getElementById('chat-container');
const chatInput = document.getElementById('chat-input');
const chatEnviar = document.getElementById('chat-enviar');

// Recupera chat do localStorage
function carregarChat() {
  const mensagens = JSON.parse(localStorage.getItem('chatMensagens') || '[]');
  renderizarMensagens(mensagens);
}

// Renderiza mensagens na tela
function renderizarMensagens(mensagens) {
  if (!chatContainer) return;
  chatContainer.innerHTML = '';
  mensagens.forEach(m => {
    const div = document.createElement('div');
    div.classList.add('mensagem');
    div.classList.add(m.de); // cliente ou mestre
    div.innerHTML = `<span class="hora">[${m.hora}]</span> <strong>${m.de}:</strong> ${m.msg}`;
    chatContainer.appendChild(div);
  });
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Envia mensagem
function enviarMensagem(de, para, msg) {
  if (!msg || msg.trim() === '') return;

  const mensagens = JSON.parse(localStorage.getItem('chatMensagens') || '[]');
  const agora = new Date();
  const hora = agora.getHours().toString().padStart(2,'0') + ':' + agora.getMinutes().toString().padStart(2,'0');

  mensagens.push({ de, para, msg, hora });
  localStorage.setItem('chatMensagens', JSON.stringify(mensagens));
  renderizarMensagens(mensagens);
}

// Evento de enviar pelo botão
if (chatEnviar && chatInput) {
  chatEnviar.addEventListener('click', () => {
    const usuario = localStorage.getItem('perfilUsuario') || 'cliente'; // 'cliente' ou 'mestre'
    const destinatario = usuario === 'cliente' ? 'mestre' : 'cliente';
    const msg = chatInput.value;
    enviarMensagem(usuario, destinatario, msg);
    chatInput.value = '';
  });
}

// Envio pelo ENTER
if (chatInput) {
  chatInput.addEventListener('keypress', e => {
    if (e.key === 'Enter') chatEnviar.click();
  });
}

// Atualiza chat a cada 2 segundos
setInterval(carregarChat, 2000);

// Inicializa chat
document.addEventListener('DOMContentLoaded', carregarChat);
