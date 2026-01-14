import { CheckCircle, Target, TrendingUp } from "lucide-react"
import { Card } from "@/components/ui/card"

export function TrustBand() {
  const features = [
    {
      icon: CheckCircle,
      title: "Acceso gratuito en piloto",
      description: "Sin costos durante el pilotaje 2026",
    },
    {
      icon: Target,
      title: "Oportunidades reales por vertical",
      description: "Conecta negocios en áreas que conoces",
    },
    {
      icon: TrendingUp,
      title: "Proceso simple y trazable",
      description: "Seguimiento claro de cada oportunidad",
    },
  ]

  return (
    <section className="border-y bg-muted/30 py-12">
      <div className="container mx-auto px-4">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card key={index} className="flex items-start gap-4 p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
