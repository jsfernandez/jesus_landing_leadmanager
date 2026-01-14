import { DollarSign, Heart, Shield, Sparkles, Gift } from "lucide-react"
import { Card } from "@/components/ui/card"

export function Benefits() {
  const benefits = [
    {
      icon: DollarSign,
      title: "Ingreso adicional por comisiones",
      description: "Genera ingresos extra ayudando a conectar oportunidades reales de negocio.",
    },
    {
      icon: Heart,
      title: "Ayuda real a tu red",
      description: "Contribuye a que personas y empresas cumplan sus objetivos, proyectos y sueños.",
    },
    {
      icon: Shield,
      title: "Transparencia y trazabilidad",
      description: "Seguimiento claro de cada oportunidad desde el inicio hasta la concreción.",
    },
    {
      icon: Sparkles,
      title: "Eliges verticales donde te sientas cómodo",
      description: "Trabaja en las áreas que conoces y donde tu red tiene mayor potencial.",
    },
    {
      icon: Gift,
      title: "Sin costo durante el piloto",
      description: "Acceso gratuito durante todo el pilotaje 2026 para los primeros participantes.",
    },
  ]

  return (
    <section id="beneficios" className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="flex flex-col gap-12">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl mb-4">
              ¿Por qué ser Leadmanager?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
              Beneficios reales para ti y tu red de contactos
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon
              return (
                <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex flex-col gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
