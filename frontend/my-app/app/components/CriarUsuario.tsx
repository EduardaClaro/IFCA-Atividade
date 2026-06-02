// app/components/CriarUsuario.tsx
"use client"

import { useState } from "react"
import { UsuarioForm } from "../types/usuario"
import { criarUsuario } from "../services/usuarioService"

interface CriarUsuarioProps {
  onUsuarioCriado: () => void
}

export default function CriarUsuario({ onUsuarioCriado }: CriarUsuarioProps) {
  const [form, setForm] = useState<UsuarioForm>({
    nome: "",
    email: "",
    senha: "",
  })
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [carregando, setCarregando] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleEnviar() {
    setErro("")
    setSucesso("")

    if (!form.nome || !form.email || !form.senha) {
      setErro("Preencha todos os campos.")
      return
    }

    try {
      setCarregando(true)
      await criarUsuario(form)
      setSucesso("Usuário criado com sucesso!")
      setForm({ nome: "", email: "", senha: "" })
      onUsuarioCriado()
    } catch (e: any) {
      setErro(e.message)
    } finally {
      setCarregando(false)
    }
  }

  return (
    <div className="w-full md:w-80 flex flex-col gap-4 rounded-xl max-h-fit bg-[#2d2d36] text-gray-100 p-6 shadow-xl border border-[#23232a]/60">
      <h2 className="text-lg font-semibold mb-2">Criar Novo Usuário</h2>
      {erro && (
        <p className="text-red-200 bg-red-900/40 border border-red-800 rounded p-2 text-sm animate-pulse">
          {erro}
        </p>
      )}
      {sucesso && (
        <p className="text-green-200 bg-green-900/40 border border-green-800 rounded p-2 text-sm animate-fade-in">
          {sucesso}
        </p>
      )}
      <input
        type="text"
        name="nome"
        value={form.nome}
        onChange={handleChange}
        placeholder="Nome Completo"
        className="p-4 rounded-lg border border-gray-700 bg-[#23232a] text-gray-100 outline-none focus:ring-2 focus:ring-fuchsia-500"
      />
      <input
        type="email"
        name="email"
        value={form.email}
        onChange={handleChange}
        placeholder="email@email.com"
        className="p-4 rounded-lg border border-gray-700 bg-[#23232a] text-gray-100 outline-none focus:ring-2 focus:ring-fuchsia-500"
      />
      <input
        type="password"
        name="senha"
        value={form.senha}
        onChange={handleChange}
        placeholder="Crie uma senha"
        className="p-4 rounded-lg border border-gray-700 bg-[#23232a] text-gray-100 outline-none focus:ring-2 focus:ring-fuchsia-500"
      />
      <button
        onClick={handleEnviar}
        disabled={carregando}
        className="py-2 px-4 text-white rounded-lg bg-gradient-to-r from-indigo-700 via-fuchsia-700 to-pink-700 hover:opacity-90 disabled:opacity-50 cursor-pointer font-semibold shadow"
      >
        {carregando ? "Enviando..." : "Enviar"}
      </button>
    </div>
  )
}