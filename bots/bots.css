# Estrutura da pasta `/pages/bots/`

Cole estes arquivos exatamente nestes caminhos dentro do seu projeto. Se alguma pasta não existir, crie.

```
/pages/
  └── bots/
      ├── index.html
      ├── btc.html
      ├── eth.html
      ├── sol.html
      ├── roleta.html
      ├── bots.css
      └── bots.js
```

> Observação: se você já tem `/workers/btcWorker.js`, `/workers/ethWorker.js` etc (vi no seu print), estes HTMLs e o `bots.js` já tentam usar esses Workers automaticamente. Se o Worker não existir, o código entra no **modo simulado** de lucro/preço (funciona igual para testes).

---

## 1) `/pages/bots/bots.css`

```css
/* Tema preto e dourado luxuoso */
:root {
  --bg: #0b0b0d;        /* preto profundo */
  --panel: #121218;     /* cinza carvão */
  --gold: #d4af37;      /* dourado elegante */
  --gold-2: #f5d56b;    /* dourado claro para detalhes */
  --text: #e8e8ef;
  --muted: #a2a2b3;
  --danger: #ff5c5c;
  --ok: #21c07a;
}

* { box-sizing: border-box; }
html, body { height: 100%; }
body {
  margin: 0;
  font-family: ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial, "Apple Color Emoji", "Segoe UI Emoji";
  background: radial-gradient(1200px 800px at 80% -10%, rgba(212,175,55,0.08), transparent 60%),
              radial-gradient(900px 600px at -10% 120%, rgba(245,213,107,0.06), transparent 60%),
              var(--bg);
  color: var(--text);
}

.container {
  max-width: 1100px;
  margin: 24px auto;
  padding: 0 16px;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.brand {
  display: flex; align-items: center; gap: 12px;
}

.logo {
  width: 36px; height: 36px; border-radius: 50%;
  background: linear-gradient(135deg, var(--gold), var(--gold-2));
  box-shadow: 0 0 0 2px rgba(212,175,55,0.3), 0 10px 30px rgba(0,0,0,0.5);
}

.title {
  font-size: 22px; font-weight: 700; letter-spacing: 0.3px;
}

.badge {
  font-size: 12px; color: var(--bg);
  background: linear-gradient(135deg, var(--gold), var(--gold-2));
  padding: 2px 8px; border-radius: 999px; font-weight: 700;
}

.panel {
  background: linear-gradient(180deg, rgba(255,255,255,0.02), transparent 30%) , var(--panel);
  border-radius: 16px; padding: 18px; border: 1px solid rgba(212,175,55,0.15);
  box-shadow: 0 10px 30px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.03);
}

.grid {
  display: grid; gap: 16px; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
}

.card {
  background: rgba(255,255,255,0.02);
  border: 1px solid rgba(212,175,55,0.12);
  border-radius: 16px; padding: 16px;
}

.kpi {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; margin: 12px 0 4px;
}

.kpi .box { background: rgba(255,255,255,0.02); border: 1px solid rgba(212,175,55,0.12); padding: 12px; border-radius: 12px; }
.kpi .label { font-size: 12px; color: var(--muted); }
.kpi .value { font-size: 18px; font-weight: 800; margin-top: 4px; }

.controls { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 12px; }
.btn {
  appearance: none; cursor: pointer; border: 0; border-radius: 12px;
  padding: 10px 14px; font-weight: 700; letter-spacing: 0.3px;
  background: rgba(255,255,255,0.04); color: var(--text);
  border: 1px solid rgba(212,175,55,0.18);
  transition: transform .08s ease, box-shadow .2s ease, background .2s ease;
}
.btn:hover { transform: translateY(-1px); box-shadow: 0 12px 28px rgba(0,0,0,0.28); }
.btn.primary { background: linear-gradient(135deg, var(--gold), var(--gold-2)); color: #1a1a1a; }
.btn.stop { background: rgba(255,92,92,0.12); border-color: rgba(255,92,92,0.35); }
.btn.reset { background: rgba(255,255,255,0.04); }

.mono { font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }
.small { font-size: 12px; color: var(--muted); }

.link { color: var(--gold-2); text-decoration: none; border-bottom: 1px dashed rgba(245,213,107,0.4); }
.link:hover { border-bottom-style: solid; }

.footer { margin-top: 18px; text-align: center; color: var(--muted); font-size: 12px; }
```

