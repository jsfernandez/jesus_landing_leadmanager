import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { TrustBand } from "@/components/trust-band"
import { HowItWorks } from "@/components/how-it-works"
import { Benefits } from "@/components/benefits"
import { Verticals } from "@/components/verticals"
import { FAQ } from "@/components/faq"
import { FinalCTA } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <TrustBand />
      <HowItWorks />
      <Benefits />
      <Verticals />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
