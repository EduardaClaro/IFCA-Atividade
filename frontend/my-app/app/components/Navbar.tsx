// app/components/Navbar.tsx
"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"

import { logout, getSessao } from "../services/authService"
import { useEffect, useState } from "react"


export default function Navbar() {
  const router = useRouter()
  const pathname = usePathname()
  const [sessao, setSessao] = useState<any>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setSessao(getSessao())
    setMounted(true)
  }, [])

  function handleLogout() {
    logout()
    router.push("/login")
  }

  const links = [
    { href: "/dashboard", label: "Dashboard" },
    { href: "/usuarios", label: "Usuários" },
    { href: "/dispositivos", label: "Dispositivos" },
  ]

  return (
    <nav className="w-full bg-gradient-to-r from-[#18181b] via-[#111113] to-[#18181b] text-white px-8 py-4 flex items-center justify-between shadow-2xl border-b border-[#23232a]/60">
      <div className="flex items-center gap-10">
        <span className="text-2xl font-extrabold tracking-widest bg-gradient-to-r from-indigo-400 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent drop-shadow-lg select-none">
          CrudSensor
        </span>
        <div className="flex gap-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-xl text-base font-semibold transition-all duration-200
                ${pathname === link.href
                  ? "bg-gradient-to-r from-fuchsia-700 to-indigo-800 text-white shadow-lg"
                  : "text-gray-300 hover:text-white hover:bg-[#23232a] hover:scale-105"}
              `}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        {mounted && sessao && (
          <span className="text-gray-400 text-sm font-medium">Olá, {sessao.nome}</span>
        )}
        <button
          onClick={handleLogout}
          className="text-sm font-bold bg-gradient-to-r from-gray-800 to-gray-700 hover:from-pink-700 hover:to-fuchsia-700 px-4 py-2 rounded-xl transition-all duration-200 shadow-md border border-[#23232a]/40"
        >
          Sair
        </button>
      </div>
    </nav>
  )
}