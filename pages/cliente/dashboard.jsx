import React, { useEffect, useMemo, useState } from "react";
import Head from "next/head";
import { useRouter } from "next/router";

// --- Helpers --------------------------------------------------------------
const currency = (n) =>
  n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function Sparkline({ points = [], width = 320, height = 64, strokeWidth = 2 }) {
  const max = Math.max(...points);
  const min = Math.min(...points);
  const len = points.length;
  const d = points
    .map((p, i) => {
      const x = (i / (len - 1 || 1)) * (width - strokeWidth * 2) + strokeWidth;
      const y =
        height -
        strokeWidth -
        ((p - min) / (max - min || 1)) * (height - strokeWidth * 2);
      return `${i === 0 ? "M" : "L"}${x},${y}`;
    })
    .join(" ");
  return (
    <svg width={width} height={height} className="overflow-visible">
      <path d={d} fill="none" stroke="currentColor" strokeWidth={strokeWidth} />
    </svg>
  );
}

// Fake store em memória (substitui chamadas reais por enquanto)
const useMockClient = () => {
  const [loading, setLoading] = useState(true);
  const [client, setClient] = useState(null);
  const [bots, setBots] = useState([]);
  const [series, setSeries] = useState([1000, 1100, 1210, 1180, 1300, 1400, 1600]);

  useEffect(() => {
    // Simula fetch inicial
    setTimeout(() => {
      const me = {
        id: "u_01",
        nome: "Felipe",
        email: "teste@brydom.com",
        animal: "Sagui",
        saldo: 1600,
        lucroDiario: 120,
        metaDiaria: 300,
      };
      const myBots = [
        { id: "b1", nome: "Bhacanna #01", meta: 300, ganhoHoje: 120, status: "Rodando" },
        { id: "b2", nome: "Bhacanna #02", meta: 500, ganhoHoje: 80, status: "Rodando" },
      ];
      setClient(me);
      setBots(myBots);
      setLoading(false);
    }, 400);
  }, []);

  // Simula evolução do saldo a cada 8s
  useEffect(() => {
    const id = setInterval(() => {
      setSeries((s) => {
        const next = Math.max(0, s[s.length - 1] + Math.round((Math.random() - 0.3) * 120));
        return [...s.slice(-15), next];
      });
      setClient((c) => (c ? { ...c, saldo: c.saldo + Math.round(Math.random() * 35) } : c));
      setBots((bs) =>
        bs.map((b) => ({
          ...b,
          ganhoHoje: Math.min(b.meta, b.ganhoHoje + Math.round(Math.random() * 15)),
          status: Math.random() > 0.93 ? "Pausado" : b.ganhoHoje >= b.meta ? "Meta batida" : "Rodando",
        }))
      );
    }, 8000);
    return () => clearInterval(id);
  }, []);

  const depositar = (valor) => {
    setClient((c) => ({ ...c, saldo: c.saldo + valor }));
    setSeries((s) => [...s, (s[s.length - 1] || 0) + valor]);
  };

  const sacar = (valor) => {
    setClient((c) => ({ ...c, saldo: Math.max(0, c.saldo - valor) }));
    setSeries((s) => [...s, Math.max(0, (s[s.length - 1] || 0) - valor)]);
  };

  return { loading, client, bots, series, depositar, sacar, setBots };
};

