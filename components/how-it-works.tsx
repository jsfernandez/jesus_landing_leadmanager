import { UserPlus, Network, Coins } from "lucide-react"

export function HowItWorks() {
  const steps = [
    {
      icon: UserPlus,
      title: "Te pre-registras y eliges tus áreas",
      description: "Completa el formulario y selecciona las verticales donde te sientes más cómodo recomendando.",
    },
    {
      icon: Network,
      title: "Recibes ofertas y conectas oportunidades de tu red",
      description: "Te compartimos oportunidades relevantes que puedes conectar con personas o empresas de tu red.",
    },
    {
      icon: Coins,
      title: "Cuando se concreta, recibes comisión",
      description: "Cada oportunidad concretada se registra y liquidas la comisión correspondiente.",
    },
  ]

  return (
    <section id="como-funciona" className="container mx-auto px-4 py-16 md:py-24">
      <div className="flex flex-col gap-12">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl mb-4">Cómo funciona</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Un proceso simple en 3 pasos para comenzar a generar ingresos ayudando a tu red
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative flex flex-col items-center text-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
                  <Icon className="h-8 w-8" />
                </div>
                <div className="absolute -top-2 -right-2 flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground text-sm font-bold">
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-pretty leading-relaxed">{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
