import React, { useState } from 'react'
import { useRouter } from 'next/router'
import Head from 'next/head'
import { runBot } from '../scripts/bots'

export default function Home() {
  const [senha, setSenha] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const router = useRouter()

  // Função para rodar bot de teste
  async function startTestBot(userId) {
    try {
      await runBot(userId, 10)
      console.log('Bot de teste rodou com sucesso!')
    } catch (err) {
      console.error('Erro ao rodar bot de teste:', err)
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    if (!senha.trim()) {
      setError('Digite a senha')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: 'teste@brydom.com', password: senha }),
      })

      const data = await response.json()

      if (response.ok) {
        if (senha === 'MacacoSagui') {
          // Simula login do Mestre
          router.push('/mestre/dashboard')
        } else {
          // Simula usuário cliente
          await startTestBot(1) // ID de teste
          router.push('/cliente/dashboard')
        }
      } else {
        setError(data.message || 'Senha incorreta')
      }
    } catch (err) {
      console.error(err)
      setError('Erro de conexão. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Head>
        <title>BRYDOM BANK - Login</title>
        <meta name="description" content="Sistema Bancário com IA Quântica" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50">
        <div className="card max-w-md w-full bg-white shadow-lg rounded-xl p-6">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-2">BRYDOM BANK</h1>
            <p className="text-gray-600">Sistema Bancário com IA Quântica e Híbrida</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label htmlFor="senha" className="block text-sm font-medium text-gray-700 mb-2">
                Senha de Acesso
              </label>
              <input
                type="password"
                id="senha"
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Digite sua senha"
                required
                autoFocus
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Entrando...' : 'Entrar no Sistema'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                Bots Ativos
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                IA Quântica Online
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
