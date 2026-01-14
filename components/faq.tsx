import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export function FAQ() {
  const faqs = [
    {
      question: "¿Necesito ser vendedor?",
      answer:
        "No necesitas ser vendedor profesional. Ser Leadmanager se trata de conectar personas y oportunidades de tu red de contactos. Lo importante es tu intención de ayudar y la consistencia.",
    },
    {
      question: "¿Qué significa ser Leadmanager?",
      answer:
        "Ser Leadmanager significa actuar como puente entre empresas que ofrecen servicios y personas o empresas de tu red que podrían necesitarlos. Ayudas a ambas partes a cumplir sus objetivos y recibes una comisión cuando la oportunidad se concreta.",
    },
    {
      question: "¿Cuándo se paga la comisión?",
      answer:
        "Las comisiones se pagan cuando las oportunidades se concretan. Cada caso es trazable y transparente, y la liquidación de comisiones se realiza según los términos acordados para cada vertical.",
    },
    {
      question: "¿Tiene costo participar?",
      answer:
        "Durante el piloto 2026, el acceso es completamente gratuito. No hay costos de inscripción ni tarifas mensuales para los participantes del pilotaje.",
    },
    {
      question: "¿Qué pasa si no tengo una red grande aún?",
      answer:
        "No necesitas una red grande para comenzar. Lo importante es la intención de ayudar y la consistencia. Puedes empezar con una red pequeña y crecer gradualmente mientras generas valor para las personas que conoces.",
    },
  ]

  return (
    <section id="preguntas" className="bg-muted/30 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl mb-4">
              Preguntas frecuentes
            </h2>
            <p className="text-lg text-muted-foreground text-pretty">
              Todo lo que necesitas saber sobre ser Leadmanager
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-semibold">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
