import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { AboutHero } from "@/components/about/about-hero"
import { AboutJourney } from "@/components/about/about-journey"
import { AboutQuote } from "@/components/about/about-quote"
import { AboutExpertise } from "@/components/about/about-expertise"
import { AboutFunFacts } from "@/components/about/about-fun-facts"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <AboutHero />
      <AboutJourney />
      <AboutQuote />
      <AboutExpertise />
      <AboutFunFacts />
      <Footer />
    </main>
  )
}
