import Link from "next/link"
import { Button } from "@/components/ui/button"

export function FinalCTA() {
  return (
    <section className="container mx-auto px-4 py-16 md:py-24">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl mb-6">
          Tu red tiene oportunidades. Conviértelas en impacto y comisión.
        </h2>
        <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
          Únete al piloto 2026 y comienza a generar ingresos ayudando a tu red
        </p>
        <Link href="/pre-registro">
          <Button size="lg" className="font-semibold text-base px-8">
            Quiero ser Leadmanager
          </Button>
        </Link>
      </div>
    </section>
  )
}