---

## 2) `/pages/bots/bots.js`

```js
// Utilidades comuns para páginas de bots do Brydom/The Golden Bank
// - Persiste estado em localStorage
// - Integra com Web Workers se existirem (../../workers/*Worker.js)
// - Cai para modo simulado quando o worker não está disponível

(function(){
  const $ = (sel, el=document) => el.querySelector(sel);
  const $$ = (sel, el=document) => Array.from(el.querySelectorAll(sel));

  // Detecta o símbolo do bot pela meta tag ou pelo atributo data-bot no <main>
  const main = $('main[data-bot]');
  const bot = main?.dataset.bot || (new URLSearchParams(location.search).get('bot')||'btc').toLowerCase();

  // chaves de storage
  const K = (k) => `bot:${bot}:${k}`;

  // elementos
  const els = {
    status: $('#status'),
    price: $('#price'),
    profit: $('#profit'),
    goal: $('#goal'),
    since: $('#since'),
    log: $('#log'),
    start: $('#btnStart'),
    stop: $('#btnStop'),
    reset: $('#btnReset'),
  };

  // estado em memória
  let state = {
    running: (localStorage.getItem(K('status'))||'stopped') === 'running',
    profit: parseFloat(localStorage.getItem(K('profit'))||'0'),
    goal: parseFloat(localStorage.getItem(K('goal'))||'100.00'),
    price: parseFloat(localStorage.getItem(K('price'))||'0'),
    since: localStorage.getItem(K('since'))||'',
  };

  // renderer
  function render(){
    els.status.textContent = state.running ? 'Rodando' : 'Parado';
    els.status.style.color = state.running ? 'var(--ok)' : 'var(--muted)';
    els.price.textContent = state.price ? `US$ ${state.price.toFixed(2)}` : '--';
    els.profit.textContent = `R$ ${state.profit.toFixed(2)}`;
    els.goal.value = String(state.goal);
    els.since.textContent = state.since || '--';
  }

  function persist(){
    localStorage.setItem(K('status'), state.running ? 'running' : 'stopped');
    localStorage.setItem(K('profit'), String(state.profit));
    localStorage.setItem(K('price'), String(state.price));
    localStorage.setItem(K('goal'), String(state.goal));
    if (state.since) localStorage.setItem(K('since'), state.since);
  }

  // LOG UI
  function log(line){
    if (!els.log) return;
    const p = document.createElement('div');
    p.className = 'mono small';
    const ts = new Date().toLocaleTimeString();
    p.textContent = `[${ts}] ${line}`;
    els.log.prepend(p);
  }

  // ====== Worker / Simulador ======
  let worker = null; // web worker
  let simInterval = null; // fallback

  function startSim(){
    stopSim();
    log('Iniciando modo simulado.');
    simInterval = setInterval(() => {
      // preço aleatório por volta de um valor base por bot
      const base = (bot==='btc'? 65000 : bot==='eth'? 3200 : bot==='sol'? 150 : 1000);
      const price = base + (Math.random()-0.5) * base * 0.02; // ±2%
      const deltaProfit = (Math.random()-0.45) * 3; // ~R$ -1.5 a 1.5
      state.price = Math.max(0, price);
      state.profit = Math.max(0, state.profit + deltaProfit);
      render();
      persist();
    }, 1500);
  }
  function stopSim(){ if (simInterval) { clearInterval(simInterval); simInterval = null; } }

  function startWorker(){
    stopWorker();
    try {
      const path = `../../workers/${bot}Worker.js`;
      worker = new Worker(path);
      worker.onmessage = (ev) => {
        const { price, profitDelta, note } = ev.data||{};
        if (typeof price === 'number') state.price = price;
        if (typeof profitDelta === 'number') state.profit = Math.max(0, state.profit + profitDelta);
        if (note) log(note);
        render();
        persist();
      };
      worker.onerror = (e)=>{
        log('Worker falhou, alternando para simulado.');
        stopWorker();
        startSim();
      };
      log('Worker iniciado.');
    } catch(err){
      log('Worker indisponível, usando simulado.');
      startSim();
    }
  }
  function stopWorker(){ if (worker){ worker.terminate(); worker=null; } }

  // ====== Controles ======
  function start(){
    if (state.running) return;
    state.running = true;
    state.since = new Date().toLocaleString();
    render();
    persist();
    // tenta worker; se falhar, simulado
    try { startWorker(); } catch { startSim(); }
    log('Bot iniciado.');
  }

  function stop(){
    if (!state.running) return;
    state.running = false;
    render();
    persist();
    stopWorker();
    stopSim();
    log('Bot parado.');
  }

  function reset(){
    stop();
    state.profit = 0;
    state.price = 0;
    state.since = '';
    render();
    persist();
    log('Lucro zerado.');
  }

  // eventos
  els.start?.addEventListener('click', start);
  els.stop?.addEventListener('click', stop);
  els.reset?.addEventListener('click', reset);
  els.goal?.addEventListener('change', (e)=>{
    const v = parseFloat(e.target.value||'0') || 0;
    state.goal = Math.max(0, v);
    persist();
  });

  // boot
  render();
  if (state.running) {
    // retoma na recarga
    try { startWorker(); } catch { startSim(); }
    log('Retomando execução após recarregar.');
  } else {
    log('Pronto para iniciar.');
  }

})();
```

