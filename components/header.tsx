"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all ${
        isScrolled ? "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80" : "bg-background"
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold tracking-tight text-foreground">Leadmanager</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-6 md:flex">
          <button
            onClick={() => scrollToSection("como-funciona")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Cómo funciona
          </button>
          <button
            onClick={() => scrollToSection("beneficios")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Beneficios
          </button>
          <button
            onClick={() => scrollToSection("verticales")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Verticales
          </button>
          <button
            onClick={() => scrollToSection("preguntas")}
            className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Preguntas
          </button>
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/pre-registro" className="hidden md:block">
            <Button size="default" className="font-semibold">
              Quiero ser Leadmanager
            </Button>
          </Link>

          {/* Mobile Menu Button */}
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden" aria-label="Toggle menu">
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="border-t bg-background md:hidden">
          <nav className="container mx-auto flex flex-col gap-4 px-4 py-4">
            <button
              onClick={() => scrollToSection("como-funciona")}
              className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Cómo funciona
            </button>
            <button
              onClick={() => scrollToSection("beneficios")}
              className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Beneficios
            </button>
            <button
              onClick={() => scrollToSection("verticales")}
              className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Verticales
            </button>
            <button
              onClick={() => scrollToSection("preguntas")}
              className="text-left text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Preguntas
            </button>
            <Link href="/pre-registro">
              <Button size="default" className="w-full font-semibold">
                Quiero ser Leadmanager
              </Button>
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
