import {
  Zap,
  Building,
  Briefcase,
  ShoppingCart,
  Package,
  Heart,
  GraduationCap,
  DollarSign,
  Code,
  Truck,
} from "lucide-react"

export function Verticals() {
  const verticals = [
    { icon: Zap, label: "Energía y sustentabilidad" },
    { icon: Building, label: "Construcción / hogar" },
    { icon: Briefcase, label: "Servicios B2B" },
    { icon: ShoppingCart, label: "Retail / comercio" },
    { icon: Package, label: "Alimentos / producción" },
    { icon: Heart, label: "Salud / bienestar" },
    { icon: GraduationCap, label: "Educación" },
    { icon: DollarSign, label: "Finanzas / seguros" },
    { icon: Code, label: "Tecnología / software" },
    { icon: Truck, label: "Logística / transporte" },
  ]

  return (
    <section id="verticales" className="container mx-auto px-4 py-16 md:py-24">
      <div className="flex flex-col gap-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl mb-4">
            Verticales del piloto
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            El piloto se enfocará en verticales específicas y tu pre-registro nos ayuda a priorizarlas
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {verticals.map((vertical, index) => {
            const Icon = vertical.icon
            return (
              <div
                key={index}
                className="flex flex-col items-center gap-3 rounded-xl border bg-card p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <p className="text-sm font-medium leading-tight">{vertical.label}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
