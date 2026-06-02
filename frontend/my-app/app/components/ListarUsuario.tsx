// app/components/ListarUsuario.tsx
"use client"

import { useState, useEffect } from "react"
import { Usuario, UsuarioForm } from "../types/usuario"
import {
  listarUsuarios,
  atualizarUsuario,
  deletarUsuario,
} from "../services/usuarioService"

interface ListarUsuarioProps {
  atualizar: number   // muda quando um novo usuário é criado
}

export default function ListarUsuario({ atualizar }: ListarUsuarioProps) {
  const [usuarios, setUsuarios] = useState<Usuario[]>([])
  const [carregando, setCarregando] = useState(true)
  const [erro, setErro] = useState("")

  // Modal de edição
  const [modalAberto, setModalAberto] = useState(false)
  const [usuarioSelecionado, setUsuarioSelecionado] = useState<Usuario | null>(null)
  const [formEdicao, setFormEdicao] = useState<UsuarioForm>({
    nome: "",
    email: "",
    senha: "",
  })
  const [erroEdicao, setErroEdicao] = useState("")
  const [salvando, setSalvando] = useState(false)

  // Carregar usuários ao montar e quando `atualizar` mudar
  useEffect(() => {
    carregarUsuarios()
  }, [atualizar])

  async function carregarUsuarios() {
    try {
      setCarregando(true)
      const dados = await listarUsuarios()
      setUsuarios(dados)
      setErro("")
    } catch {
      setErro("Erro ao carregar usuários. Verifique se o backend está rodando.")
    } finally {
      setCarregando(false)
    }
  }

  function abrirModal(usuario: Usuario) {
    setUsuarioSelecionado(usuario)
    setFormEdicao({ nome: usuario.nome, email: usuario.email, senha: usuario.senha })
    setErroEdicao("")
    setModalAberto(true)
  }

  function handleChangeEdicao(e: React.ChangeEvent<HTMLInputElement>) {
    setFormEdicao({ ...formEdicao, [e.target.name]: e.target.value })
  }

  async function handleConfirmar() {
    if (!usuarioSelecionado) return
    setErroEdicao("")

    try {
      setSalvando(true)
      await atualizarUsuario(usuarioSelecionado.id, formEdicao)
      setModalAberto(false)
      carregarUsuarios()
    } catch (e: any) {
      setErroEdicao(e.message)
    } finally {
      setSalvando(false)
    }
  }

  async function handleDeletar(id: number) {
    if (!confirm("Tem certeza que deseja deletar este usuário?")) return
    try {
      await deletarUsuario(id)
      carregarUsuarios()
    } catch (e: any) {
      alert(e.message)
    }
  }

  return (
    <div className="w-full md:w-[32rem] max-h-[88vh] overflow-y-auto bg-[#2d2d36] text-gray-100 rounded-xl flex flex-col gap-4 p-6 shadow-xl border border-[#23232a]/60">
      <h2 className="text-xl font-semibold mb-2">Lista de Usuários</h2>
      {carregando && <p className="text-gray-400">Carregando...</p>}
      {erro && <p className="text-red-200 bg-red-900/40 border border-red-800 rounded p-2 text-sm animate-pulse">{erro}</p>}
      {!carregando && !erro && usuarios.length === 0 && (
        <p className="text-gray-400">Nenhum usuário cadastrado ainda.</p>
      )}
      <div className="flex flex-col items-center gap-4 w-full">
        {usuarios.map((usuario, index) => (
          <div
            key={usuario.id}
            className="bg-[#23232a] border border-gray-700 rounded-lg p-4 flex flex-col gap-2 min-h-[120px] w-full max-w-md"
          >
            <h2 className="text-lg font-semibold mb-1">Usuário #{index + 1}</h2>
            <div>
              <p className="font-medium">{usuario.nome}</p>
            </div>
            <div className="flex gap-4">
              <p>Email:</p>
              <p className="font-black">{usuario.email}</p>
            </div>
            <div className="flex gap-4">
              <p>Senha:</p>
              <p className="font-black">{usuario.senha}</p>
            </div>
          </div>
        ))}
      </div>
      {usuarios.length > 0 && (
        <div className="flex w-full justify-center gap-6 mt-8">
          <button
            onClick={() => abrirModal(usuarios[0])}
            className="rounded-lg px-6 py-2 text-base bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-semibold shadow-lg hover:opacity-90 transition-colors"
          >
            Editar Primeiro
          </button>
          <button
            onClick={() => handleDeletar(usuarios[0].id)}
            className="rounded-lg px-6 py-2 text-base bg-gradient-to-r from-red-700 to-pink-700 text-white font-semibold shadow-lg hover:opacity-90 transition-colors"
          >
            Deletar Primeiro
          </button>
        </div>
      )}

      {/* Modal de Edição */}
      {modalAberto && (
        <div className="w-screen h-screen inset-0 fixed bg-black/60 flex justify-center items-center z-50">
          <div className="w-[90vw] max-w-md h-fit rounded-2xl shadow-2xl bg-[#23232a] border border-[#23232a]/60 flex flex-col px-8 py-6 gap-6">
            <h2 className="text-xl font-semibold text-gray-100 mb-2">Editar Usuário</h2>
            {erroEdicao && (
              <p className="text-red-200 bg-red-900/40 border border-red-800 rounded p-2 text-sm animate-pulse">
                {erroEdicao}
              </p>
            )}
            <div className="flex flex-col gap-4">
              <input
                type="text"
                name="nome"
                value={formEdicao.nome}
                onChange={handleChangeEdicao}
                placeholder="Novo Nome"
                className="p-4 rounded-lg border border-gray-700 bg-[#23232a] text-gray-100 outline-none focus:ring-2 focus:ring-fuchsia-500"
              />
              <input
                type="email"
                name="email"
                value={formEdicao.email}
                onChange={handleChangeEdicao}
                placeholder="Novo email"
                className="p-4 rounded-lg border border-gray-700 bg-[#23232a] text-gray-100 outline-none focus:ring-2 focus:ring-fuchsia-500"
              />
              <input
                type="password"
                name="senha"
                value={formEdicao.senha}
                onChange={handleChangeEdicao}
                placeholder="Nova Senha"
                className="p-4 rounded-lg border border-gray-700 bg-[#23232a] text-gray-100 outline-none focus:ring-2 focus:ring-fuchsia-500"
              />
              <div className="flex gap-8 justify-end w-full mt-2">
                <button
                  onClick={handleConfirmar}
                  disabled={salvando}
                  className="rounded-lg px-4 py-2 bg-gradient-to-r from-blue-700 to-indigo-700 text-white font-semibold shadow hover:opacity-90 transition-colors disabled:opacity-50"
                >
                  {salvando ? "Salvando..." : "Confirmar"}
                </button>
                <button
                  onClick={() => setModalAberto(false)}
                  className="rounded-lg px-4 py-2 bg-gradient-to-r from-red-700 to-pink-700 text-white font-semibold shadow hover:opacity-90 transition-colors"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}