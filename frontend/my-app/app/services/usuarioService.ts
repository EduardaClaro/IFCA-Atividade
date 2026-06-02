// app/services/usuarioService.ts

import { Usuario, UsuarioForm } from "../types/usuario"

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5263"
const API_URL = `${API_BASE_URL.replace(/\/$/, "")}/api/usuarios`

export async function listarUsuarios(): Promise<Usuario[]> {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error("Erro ao listar usuários")
  return res.json()
}

export async function criarUsuario(dados: UsuarioForm): Promise<Usuario> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao criar usuário")
  }
  return res.json()
}

export async function atualizarUsuario(id: number, dados: UsuarioForm): Promise<Usuario> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao atualizar usuário")
  }
  return res.json()
}

export async function deletarUsuario(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao deletar usuário")
  }
}