---

## 3) `/pages/bots/index.html` (painel dos bots)

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Painel de Bots — The Golden Bank</title>
  <link rel="stylesheet" href="./bots.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo"></div>
        <div>
          <div class="title">The Golden Bank</div>
          <div class="small">Painel de Bots • escolha um para gerenciar</div>
        </div>
      </div>
      <span class="badge">LUX • v1.0</span>
    </div>

    <div class="panel">
      <div class="grid">
        <div class="card">
          <div class="small">BTC • Bitcoin</div>
          <div class="kpi">
            <div class="box"><div class="label">Preço</div><div class="value mono" id="btcPrice">--</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="btcProfit">R$ 0,00</div></div>
            <div class="box"><div class="label">Status</div><div class="value mono" id="btcStatus">--</div></div>
          </div>
          <div class="controls">
            <a class="btn primary" href="./btc.html">Abrir BTC</a>
          </div>
        </div>

        <div class="card">
          <div class="small">ETH • Ethereum</div>
          <div class="kpi">
            <div class="box"><div class="label">Preço</div><div class="value mono" id="ethPrice">--</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="ethProfit">R$ 0,00</div></div>
            <div class="box"><div class="label">Status</div><div class="value mono" id="ethStatus">--</div></div>
          </div>
          <div class="controls">
            <a class="btn primary" href="./eth.html">Abrir ETH</a>
          </div>
        </div>

        <div class="card">
          <div class="small">SOL • Solana</div>
          <div class="kpi">
            <div class="box"><div class="label">Preço</div><div class="value mono" id="solPrice">--</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="solProfit">R$ 0,00</div></div>
            <div class="box"><div class="label">Status</div><div class="value mono" id="solStatus">--</div></div>
          </div>
          <div class="controls">
            <a class="btn primary" href="./sol.html">Abrir SOL</a>
          </div>
        </div>

        <div class="card">
          <div class="small">Roleta • Bhacanna</div>
          <div class="kpi">
            <div class="box"><div class="label">Mesa</div><div class="value mono">VIP 1</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="roletaProfit">R$ 0,00</div></div>
            <div class="box"><div class="label">Status</div><div class="value mono" id="roletaStatus">--</div></div>
          </div>
          <div class="controls">
            <a class="btn primary" href="./roleta.html">Abrir Roleta</a>
          </div>
        </div>
      </div>
    </div>

    <div class="footer">© The Golden Bank — Lux FinTech</div>
  </div>

  <script>
    // Preenche cards lendo localStorage
    function K(bot, k){ return `bot:${bot}:${k}`; }
    function fmtBRL(n){ return `R$ ${(+n||0).toFixed(2)}`; }
    function up(bot){
      const status = localStorage.getItem(K(bot,'status'))||'stopped';
      const price  = localStorage.getItem(K(bot,'price'))||'0';
      const profit = localStorage.getItem(K(bot,'profit'))||'0';
      const pre = (id,v)=>{ const el = document.getElementById(id); if(el) el.textContent = v; };
      pre(`${bot}Price`, price>0? `US$ ${(+price).toFixed(2)}` : '--');
      pre(`${bot}Profit`, fmtBRL(profit));
      pre(`${bot}Status`, status==='running'? 'Rodando' : 'Parado');
    }
    ['btc','eth','sol','roleta'].forEach(up);
    setInterval(()=>['btc','eth','sol','roleta'].forEach(up), 1500);
  </script>
