import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { IntroStatement } from "@/components/intro-statement"
import { GalleryGrid } from "@/components/gallery-grid"
import { AboutPreview } from "@/components/about-preview"
import { BridalExperience } from "@/components/bridal-experience"
import { QuoteSection } from "@/components/quote-section"
import { PortfolioGallery } from "@/components/portfolio-gallery"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f2f0]">
      <Header />
      <HeroSection />
      <IntroStatement />
      <GalleryGrid />
      <AboutPreview />
      <BridalExperience />
      <QuoteSection />
      <PortfolioGallery />
      <Footer />
    </main>
  )
}
