"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navigation = [
    { name: "Inicio", href: "/" },
    { name: "Recetas", href: "/recetas" },
    { name: "Ingredientes", href: "/ingredientes" },
    { name: "Chefs", href: "/chefs" },
    { name: "Restaurantes", href: "/restaurantes" },
    { name: "Servicios", href: "/servicios" },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-[oklch(0.20_0_0)] backdrop-blur supports-[backdrop-filter]:bg-[oklch(0.20_0_0)]/95">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8" aria-label="Global">
        {/* Logo */}
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="text-2xl font-bold tracking-tight text-white">SuperFood</span>
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex lg:hidden">
          <button
            type="button"
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="sr-only">Abrir menú</span>
            {mobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Desktop navigation */}
        <div className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-medium leading-6 text-white/90 transition-colors hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Desktop login button */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <Link href="/auth">
            <Button variant="secondary" size="sm" className="bg-white/10 text-white hover:bg-white/20">
              Iniciar sesión
            </Button>
          </Link>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden">
          <div className="space-y-2 bg-[oklch(0.18_0_0)] px-4 pb-4 pt-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block rounded-lg px-3 py-2 text-base font-medium leading-7 text-white/90 hover:bg-white/10"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="secondary" className="w-full bg-white/10 text-white hover:bg-white/20">
                Iniciar sesión
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
