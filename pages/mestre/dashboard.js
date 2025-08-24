import { useEffect, useState } from 'react'
import Head from 'next/head'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export default function MestreDashboard() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch('/api/mestre/users')
        const data = await res.json()
        setUsers(data)
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  return (
    <>
      <Head>
        <title>BRYDOM BANK - Painel do Mestre</title>
      </Head>

      <div className="min-h-screen p-6 bg-gray-50">
        <h1 className="text-3xl font-bold mb-6">Painel do Mestre</h1>

        {loading ? (
          <p>Carregando usuários...</p>
        ) : (
          <table className="w-full border border-gray-300 rounded-lg">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2 border">ID</th>
                <th className="p-2 border">Nome</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Saldo</th>
                <th className="p-2 border">Role</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id} className="text-center">
                  <td className="p-2 border">{user.id}</td>
                  <td className="p-2 border">{user.name || '-'}</td>
                  <td className="p-2 border">{user.email || '-'}</td>
                  <td className="p-2 border">{user.balance.toFixed(2)}</td>
                  <td className="p-2 border">{user.role}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </>
  )
}
