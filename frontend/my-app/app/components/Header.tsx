// app/components/Header.tsx

interface HeaderProps {
  name: string
}

export default function Header({ name }: HeaderProps) {
  return (
    <header className="w-full bg-red-500 text-white px-6 py-4 shadow-md">
      <h1 className="text-2xl font-bold">{name}</h1>
    </header>
  )
}