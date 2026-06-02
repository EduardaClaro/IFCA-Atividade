// app/dashboard/page.tsx
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { estaLogado } from "../services/authService"
import { lerSensores, enviarComando, alternarEsp } from "../services/sensorService"
import { SensorData } from "../types/usuario"
import Navbar from "../components/Navbar"

export default function DashboardPage() {
  const router = useRouter()
  const [sensores, setSensores] = useState<SensorData | null>(null)
  const [erro, setErro] = useState("")
  const [velocidadeInput, setVelocidadeInput] = useState("0")
  const [mensagemComando, setMensagemComando] = useState("")
  const [carregando, setCarregando] = useState(false)

  // Proteção de rota
  useEffect(() => {
    if (!estaLogado()) {
      router.push("/login")
      return
    }
    carregarSensores()
    // Atualiza sensores a cada 3 segundos
    const interval = setInterval(carregarSensores, 3000)
    return () => clearInterval(interval)
  }, [])

  async function carregarSensores() {
    try {
      const dados = await lerSensores()
      setSensores(dados)
      setErro("")
    } catch {
      setErro("Erro ao conectar com os sensores. Verifique o backend.")
    }
  }

  async function handleAbrirTrava(abrir: boolean) {
    try {
      setCarregando(true)
      await enviarComando({ abrirTrava: abrir })
      setMensagemComando(`Trava ${abrir ? "aberta" : "fechada"} com sucesso!`)
      carregarSensores()
    } catch (e: any) {
      setMensagemComando(`Erro: ${e.message}`)
    } finally {
      setCarregando(false)
      setTimeout(() => setMensagemComando(""), 3000)
    }
  }

  async function handleEnviarVelocidade() {
    const vel = parseFloat(velocidadeInput)
    if (isNaN(vel) || vel < 0 || vel > 100) {
      setMensagemComando("Velocidade deve ser entre 0 e 100.")
      return
    }
    try {
      setCarregando(true)
      await enviarComando({ velocidade: vel })
      setMensagemComando(`Velocidade ajustada para ${vel} km/h`)
      carregarSensores()
    } catch (e: any) {
      setMensagemComando(`Erro: ${e.message}`)
    } finally {
      setCarregando(false)
      setTimeout(() => setMensagemComando(""), 3000)
    }
  }

  async function handleAlternarEsp() {
    try {
      await alternarEsp()
      carregarSensores()
    } catch (e: any) {
      setErro(e.message)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#18181b] via-[#23232a] to-[#111113]">
      <Navbar />

      <main className="p-6 max-w-5xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-8 bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
          Dashboard de Sensores
        </h1>

        {erro && (
          <div className="bg-gradient-to-r from-red-900/80 to-red-700/60 border border-red-800 text-red-100 rounded-xl p-4 mb-4 shadow-lg animate-pulse">
            {erro}
          </div>
        )}

        {mensagemComando && (
          <div className="bg-gradient-to-r from-blue-900/80 to-indigo-700/60 border border-blue-800 text-blue-100 rounded-xl p-4 mb-4 shadow-lg animate-fade-in">
            {mensagemComando}
          </div>
        )}

        {/* ── LEITURA DE SENSORES ── */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-green-500 rounded-full inline-block"></span>
            Leitura dos Sensores
            {sensores && (
              <span className="text-xs text-gray-400 font-normal ml-2">
                Atualizado em: {new Date(sensores.ultimaAtualizacao).toLocaleTimeString("pt-BR")}
              </span>
            )}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {/* Temperatura */}
            <div className="bg-[#2d2d36] rounded-xl shadow p-4 flex flex-col items-center gap-2">
              <span className="text-3xl">🌡️</span>
              <p className="text-sm text-gray-400">Temperatura</p>
              <p className="text-2xl font-bold text-orange-300">
                {sensores ? `${sensores.temperatura}°C` : "--"}
              </p>
            </div>

            {/* ESP Status */}
            <div className="bg-[#2d2d36] rounded-xl shadow p-4 flex flex-col items-center gap-2">
              <span className="text-3xl">🔌</span>
              <p className="text-sm text-gray-400">ESP32</p>
              <p className={`text-xl font-bold ${sensores?.espLigado ? "text-green-400" : "text-red-400"}`}>
                {sensores ? (sensores.espLigado ? "Ligado" : "Desligado") : "--"}
              </p>
            </div>

            {/* Velocidade */}
            <div className="bg-[#2d2d36] rounded-xl shadow p-4 flex flex-col items-center gap-2">
              <span className="text-3xl">⚡</span>
              <p className="text-sm text-gray-400">Velocidade</p>
              <p className="text-2xl font-bold text-blue-300">
                {sensores ? `${sensores.velocidade} km/h` : "--"}
              </p>
            </div>

            {/* Trava */}
            <div className="bg-[#2d2d36] rounded-xl shadow p-4 flex flex-col items-center gap-2">
              <span className="text-3xl">{sensores?.travaAberta ? "🔓" : "🔒"}</span>
              <p className="text-sm text-gray-400">Trava</p>
              <p className={`text-xl font-bold ${sensores?.travaAberta ? "text-green-400" : "text-gray-300"}`}>
                {sensores ? (sensores.travaAberta ? "Aberta" : "Fechada") : "--"}
              </p>
            </div>

            {/* Pressão */}
            <div className="bg-[#2d2d36] rounded-xl shadow p-4 flex flex-col items-center gap-2">
              <span className="text-3xl">🔬</span>
              <p className="text-sm text-gray-400">Pressão</p>
              <p className="text-2xl font-bold text-purple-300">
                {sensores ? `${sensores.pressao} kPa` : "--"}
              </p>
            </div>
          </div>
        </section>

        {/* ── ESCRITA / CONTROLES ── */}
        <section>
          <h2 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <span className="w-3 h-3 bg-blue-500 rounded-full inline-block"></span>
            Controles (Escrita)
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Controle da Trava */}
            <div className="bg-[#2d2d36] rounded-xl shadow p-5 flex flex-col gap-3">
              <h3 className="font-semibold text-gray-100">🔒 Controle da Trava</h3>
              <p className="text-sm text-gray-400">Liberar ou bloquear a trava do dispositivo</p>
              <div className="flex gap-2 mt-auto">
                <button
                  onClick={() => handleAbrirTrava(true)}
                  disabled={carregando}
                  className="flex-1 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium cursor-pointer disabled:opacity-50 transition-colors"
                >
                  Liberar
                </button>
                <button
                  onClick={() => handleAbrirTrava(false)}
                  disabled={carregando}
                  className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-sm font-medium cursor-pointer disabled:opacity-50 transition-colors"
                >
                  Bloquear
                </button>
              </div>
            </div>

            {/* Controle de Velocidade */}
            <div className="bg-[#2d2d36] rounded-xl shadow p-5 flex flex-col gap-3">
              <h3 className="font-semibold text-gray-100">⚡ Projeção de Velocidade</h3>
              <p className="text-sm text-gray-400">Sinal analógico (0–100 km/h)</p>
              <input
                type="number"
                min="0"
                max="100"
                value={velocidadeInput}
                onChange={(e) => setVelocidadeInput(e.target.value)}
                className="p-3 border border-gray-700 rounded-lg outline-2 outline-blue-400 text-gray-100 bg-[#18181b]"
                placeholder="0 - 100"
              />
              <button
                onClick={handleEnviarVelocidade}
                disabled={carregando}
                className="py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium cursor-pointer disabled:opacity-50 transition-colors"
              >
                Enviar Velocidade
              </button>
            </div>

            {/* Controle ESP */}
            <div className="bg-[#2d2d36] rounded-xl shadow p-5 flex flex-col gap-3">
              <h3 className="font-semibold text-gray-100">🔌 Controle ESP32</h3>
              <p className="text-sm text-gray-400">
                Status atual: {" "}
                <span className={`font-bold ${sensores?.espLigado ? "text-green-400" : "text-red-400"}`}>
                  {sensores ? (sensores.espLigado ? "Ligado" : "Desligado") : "..."}
                </span>
              </p>
              <button
                onClick={handleAlternarEsp}
                className={`mt-auto py-2 rounded-lg text-white text-sm font-medium cursor-pointer transition-colors ${
                  sensores?.espLigado
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-green-600 hover:bg-green-700"
                }`}
              >
                {sensores?.espLigado ? "Desligar ESP" : "Ligar ESP"}
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}