</body>
</html>
```

---

## 4) Template base para cada bot (use nos 4 arquivos)

**Estrutura comum**: copie o HTML abaixo e só mude o `data-bot="btc|eth|sol|roleta"` e os textos.

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>BOT — The Golden Bank</title>
  <link rel="stylesheet" href="./bots.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo"></div>
        <div>
          <div class="title" id="hdrTitle">BOT</div>
          <div class="small"><a class="link" href="./index.html">← Voltar ao Painel</a></div>
        </div>
      </div>
      <span class="badge">LUX • AUTO</span>
    </div>

    <main class="panel" data-bot="btc">
      <div class="grid">
        <div class="card">
          <div class="small">Status</div>
          <div class="kpi">
            <div class="box"><div class="label">Execução</div><div class="value mono" id="status">--</div></div>
            <div class="box"><div class="label">Preço</div><div class="value mono" id="price">--</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="profit">R$ 0,00</div></div>
          </div>
          <div class="controls">
            <button class="btn primary" id="btnStart">Iniciar</button>
            <button class="btn stop" id="btnStop">Parar</button>
            <button class="btn reset" id="btnReset">Zerar</button>
          </div>
        </div>

        <div class="card">
          <div class="small">Meta diária</div>
          <div class="kpi">
            <div class="box" style="grid-column: span 3;">
              <div class="label">Valor (R$)</div>
              <input id="goal" type="number" step="0.01" min="0" style="width:100%;padding:10px;border-radius:10px;border:1px solid rgba(212,175,55,0.25);background:rgba(255,255,255,0.03);color:var(--text);" />
            </div>
          </div>
          <div class="small">Dica: defina metas realistas. O sistema salva automaticamente.</div>
        </div>

        <div class="card">
          <div class="small">Logs</div>
          <div id="log" style="max-height: 260px; overflow:auto; display:flex; flex-direction:column-reverse; gap:6px;"></div>
        </div>
      </div>
    </main>

    <div class="footer">© The Golden Bank — Lux FinTech</div>
  </div>

  <script src="./bots.js"></script>
  <script>
    // Ajusta título automaticamente baseado no data-bot do <main>
    (function(){
      const m = document.querySelector('main[data-bot]');
      const b = m?.dataset.bot||'bot';
      const map = { btc:'Bitcoin (BTC)', eth:'Ethereum (ETH)', sol:'Solana (SOL)', roleta:'Roleta • Bhacanna' };
      document.title = `${map[b]||b} — The Golden Bank`;
      const hdr = document.getElementById('hdrTitle');
      if (hdr) hdr.textContent = map[b]||b.toUpperCase();
    })();
  </script>
</body>
</html>
```

---

## 5) `/pages/bots/btc.html`

