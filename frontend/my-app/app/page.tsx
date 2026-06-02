// app/page.tsx
"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { estaLogado } from "./services/authService"

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    if (estaLogado()) {
      router.push("/dashboard")
    } else {
      router.push("/login")
    }
  }, [])

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center">
      <p className="text-white text-lg">Redirecionando...</p>
    </div>
  )
}