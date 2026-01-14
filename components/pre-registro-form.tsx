"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react"
import Link from "next/link"

type FormData = {
  motivacion: string
  descripcion: string
  descripcionOtro: string
  areasInteres: string[]
  areasInteresOtro: string
  rubroEspecifico: string
  areaPrincipal: string
  areaPrincipalOtro: string
  interesPiloto: string
  nivelRed: string
  canalesConexion: string[]
  canalesConexionOtro: string
  tiempoDisponible: string
  alineamiento: string
  nombre: string
  email: string
  telefono: string
  ciudad: string
  grupoWhatsApp: string
}

export function PreRegistroForm() {
  const [step, setStep] = useState(1)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [formData, setFormData] = useState<FormData>({
    motivacion: "",
    descripcion: "",
    descripcionOtro: "",
    areasInteres: [],
    areasInteresOtro: "",
    rubroEspecifico: "",
    areaPrincipal: "",
    areaPrincipalOtro: "",
    interesPiloto: "",
    nivelRed: "",
    canalesConexion: [],
    canalesConexionOtro: "",
    tiempoDisponible: "",
    alineamiento: "",
    nombre: "",
    email: "",
    telefono: "",
    ciudad: "",
    grupoWhatsApp: "",
  })

  const totalSteps = 6
  const progress = (step / totalSteps) * 100

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }

  

