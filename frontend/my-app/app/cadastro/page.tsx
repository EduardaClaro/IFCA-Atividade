// app/cadastro/page.tsx
"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { cadastrar } from "../services/authService"

export default function CadastroPage() {
  const router = useRouter()

  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: "",
    confirmarSenha: "",
  })

  const [erro, setErro] = useState("")
  const [carregando, setCarregando] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  async function handleCadastrar() {
    setErro("")

    if (!form.nome || !form.email || !form.senha || !form.confirmarSenha) {
      setErro("Preencha todos os campos.")
      return
    }

    if (form.senha !== form.confirmarSenha) {
      setErro("As senhas não coincidem.")
      return
    }

    if (form.senha.length < 4) {
      setErro("A senha deve ter pelo menos 4 caracteres.")
      return
    }

    try {
      setCarregando(true)

      await cadastrar({
        nome: form.nome,
        email: form.email,
        senha: form.senha,
      })

      router.push("/login?cadastrado=true")
    } catch (e: any) {
      setErro(e.message)
    } finally {
      setCarregando(false)
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter") handleCadastrar()
  }

  const inputStyle = {
    background: "rgba(24, 24, 27, 0.95)",
    border: "1.5px solid #23232a",
    borderRadius: "14px",
    padding: "16px 18px",
    fontSize: "15px",
    color: "#e0e7ef",
    outline: "none",
    width: "100%",
    transition: "0.3s",
    backdropFilter: "blur(12px)",
    fontWeight: 500,
    letterSpacing: 0.5,
  } as React.CSSProperties

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #18181b 0%, #23232a 60%, #111113 100%)",
      }}
    >
      {/* Glow effects */}
      <div
        className="absolute top-[-120px] left-[-120px] w-[320px] h-[320px] rounded-full blur-3xl opacity-30"
        style={{ background: "#6366f1" }}
      />
      <div
        className="absolute bottom-[-120px] right-[-120px] w-[320px] h-[320px] rounded-full blur-3xl opacity-30"
        style={{ background: "#a21caf" }}
      />

      {/* Card */}
      <div
        className="w-full max-w-md p-10 rounded-3xl flex flex-col gap-8 relative shadow-2xl border border-[#23232a]/60"
        style={{
          background: "rgba(24, 24, 27, 0.92)",
          backdropFilter: "blur(24px)",
          boxShadow: "0 25px 60px 0 #18181b99",
        }}
      >
        {/* Barra decorativa */}
        <div
          className="absolute top-0 left-0 w-full h-1 rounded-t-3xl"
          style={{
            background:
              "linear-gradient(90deg, #6366f1 0%, #a21caf 100%)",
          }}
        />

        {/* Header */}
        <div className="flex flex-col items-center gap-4">
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl shadow-xl"
            style={{
              background:
                "linear-gradient(135deg, #6366f1 0%, #a21caf 100%)",
              boxShadow: "0 10px 30px #6366f155",
            }}
          >
            <svg width="36" height="36" fill="none" viewBox="0 0 24 24"><path fill="#fff" d="M12 2a1 1 0 0 1 1 1v2.07A7.002 7.002 0 0 1 19.93 11H22a1 1 0 1 1 0 2h-2.07A7.002 7.002 0 0 1 13 19.93V22a1 1 0 1 1-2 0v-2.07A7.002 7.002 0 0 1 4.07 13H2a1 1 0 1 1 0-2h2.07A7.002 7.002 0 0 1 11 4.07V2a1 1 0 0 1 1-1Zm0 4a5 5 0 1 0 0 10 5 5 0 0 0 0-10Z"/></svg>
          </div>
          <div className="text-center">
            <h1 className="text-3xl font-extrabold tracking-wide bg-gradient-to-r from-indigo-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg">
              CrudSensor
            </h1>
            <p className="mt-2 text-sm text-gray-400">Crie sua conta na Plataforma Industrial Inteligente</p>
          </div>
        </div>

        {/* Erro */}
        {erro && (
          <div className="text-sm text-center p-3 rounded-xl bg-red-900/40 border border-red-800 text-red-200 animate-pulse">
            ⚠ {erro}
          </div>
        )}

        {/* Formulário */}
        <div className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label
              className="text-sm font-medium"
              style={{ color: "#cbd5e1" }}
            >
              Nome Completo
            </label>

            <input
              type="text"
              name="nome"
              value={form.nome}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Digite seu nome"
              style={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-sm font-medium"
              style={{ color: "#cbd5e1" }}
            >
              E-mail
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Digite seu e-mail"
              style={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-sm font-medium"
              style={{ color: "#cbd5e1" }}
            >
              Senha
            </label>

            <input
              type="password"
              name="senha"
              value={form.senha}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Mínimo 4 caracteres"
              style={inputStyle}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label
              className="text-sm font-medium"
              style={{ color: "#cbd5e1" }}
            >
              Confirmar Senha
            </label>

            <input
              type="password"
              name="confirmarSenha"
              value={form.confirmarSenha}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Repita sua senha"
              style={inputStyle}
            />
          </div>
        </div>

        {/* Botão */}
        <button
          onClick={handleCadastrar}
          disabled={carregando}
          className="w-full py-4 rounded-2xl text-base font-bold transition-all duration-300 hover:scale-[1.01] disabled:opacity-50 bg-gradient-to-r from-indigo-700 via-fuchsia-700 to-pink-700 text-white shadow-lg"
        >
          {carregando ? "Criando conta..." : "CRIAR CONTA"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-400">
          Já possui acesso?{' '}
          <Link
            href="/login"
            className="font-semibold bg-gradient-to-r from-indigo-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent hover:opacity-80"
          >
            Entrar
          </Link>
        </p>
      </div>
    </div>
  )
}