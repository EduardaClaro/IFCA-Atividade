// app/services/dispositivoService.ts

import { Dispositivo, DispositivoForm } from "../types/usuario"

const API_URL = "http://localhost:5263/api/dispositivos"

export async function listarDispositivos(): Promise<Dispositivo[]> {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error("Erro ao listar dispositivos")
  return res.json()
}

export async function criarDispositivo(dados: DispositivoForm): Promise<Dispositivo> {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao criar dispositivo")
  }
  return res.json()
}

export async function atualizarDispositivo(id: number, dados: DispositivoForm): Promise<Dispositivo> {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dados),
  })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao atualizar dispositivo")
  }
  return res.json()
}

export async function deletarDispositivo(id: number): Promise<void> {
  const res = await fetch(`${API_URL}/${id}`, { method: "DELETE" })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao deletar dispositivo")
  }
}