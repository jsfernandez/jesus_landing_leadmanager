"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowDown } from "lucide-react"

export function Hero() {
  const scrollToSection = () => {
    const element = document.getElementById("como-funciona")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="container mx-auto px-4 py-16 md:py-24 lg:py-32">
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4">
            <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Solucionas las necesidades de tus redes y familia, monetizando cada gestión
            </h1>
            <p className="text-lg text-muted-foreground text-pretty leading-relaxed sm:text-xl">
              Leadmanager te permite ayudar a tus redes y a empresas a cumplir sus objetivos —y recibe comisiones cuando
              se concreten las oportunidades.
            </p>
            <div className="flex items-center gap-2 rounded-lg bg-muted px-4 py-3">
              <p className="text-sm text-muted-foreground">
                Pilotaje 2026 · Acceso gratuito durante el piloto · Comisiones según oportunidades concretadas
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/pre-registro">
              <Button size="lg" className="w-full font-semibold sm:w-auto">
                Empezar pre-registro
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="w-full font-semibold sm:w-auto bg-transparent"
              onClick={scrollToSection}
            >
              <span>Ver cómo funciona</span>
              <ArrowDown className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        <div className="relative aspect-square lg:aspect-auto lg:h-[500px]">
          <img
            src="/personas-conectando-oportunidades-networking-colab.jpg"
            alt="Networking y colaboración"
            className="rounded-2xl object-cover w-full h-full shadow-xl"
          />
        </div>
      </div>
    </section>
  )
}