> É o template acima, apenas com `data-bot="btc"` já definido.

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Bitcoin (BTC) — The Golden Bank</title>
  <link rel="stylesheet" href="./bots.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo"></div>
        <div>
          <div class="title">Bitcoin (BTC)</div>
          <div class="small"><a class="link" href="./index.html">← Voltar ao Painel</a></div>
        </div>
      </div>
      <span class="badge">LUX • AUTO</span>
    </div>

    <main class="panel" data-bot="btc">
      <div class="grid">
        <div class="card">
          <div class="small">Status</div>
          <div class="kpi">
            <div class="box"><div class="label">Execução</div><div class="value mono" id="status">--</div></div>
            <div class="box"><div class="label">Preço</div><div class="value mono" id="price">--</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="profit">R$ 0,00</div></div>
          </div>
          <div class="controls">
            <button class="btn primary" id="btnStart">Iniciar</button>
            <button class="btn stop" id="btnStop">Parar</button>
            <button class="btn reset" id="btnReset">Zerar</button>
          </div>
        </div>

        <div class="card">
          <div class="small">Meta diária</div>
          <div class="kpi">
            <div class="box" style="grid-column: span 3;">
              <div class="label">Valor (R$)</div>
              <input id="goal" type="number" step="0.01" min="0" style="width:100%;padding:10px;border-radius:10px;border:1px solid rgba(212,175,55,0.25);background:rgba(255,255,255,0.03);color:var(--text);" />
            </div>
          </div>
          <div class="small">Dica: defina metas realistas. O sistema salva automaticamente.</div>
        </div>

        <div class="card">
          <div class="small">Logs</div>
          <div id="log" style="max-height: 260px; overflow:auto; display:flex; flex-direction:column-reverse; gap:6px;"></div>
        </div>
      </div>
    </main>

    <div class="footer">© The Golden Bank — Lux FinTech</div>
  </div>

  <script src="./bots.js"></script>
</body>
</html>
```

---

## 6) `/pages/bots/eth.html`

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Ethereum (ETH) — The Golden Bank</title>
  <link rel="stylesheet" href="./bots.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo"></div>
        <div>
          <div class="title">Ethereum (ETH)</div>
          <div class="small"><a class="link" href="./index.html">← Voltar ao Painel</a></div>
        </div>
      </div>
      <span class="badge">LUX • AUTO</span>
    </div>

    <main class="panel" data-bot="eth">
      <div class="grid">
        <div class="card">
          <div class="small">Status</div>
          <div class="kpi">
            <div class="box"><div class="label">Execução</div><div class="value mono" id="status">--</div></div>
            <div class="box"><div class="label">Preço</div><div class="value mono" id="price">--</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="profit">R$ 0,00</div></div>
          </div>
          <div class="controls">
            <button class="btn primary" id="btnStart">Iniciar</button>
            <button class="btn stop" id="btnStop">Parar</button>
            <button class="btn reset" id="btnReset">Zerar</button>
          </div>
        </div>

        <div class="card">
          <div class="small">Meta diária</div>
          <div class="kpi">
            <div class="box" style="grid-column: span 3;">
              <div class="label">Valor (R$)</div>
              <input id="goal" type="number" step="0.01" min="0" style="width:100%;padding:10px;border-radius:10px;border:1px solid rgba(212,175,55,0.25);background:rgba(255,255,255,0.03);color:var(--text);" />
            </div>
          </div>
          <div class="small">Dica: defina metas realistas. O sistema salva automaticamente.</div>
        </div>

        <div class="card">
          <div class="small">Logs</div>
          <div id="log" style="max-height: 260px; overflow:auto; display:flex; flex-direction:column-reverse; gap:6px;"></div>
        </div>
      </div>
    </main>

    <div class="footer">© The Golden Bank — Lux FinTech</div>
  </div>

  <script src="./bots.js"></script>
</body>
</html>
```

---

## 7) `/pages/bots/sol.html`

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Solana (SOL) — The Golden Bank</title>
  <link rel="stylesheet" href="./bots.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo"></div>
        <div>
          <div class="title">Solana (SOL)</div>
          <div class="small"><a class="link" href="./index.html">← Voltar ao Painel</a></div>
        </div>
      </div>
      <span class="badge">LUX • AUTO</span>
    </div>

    <main class="panel" data-bot="sol">
      <div class="grid">
        <div class="card">
          <div class="small">Status</div>
          <div class="kpi">
            <div class="box"><div class="label">Execução</div><div class="value mono" id="status">--</div></div>
            <div class="box"><div class="label">Preço</div><div class="value mono" id="price">--</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="profit">R$ 0,00</div></div>
          </div>
          <div class="controls">
            <button class="btn primary" id="btnStart">Iniciar</button>
            <button class="btn stop" id="btnStop">Parar</button>
            <button class="btn reset" id="btnReset">Zerar</button>
          </div>
        </div>

        <div class="card">
          <div class="small">Meta diária</div>
          <div class="kpi">
            <div class="box" style="grid-column: span 3;">
              <div class="label">Valor (R$)</div>
              <input id="goal" type="number" step="0.01" min="0" style="width:100%;padding:10px;border-radius:10px;border:1px solid rgba(212,175,55,0.25);background:rgba(255,255,255,0.03);color:var(--text);" />
            </div>
          </div>
          <div class="small">Dica: defina metas realistas. O sistema salva automaticamente.</div>
        </div>

        <div class="card">
          <div class="small">Logs</div>
          <div id="log" style="max-height: 260px; overflow:auto; display:flex; flex-direction:column-reverse; gap:6px;"></div>
        </div>
      </div>
    </main>

    <div class="footer">© The Golden Bank — Lux FinTech</div>
  </div>

  <script src="./bots.js"></script>
