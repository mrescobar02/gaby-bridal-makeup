import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BridalHero } from "@/components/bridal/bridal-hero"
import { BridalProcess } from "@/components/bridal/bridal-process"
import { BridalTrial } from "@/components/bridal/bridal-trial"
import { BridalWeddingDay } from "@/components/bridal/bridal-wedding-day"
import { BridalCTA } from "@/components/bridal/bridal-cta"

export default function BridalPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <BridalHero />
      <BridalProcess />
      <BridalTrial />
      <BridalWeddingDay />
      <BridalCTA />
      <Footer />
    </main>
  )
}
