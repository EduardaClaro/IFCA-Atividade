// app/services/sensorService.ts

import { SensorData, ComandoEscrita } from "../types/usuario"

const API_URL = "http://localhost:5263/api/sensores"

export async function lerSensores(): Promise<SensorData> {
  const res = await fetch(API_URL)
  if (!res.ok) throw new Error("Erro ao ler sensores")
  return res.json()
}

export async function enviarComando(comando: ComandoEscrita): Promise<void> {
  const res = await fetch(`${API_URL}/escrever`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(comando),
  })
  if (!res.ok) {
    const erro = await res.json()
    throw new Error(erro.mensagem || "Erro ao enviar comando")
  }
}

export async function alternarEsp(): Promise<void> {
  const res = await fetch(`${API_URL}/ligar`, { method: "POST" })
  if (!res.ok) throw new Error("Erro ao alternar ESP")
}