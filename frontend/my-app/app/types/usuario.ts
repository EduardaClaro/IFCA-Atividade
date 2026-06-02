// app/types/usuario.ts

export interface Usuario {
  id: number
  nome: string
  email: string
  senha: string
}

export interface UsuarioForm {
  nome: string
  email: string
  senha: string
}

export interface Dispositivo {
  id: number
  nome: string
  tipo: string
  ip: string
  ativo: boolean
}

export interface DispositivoForm {
  nome: string
  tipo: string
  ip: string
  ativo: boolean
}

export interface SensorData {
  temperatura: number
  espLigado: boolean
  velocidade: number
  travaAberta: boolean
  pressao: number
  ultimaAtualizacao: string
}

export interface ComandoEscrita {
  abrirTrava?: boolean
  velocidade?: number
}

export interface LoginRequest {
  email: string
  senha: string
}

export interface LoginResponse {
  token: string
  nome: string
  email: string
}