// --- Página ----------------------------------------------------------------
export default function ClienteDashboard() {
  const router = useRouter();
  const { loading, client, bots, series, depositar, sacar, setBots } = useMockClient();
  const [abrirDeposito, setAbrirDeposito] = useState(false);
  const [abrirSaque, setAbrirSaque] = useState(false);
  const [valor, setValor] = useState(100);

  const progresso = useMemo(() => {
    if (!client) return 0;
    const atual = bots.reduce((acc, b) => acc + b.ganhoHoje, 0);
    const meta = bots.reduce((acc, b) => acc + b.meta, 0) || 1;
    return Math.min(100, Math.round((atual / meta) * 100));
  }, [bots, client]);

  if (loading) {
    return (
      <div className="min-h-screen grid place-items-center bg-gray-50">
        <div className="animate-pulse text-gray-600">Carregando painel…</div>
      </div>
    );
  }

  return (
    <>
      <Head>
        <title>Painel do Cliente — The Golden Bank</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-yellow-50 to-white">
        {/* Header */}
        <header className="sticky top-0 z-10 bg-white/80 backdrop-blur border-b">
          <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-yellow-400 grid place-items-center font-black">GB</div>
              <div>
                <p className="text-sm text-gray-500 leading-none">The Golden Bank</p>
                <h1 className="font-semibold">Bem-vindo, {client?.nome}</h1>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <span className="px-2 py-1 rounded-full bg-gray-100">Animal: {client?.animal}</span>
              <button
                onClick={() => router.push("/")}
                className="px-3 py-2 rounded-xl border hover:bg-gray-50"
              >
                Sair
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto p-4 space-y-6">
          {/* KPIs */}
          <section className="grid md:grid-cols-3 gap-4">
            <div className="rounded-2xl p-5 bg-black text-yellow-300 shadow">
              <p className="text-sm/5 text-yellow-200/80">Saldo atual</p>
              <p className="text-3xl md:text-4xl font-black tracking-tight">{currency(client?.saldo || 0)}</p>
              <div className="mt-3 text-xs text-yellow-100/80 flex items-center gap-2">
                <span className="inline-block w-2 h-2 rounded-full bg-green-400" /> Proteção ativa
              </div>
            </div>

            <div className="rounded-2xl p-5 bg-white border shadow">
              <p className="text-sm/5 text-gray-500">Lucro de hoje (bots)</p>
              <p className="text-3xl md:text-4xl font-black tracking-tight">
                {currency(bots.reduce((a, b) => a + b.ganhoHoje, 0))}
              </p>
              <div className="mt-3">
                <div className="text-xs text-gray-500 mb-1">Progresso da meta</div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-400" style={{ width: `${progresso}%` }} />
                </div>
              </div>
            </div>

            <div className="rounded-2xl p-5 bg-white border shadow">
              <p className="text-sm/5 text-gray-500">Evolução de saldo</p>
              <div className="text-gray-800">
                <Sparkline points={series} />
              </div>
              <div className="mt-2 text-xs text-gray-500">Últimos {series.length} pontos</div>
            </div>
          </section>

          {/* Ações rápidas */}
          <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <button
              onClick={() => setAbrirDeposito(true)}
              className="rounded-2xl border p-4 bg-white hover:shadow flex items-center justify-between"
            >
              <span>Depositar via PIX</span>
              <span className="text-xs px-2 py-1 rounded-full bg-green-100">Instante</span>
            </button>
            <button
              onClick={() => setAbrirSaque(true)}
              className="rounded-2xl border p-4 bg-white hover:shadow text-left"
            >
              Solicitar saque
              <div className="text-xs text-gray-500">min R$ 1 • max R$ 100k • até 3/dia</div>
            </button>
            <button
              onClick={() =>
                setBots((bs) => [
                  ...bs,
                  {
                    id: `b${Math.random().toString(36).slice(2, 7)}`,
                    nome: `Bhacanna #${bs.length + 1}`,
                    meta: 300 + Math.round(Math.random() * 400),
                    ganhoHoje: 0,
                    status: "Rodando",
                  },
                ])
              }
              className="rounded-2xl border p-4 bg-white hover:shadow"
            >
              Comprar Bhacanna
              <div className="text-xs text-gray-500">novo bot entra em até 1 min</div>
            </button>
            <button className="rounded-2xl border p-4 bg-white hover:shadow">
              Configurações
              <div className="text-xs text-gray-500">senha animal, e-mail, 2FA</div>
            </button>
          </section>

          {/* Lista de bots */}
          <section className="bg-white border rounded-2xl p-4 shadow">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Bots Bhacanna</h2>
              <span className="text-sm text-gray-500">{bots.length} ativo(s)</span>
            </div>
            <div className="mt-3 divide-y">
              {bots.map((b) => (
                <div key={b.id} className="py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl grid place-items-center bg-yellow-100 font-bold">
                      {b.nome.split("#")[1] || ""}
                    </div>
                    <div>
                      <div className="font-medium">{b.nome}</div>
                      <div className="text-xs text-gray-500">Meta {currency(b.meta)}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="text-xs text-gray-500">Ganho hoje</div>
                      <div className="font-semibold">{currency(b.ganhoHoje)}</div>
                    </div>
                    <span
                      className={
                        "px-2 py-1 text-xs rounded-full border " +
                        (b.status === "Meta batida"
                          ? "bg-green-50 border-green-200 text-green-700"
                          : b.status === "Pausado"
                          ? "bg-gray-50 border-gray-200 text-gray-600"
                          : "bg-yellow-50 border-yellow-200 text-yellow-700")
                      }
                    >
                      {b.status}
                    </span>
                    <button
                      onClick={() =>
                        setBots((bs) => bs.map((x) => (x.id === b.id ? { ...x, status: x.status === "Pausado" ? "Rodando" : "Pausado" } : x)))
                      }
                      className="px-3 py-2 rounded-xl border hover:bg-gray-50"
                    >
                      {b.status === "Pausado" ? "Retomar" : "Pausar"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>

        {/* Modais simples */}
        {abrirDeposito && (
          <Modal onClose={() => setAbrirDeposito(false)} title="Depositar via PIX">
            <div className="space-y-3">
              <div className="text-sm text-gray-600">Informe o valor para depósito instantâneo:</div>
              <input
                type="number"
                className="w-full border rounded-xl p-3"
                value={valor}
                onChange={(e) => setValor(Number(e.target.value))}
                min={1}
                step={1}
              />
              <button
                onClick={() => {
                  depositar(Number(valor) || 0);
                  setAbrirDeposito(false);
                }}
                className="w-full mt-2 rounded-xl bg-black text-yellow-300 py-3 font-semibold"
              >
                Depositar {currency(Number(valor) || 0)}
              </button>
              <div className="text-xs text-gray-500">* Nesta versão demo, o PIX é simulado.</div>
            </div>
          </Modal>
        )}

        {abrirSaque && (
          <Modal onClose={() => setAbrirSaque(false)} title="Solicitar Saque">
            <div className="space-y-3">
              <div className="text-sm text-gray-600">Valor para saque (min R$1 / máx R$100.000):</div>
              <input
                type="number"
                className="w-full border rounded-xl p-3"
                value={valor}
                onChange={(e) => setValor(Number(e.target.value))}
                min={1}
                max={100000}
                step={1}
              />
              <button
                onClick={() => {
                  sacar(Number(valor) || 0);
                  setAbrirSaque(false);
                }}
                className="w-full mt-2 rounded-xl border py-3 font-semibold hover:bg-gray-50"
              >
                Solicitar {currency(Number(valor) || 0)}
              </button>
              <div className="text-xs text-gray-500">* Nesta versão demo, a aprovação é imediata.</div>
            </div>
          </Modal>
        )}
      </div>
    </>
  );
}

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/30 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="font-semibold">{title}</h3>
          <button onClick={onClose} className="px-2 py-1 rounded-lg hover:bg-gray-100">✕</button>
        </div>
        <div className="p-4">{children}</div>
      </div>
    </div>
  );
}