</body>
</html>
```

---

## 8) `/pages/bots/roleta.html`

```html
<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Roleta • Bhacanna — The Golden Bank</title>
  <link rel="stylesheet" href="./bots.css">
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="brand">
        <div class="logo"></div>
        <div>
          <div class="title">Roleta • Bhacanna</div>
          <div class="small"><a class="link" href="./index.html">← Voltar ao Painel</a></div>
        </div>
      </div>
      <span class="badge">LUX • AUTO</span>
    </div>

    <main class="panel" data-bot="roleta">
      <div class="grid">
        <div class="card">
          <div class="small">Status</div>
          <div class="kpi">
            <div class="box"><div class="label">Execução</div><div class="value mono" id="status">--</div></div>
            <div class="box"><div class="label">Mesa</div><div class="value mono">VIP 1</div></div>
            <div class="box"><div class="label">Lucro</div><div class="value mono" id="profit">R$ 0,00</div></div>
          </div>
          <div class="controls">
            <button class="btn primary" id="btnStart">Iniciar</button>
            <button class="btn stop" id="btnStop">Parar</button>
            <button class="btn reset" id="btnReset">Zerar</button>
          </div>
        </div>

        <div class="card">
          <div class="small">Meta diária</div>
          <div class="kpi">
            <div class="box" style="grid-column: span 3;">
              <div class="label">Valor (R$)</div>
              <input id="goal" type="number" step="0.01" min="0" style="width:100%;padding:10px;border-radius:10px;border:1px solid rgba(212,175,55,0.25);background:rgba(255,255,255,0.03);color:var(--text);" />
            </div>
          </div>
          <div class="small">O modo simulado faz apostas fictícias para testes de UI.</div>
        </div>

        <div class="card">
          <div class="small">Logs</div>
          <div id="log" style="max-height: 260px; overflow:auto; display:flex; flex-direction:column-reverse; gap:6px;"></div>
        </div>
      </div>
    </main>

    <div class="footer">© The Golden Bank — Lux FinTech</div>
  </div>

  <script src="./bots.js"></script>
</body>
</html>
```

---

## 9) Como ligar aos seus Web Workers (opcional)

Se você já tem estes arquivos (pelo seu print):

```
/workers/
  ├── btcWorker.js
  ├── ethWorker.js
  └── roletaWorker.js (opcional)
```

**Exemplo simples de Worker** (`/workers/btcWorker.js`):

```js
// Envia periodicamente preço e variação de lucro
setInterval(()=>{
  const base = 65000;
  const price = base + (Math.random()-0.5) * base * 0.01; // ±1%
  const profitDelta = (Math.random()-0.45) * 2; // +- R$ ~1
  postMessage({ price, profitDelta, note: `tick • ${price.toFixed(2)}` });
}, 1200);
```

Os outros (`ethWorker.js`, `solWorker.js`, `roletaWorker.js`) podem repetir a ideia mudando `base`.

---

## 10) Dicas rápidas

* Abra `/pages/bots/index.html` no Live Server para testar.
* Se estiver em **Next.js** e usar `pages/` como rotas, você pode trocar estes `.html` por `.js`/`.tsx` como páginas, importando o CSS globalmente; mas como seu projeto já mistura HTML estático, este pacote funciona em qualquer servidor estático.
* Os dados ficam em `localStorage` nas chaves `bot:<nome>:*`.
* O painel de bots lê periodicamente e mostra status/lucro sem precisar recarregar.
