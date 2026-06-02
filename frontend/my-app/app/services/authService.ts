// app/services/authService.ts

import { LoginRequest, LoginResponse } from "../types/usuario"

const API_URL = "http://localhost:5263/api/auth"

export async function login(dados: LoginRequest): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao fazer login")
  }
  return res.json()
}

export function salvarSessao(dados: LoginResponse) {
  localStorage.setItem("usuario_logado", JSON.stringify(dados))
}

export function getSessao(): LoginResponse | null {
  if (typeof window === "undefined") return null
  const dados = localStorage.getItem("usuario_logado")
  return dados ? JSON.parse(dados) : null
}

export function logout() {
  localStorage.removeItem("usuario_logado")
}

export function estaLogado(): boolean {
  return getSessao() !== null
}

export async function cadastrar(dados: {
  nome: string
  email: string
  senha: string
}): Promise<void> {
  const res = await fetch(`${API_URL}/cadastro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao criar conta")
  }
}