const handleSubmit = async () => {
  setIsSubmitting(true)
  setSubmitError(null)
  const api_url = process.env.NEXT_PUBLIC_API_URL || ""

  if (!api_url) {
    setSubmitError("La URL del servidor no está configurada.")
    setIsSubmitting(false)
    return
  }

  try {
    const res = await fetch(api_url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })

    if (!res.ok) {
      // intenta leer mensaje del backend si existe
      let msg = "No se pudo enviar el formulario."
      try {
        const data = await res.json()
        msg = data?.message || msg
      } catch {}
      throw new Error(msg)
    }

    setIsSubmitted(true)
    window.scrollTo({ top: 0, behavior: "smooth" })
  } catch (e: any) {
    setSubmitError(e?.message ?? "Error inesperado.")
  } finally {
    setIsSubmitting(false)
  }
}


  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleArrayValue = (field: keyof FormData, value: string) => {
    const currentArray = formData[field] as string[]
    if (currentArray.includes(value)) {
      updateFormData(
        field,
        currentArray.filter((item) => item !== value),
      )
    } else {
      updateFormData(field, [...currentArray, value])
    }
  }

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="border-2">
          <CardContent className="pt-12 pb-12 text-center">
            <div className="flex justify-center mb-6">
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                <CheckCircle2 className="h-10 w-10 text-primary" />
              </div>
            </div>
            <h2 className="text-3xl font-bold mb-4">¡Listo!</h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty">
              Te contactaremos para los siguientes pasos del piloto.
            </p>
            {formData.grupoWhatsApp === "si" && (
              <p className="text-muted-foreground mb-8">
                Te enviaremos pronto el enlace al grupo de Leadmanagers del piloto.
              </p>
            )}
            <Link href="/">
              <Button size="lg">Volver al inicio</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 max-w-2xl">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">
                Paso {step} de {totalSteps}
              </span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
          <CardTitle className="text-2xl">Pre-registro Leadmanager</CardTitle>
          <CardDescription className="text-base">
            Este pre-registro nos ayuda a priorizar verticales y armar el piloto.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Step 1: Perfil e intención */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-semibold">¿Qué te motiva a ser Leadmanager?</Label>
                <RadioGroup value={formData.motivacion} onValueChange={(value) => updateFormData("motivacion", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ingresos" id="ingresos" />
                    <Label htmlFor="ingresos" className="font-normal cursor-pointer">
                      Generar ingresos extra
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ayudar" id="ayudar" />
                    <Label htmlFor="ayudar" className="font-normal cursor-pointer">
                      Ayudar a mi red conectando oportunidades
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ambos" id="ambos" />
                    <Label htmlFor="ambos" className="font-normal cursor-pointer">
                      Ambos
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="saber-mas" id="saber-mas" />
                    <Label htmlFor="saber-mas" className="font-normal cursor-pointer">
                      Solo quiero saber más
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">¿Cómo te describirías mejor?</Label>
                <RadioGroup
                  value={formData.descripcion}
                  onValueChange={(value) => updateFormData("descripcion", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="ventas" id="ventas" />
                    <Label htmlFor="ventas" className="font-normal cursor-pointer">
                      Ventas
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="emprendedor" id="emprendedor" />
                    <Label htmlFor="emprendedor" className="font-normal cursor-pointer">
                      Emprendedor(a)
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="empresa-no-ventas" id="empresa-no-ventas" />
                    <Label htmlFor="empresa-no-ventas" className="font-normal cursor-pointer">
                      Empresa no ventas
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="independiente" id="independiente" />
                    <Label htmlFor="independiente" className="font-normal cursor-pointer">
                      Independiente
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="otro" id="otro" />
                    <Label htmlFor="otro" className="font-normal cursor-pointer">
                      Otro
                    </Label>
                  </div>
                </RadioGroup>
                {formData.descripcion === "otro" && (
                  <div className="mt-3 ml-6">
                    <Input
                      placeholder="Especifica..."
                      value={formData.descripcionOtro}
                      onChange={(e) => updateFormData("descripcionOtro", e.target.value)}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 2: Afinidad por vertical */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  ¿En qué áreas te sientes más cómodo recomendando o conectando oportunidades? (elige varias)
                </Label>
                <div className="space-y-2">
                  {[
                    "Energía y sustentabilidad",
                    "Construcción / hogar / remodelación",
                    "Servicios para empresas (B2B)",
                    "Retail / comercio",
                    "Alimentos / producción",
                    "Salud / bienestar",
                    "Educación / capacitación",
                    "Finanzas / seguros",
                    "Tecnología / software",
                    "Logística / transporte",
                    "Otro",
                  ].map((area) => (
                    <div key={area} className="flex items-center space-x-2">
                      <Checkbox
                        id={area}
                        checked={formData.areasInteres.includes(area)}
                        onCheckedChange={() => toggleArrayValue("areasInteres", area)}
                      />
                      <Label htmlFor={area} className="font-normal cursor-pointer">
                        {area}
                      </Label>
                    </div>
                  ))}
                </div>
                {formData.areasInteres.includes("Otro") && (
                  <div className="mt-3 ml-6">
                    <Input
                      placeholder="Especifica otras áreas..."
                      value={formData.areasInteresOtro}
                      onChange={(e) => updateFormData("areasInteresOtro", e.target.value)}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Label htmlFor="rubro" className="text-base font-semibold">
                  ¿Qué rubro o tipo de empresa específico conoces mejor?
                </Label>
                <Textarea
                  id="rubro"
                  placeholder="Describe el rubro o industria que mejor conoces..."
                  value={formData.rubroEspecifico}
                  onChange={(e) => updateFormData("rubroEspecifico", e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          )}

          {/* Step 3: Área principal y piloto actual */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  Si tuvieras que partir por una sola área en el piloto, ¿cuál elegirías?
                </Label>
                <RadioGroup
                  value={formData.areaPrincipal}
                  onValueChange={(value) => updateFormData("areaPrincipal", value)}
                >
                  {[
                    "Energía y sustentabilidad",
                    "Construcción / hogar / remodelación",
                    "Servicios para empresas (B2B)",
                    "Retail / comercio",
                    "Alimentos / producción",
                    "Salud / bienestar",
                    "Educación / capacitación",
                    "Finanzas / seguros",
                    "Tecnología / software",
                    "Logística / transporte",
                    "Otro",
                  ].map((area) => (
                    <div key={area} className="flex items-center space-x-2">
                      <RadioGroupItem value={area} id={`principal-${area}`} />
                      <Label htmlFor={`principal-${area}`} className="font-normal cursor-pointer">
                        {area}
                      </Label>
                    </div>
                  ))}
                </RadioGroup>
                {formData.areaPrincipal === "Otro" && (
                  <div className="mt-3 ml-6">
                    <Input
                      placeholder="Especifica el área..."
                      value={formData.areaPrincipalOtro}
                      onChange={(e) => updateFormData("areaPrincipalOtro", e.target.value)}
                    />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Red y canales */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  ¿Qué tan conectada está tu red con empresas o personas que podrían necesitar estos servicios?
                </Label>
                <RadioGroup value={formData.nivelRed} onValueChange={(value) => updateFormData("nivelRed", value)}>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="muy" id="muy" />
                    <Label htmlFor="muy" className="font-normal cursor-pointer">
                      Muy conectada
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="moderada" id="moderada" />
                    <Label htmlFor="moderada" className="font-normal cursor-pointer">
                      Moderada
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="poca" id="poca" />
                    <Label htmlFor="poca" className="font-normal cursor-pointer">
                      Poca
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="construyendo" id="construyendo" />
                    <Label htmlFor="construyendo" className="font-normal cursor-pointer">
                      Construyéndola
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  ¿Dónde te resulta más fácil recomendar o conectar oportunidades? (elige varias)
                </Label>
                <div className="space-y-2">
                  {["WhatsApp", "LinkedIn", "Redes personales", "Eventos", "Comunidad", "Otro"].map((canal) => (
                    <div key={canal} className="flex items-center space-x-2">
                      <Checkbox
                        id={canal}
                        checked={formData.canalesConexion.includes(canal)}
                        onCheckedChange={() => toggleArrayValue("canalesConexion", canal)}
                      />
                      <Label htmlFor={canal} className="font-normal cursor-pointer">
                        {canal}
                      </Label>
                    </div>
                  ))}
                </div>
                {formData.canalesConexion.includes("Otro") && (
                  <div className="mt-3 ml-6">
                    <Input
                      placeholder="Especifica otros canales..."
                      value={formData.canalesConexionOtro}
                      onChange={(e) => updateFormData("canalesConexionOtro", e.target.value)}
                    />
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">¿Cuánto tiempo te gustaría dedicarle semanalmente?</Label>
                <RadioGroup
                  value={formData.tiempoDisponible}
                  onValueChange={(value) => updateFormData("tiempoDisponible", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="1-2h" id="1-2h" />
                    <Label htmlFor="1-2h" className="font-normal cursor-pointer">
                      1–2 horas
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="3-5h" id="3-5h" />
                    <Label htmlFor="3-5h" className="font-normal cursor-pointer">
                      3–5 horas
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="6+h" id="6+h" />
                    <Label htmlFor="6+h" className="font-normal cursor-pointer">
                      6+ horas
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="depende" id="depende" />
                    <Label htmlFor="depende" className="font-normal cursor-pointer">
                      Depende de las oportunidades
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Step 5: Alineamiento con modelo */}
          {step === 5 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  Durante el piloto, el acceso será gratuito y las empresas pagan comisiones por oportunidades
                  concretadas. ¿Te hace sentido?
                </Label>
                <RadioGroup
                  value={formData.alineamiento}
                  onValueChange={(value) => updateFormData("alineamiento", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="si" id="si" />
                    <Label htmlFor="si" className="font-normal cursor-pointer">
                      Sí
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="si-entender" id="si-entender" />
                    <Label htmlFor="si-entender" className="font-normal cursor-pointer">
                      Sí, pero quiero entender más
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no-seguro" id="no-seguro" />
                    <Label htmlFor="no-seguro" className="font-normal cursor-pointer">
                      No estoy seguro
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="no" />
                    <Label htmlFor="no" className="font-normal cursor-pointer">
                      No me interesa
                    </Label>
                  </div>
                </RadioGroup>
              </div>
            </div>
          )}

          {/* Step 6: Datos de contacto */}
          {step === 6 && (
            <div className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="nombre" className="text-base font-semibold">
                  Nombre completo
                </Label>
                <Input
                  id="nombre"
                  type="text"
                  placeholder="Tu nombre"
                  value={formData.nombre}
                  onChange={(e) => updateFormData("nombre", e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="email" className="text-base font-semibold">
                  Email
                </Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => updateFormData("email", e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="telefono" className="text-base font-semibold">
                  Teléfono
                </Label>
                <Input
                  id="telefono"
                  type="tel"
                  placeholder="+56 9 1234 5678"
                  value={formData.telefono}
                  onChange={(e) => updateFormData("telefono", e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="ciudad" className="text-base font-semibold">
                  Ciudad/Región
                </Label>
                <Input
                  id="ciudad"
                  type="text"
                  placeholder="Santiago, Chile"
                  value={formData.ciudad}
                  onChange={(e) => updateFormData("ciudad", e.target.value)}
                />
              </div>

              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  (Recomendado) ¿Quieres entrar al grupo de Leadmanagers del piloto?
                </Label>
                <RadioGroup
                  value={formData.interesPiloto}
                  onValueChange={(value) => updateFormData("interesPiloto", value)}
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="si" id="grupo-si" />
                    <Label htmlFor="grupo-si" className="font-normal cursor-pointer">
                      Sí
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="no" id="grupo-no" />
                    <Label htmlFor="grupo-no" className="font-normal cursor-pointer">
                      No
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div className="rounded-lg bg-muted p-4">
                <p className="text-sm text-muted-foreground">
                  Tus datos se usan solo para contactarte sobre el piloto. Respetamos tu privacidad.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-6 border-t">
            <Button variant="outline" onClick={handleBack} disabled={step === 1}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Anterior
            </Button>

            {step < totalSteps ? (
              <Button onClick={handleNext}>
                Siguiente
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            ) : (
              <Button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? "Enviando..." : "Enviar pre-registro"}
              </Button>
              
            )}
            {submitError && (
              <div className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">
                {submitError}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
