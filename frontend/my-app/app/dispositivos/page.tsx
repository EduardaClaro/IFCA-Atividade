// app/dispositivos/page.tsx
"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { estaLogado } from "../services/authService"
import {
  listarDispositivos,
  criarDispositivo,
  atualizarDispositivo,
  deletarDispositivo,
} from "../services/dispositivoService"
import { Dispositivo, DispositivoForm } from "../types/usuario"
import Navbar from "../components/Navbar"

const formVazio: DispositivoForm = { nome: "", tipo: "", ip: "", ativo: true }

export default function DispositivosPage() {
  const router = useRouter()
  const [dispositivos, setDispositivos] = useState<Dispositivo[]>([])
  const [carregando, setCarregando] = useState(true)
  const [form, setForm] = useState<DispositivoForm>(formVazio)
  const [erro, setErro] = useState("")
  const [sucesso, setSucesso] = useState("")
  const [enviando, setEnviando] = useState(false)
  const [modalAberto, setModalAberto] = useState(false)
  const [dispositivoSelecionado, setDispositivoSelecionado] = useState<Dispositivo | null>(null)
  const [formEdicao, setFormEdicao] = useState<DispositivoForm>(formVazio)

  useEffect(() => {
    if (!estaLogado()) { router.push("/login"); return }
    carregar()
  }, [])

  async function carregar() {
    try {
      setCarregando(true)
      const dados = await listarDispositivos()
      setDispositivos(dados)
    } catch {
      setErro("Erro ao carregar dispositivos.")
    } finally {
      setCarregando(false)
    }
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const val = e.target.type === "checkbox"
      ? (e.target as HTMLInputElement).checked
      : e.target.value
    setForm({ ...form, [e.target.name]: val })
  }

  async function handleCriar() {
    setErro(""); setSucesso("")
    if (!form.nome) { setErro("Nome é obrigatório."); return }
    try {
      setEnviando(true)
      await criarDispositivo(form)
      setSucesso("Dispositivo criado com sucesso!")
      setForm(formVazio)
      carregar()
    } catch (e: any) {
      setErro(e.message)
    } finally {
      setEnviando(false)
    }
  }

  function abrirModal(d: Dispositivo) {
    setDispositivoSelecionado(d)
    setFormEdicao({ nome: d.nome, tipo: d.tipo, ip: d.ip, ativo: d.ativo })
    setModalAberto(true)
  }

  function handleChangeEdicao(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const val = e.target.type === "checkbox"
      ? (e.target as HTMLInputElement).checked
      : e.target.value
    setFormEdicao({ ...formEdicao, [e.target.name]: val })
  }

  async function handleConfirmarEdicao() {
    if (!dispositivoSelecionado) return
    try {
      setEnviando(true)
      await atualizarDispositivo(dispositivoSelecionado.id, formEdicao)
      setModalAberto(false)
      carregar()
    } catch (e: any) {
      setErro(e.message)
    } finally {
      setEnviando(false)
    }
  }

  async function handleDeletar(id: number) {
    if (!confirm("Deletar este dispositivo?")) return
    try {
      await deletarDispositivo(id)
      carregar()
    } catch (e: any) {
      setErro(e.message)
    }
  }

  const inputClass = "p-3 rounded-lg border border-gray-700 bg-[#23232a] text-gray-100 outline-none focus:ring-2 focus:ring-fuchsia-500 w-full"

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#18181b] via-[#23232a] to-[#111113]">
      <Navbar />
      <main className="p-6 max-w-6xl mx-auto">
        <h1 className="text-3xl font-extrabold mb-8 bg-gradient-to-r from-fuchsia-400 via-indigo-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
          Gerenciar Dispositivos
        </h1>
        <div className="flex gap-8 flex-col lg:flex-row">
          {/* Formulário de criação */}
          <div className="bg-[#2d2d36] rounded-xl shadow-xl border border-[#23232a]/60 p-6 flex flex-col gap-4 w-full lg:w-80 shrink-0">
            <h2 className="text-lg font-semibold mb-2">Novo Dispositivo</h2>
            {erro && <div className="text-red-200 bg-red-900/40 border border-red-800 rounded p-2 text-sm animate-pulse">{erro}</div>}
            {sucesso && <div className="text-green-200 bg-green-900/40 border border-green-800 rounded p-2 text-sm animate-fade-in">{sucesso}</div>}
            <input name="nome" value={form.nome} onChange={handleChange} placeholder="Nome (ex: ESP32-01)" className={inputClass} />
            <input name="tipo" value={form.tipo} onChange={handleChange} placeholder="Tipo (ex: ESP32, Arduino)" className={inputClass} />
            <input name="ip" value={form.ip} onChange={handleChange} placeholder="IP (ex: 192.168.1.100)" className={inputClass} />
            <label className="flex items-center gap-2 text-sm text-gray-300">
              <input type="checkbox" name="ativo" checked={form.ativo} onChange={handleChange} className="w-4 h-4 accent-fuchsia-500" />
              Ativo
            </label>
            <button
              onClick={handleCriar}
              disabled={enviando}
              className="py-2 px-4 text-white rounded-lg bg-gradient-to-r from-indigo-700 via-fuchsia-700 to-pink-700 hover:opacity-90 disabled:opacity-50 cursor-pointer font-semibold shadow"
            >
              {enviando ? "Salvando..." : "Cadastrar"}
            </button>
          </div>
          {/* Lista de dispositivos */}
          <div className="flex-1 flex flex-col gap-4">
            {carregando && <p className="text-gray-400">Carregando...</p>}
            {!carregando && dispositivos.length === 0 && (
              <div className="bg-[#2d2d36] rounded-xl shadow-xl border border-[#23232a]/60 p-8 text-center text-gray-400">
                Nenhum dispositivo cadastrado ainda.
              </div>
            )}
            {dispositivos.map((d) => (
              <div key={d.id} className="bg-[#23232a] border border-gray-700 rounded-xl shadow p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${d.ativo ? "bg-green-400" : "bg-gray-500"}`}></span>
                    <h3 className="font-semibold text-gray-100">{d.nome}</h3>
                    <span className="text-xs bg-[#2d2d36] text-fuchsia-300 px-2 py-0.5 rounded border border-fuchsia-900/40">{d.tipo}</span>
                  </div>
                  <p className="text-xs text-gray-400">Status: {d.ativo ? "Ativo" : "Inativo"}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => abrirModal(d)}
                    className="px-3 py-1.5 bg-gradient-to-r from-blue-700 to-indigo-700 text-white text-sm rounded-lg cursor-pointer transition-colors hover:opacity-90"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => handleDeletar(d.id)}
                    className="px-3 py-1.5 bg-gradient-to-r from-red-700 to-pink-700 text-white text-sm rounded-lg cursor-pointer transition-colors hover:opacity-90"
                  >
                    Deletar
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Modal de edição */}
      {modalAberto && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
          <div className="bg-[#23232a] border border-[#23232a]/60 rounded-2xl shadow-2xl p-8 w-full max-w-md flex flex-col gap-4">
            <h2 className="text-xl font-semibold text-gray-100 mb-2">Editar Dispositivo</h2>
            <input name="nome" value={formEdicao.nome} onChange={handleChangeEdicao} placeholder="Nome" className={inputClass} />
            <input name="tipo" value={formEdicao.tipo} onChange={handleChangeEdicao} placeholder="Tipo" className={inputClass} />
            <input name="ip" value={formEdicao.ip} onChange={handleChangeEdicao} placeholder="IP" className={inputClass} />
            <label className="flex items-center gap-2 text-sm text-gray-300">
              <input type="checkbox" name="ativo" checked={formEdicao.ativo} onChange={handleChangeEdicao} className="w-4 h-4 accent-fuchsia-500" />
              Ativo
            </label>
            <div className="flex gap-3 justify-end">
              <button
                onClick={handleConfirmarEdicao}
                disabled={enviando}
                className="px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-700 text-white rounded-lg cursor-pointer disabled:opacity-50 transition-colors hover:opacity-90"
              >
                {enviando ? "Salvando..." : "Confirmar"}
              </button>
              <button
                onClick={() => setModalAberto(false)}
                className="px-4 py-2 bg-gradient-to-r from-red-700 to-pink-700 text-white rounded-lg cursor-pointer transition-colors hover:opacity-90"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}