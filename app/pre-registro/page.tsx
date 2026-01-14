import { PreRegistroForm } from "@/components/pre-registro-form"

export const metadata = {
  title: "Pre-registro - Leadmanager",
  description: "Completa tu pre-registro para ser Leadmanager",
}

export default function PreRegistroPage() {
  return (
    <main className="min-h-screen bg-muted/30 py-12">
      <PreRegistroForm />
    </main>
  )
}
