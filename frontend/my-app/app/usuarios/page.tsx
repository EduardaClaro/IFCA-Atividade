// app/usuarios/page.tsx
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { estaLogado } from "../services/authService"
import CriarUsuario from "../components/CriarUsuario"
import ListarUsuario from "../components/ListarUsuario"
import Navbar from "../components/Navbar"

export default function UsuariosPage() {
  const router = useRouter()
  const [contador, setContador] = useState(0)

  useEffect(() => {
    if (!estaLogado()) router.push("/login")
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#18181b] via-[#23232a] to-[#111113]">
      <Navbar />
      <main className="p-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-8 bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
          Gerenciar Usuários
        </h1>
        <div className="flex flex-col md:flex-row gap-6">
          <CriarUsuario onUsuarioCriado={() => setContador((c) => c + 1)} />
          <ListarUsuario atualizar={contador} />
        </div>
      </main>
    </div>
  )
}