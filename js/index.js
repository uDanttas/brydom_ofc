<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Painel do Cliente - Brydom Bank</title>
  <link rel="stylesheet" href="style.css">
  <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
</head>
<body>
  <header>
    <h1>💰 Brydom Bank</h1>
  </header>

  <main>
    <section id="status">
      <h2>Saldo</h2>
      <p id="saldo">R$ 0,00</p>

      <h2>Status dos Bots</h2>
      <p id="bots">Nenhum bot ativo</p>

      <button onclick="ativarBot()">Ativar Bot</button>
      <button onclick="comprarBots()">Comprar Bots</button>
      <button onclick="sacar()">Sacar</button>
    </section>

    <section id="grafico">
      <h2>Lucro Diário</h2>
      <canvas id="graficoLucro" width="400" height="200"></canvas>
    </section>
  </main>

  <footer>
    <p>© 2025 Brydom Bank</p>
  </footer>

  <!-- Importando o script principal como módulo -->
  <script type="module" src="./js/index.js"></script>
</body>
</html>
