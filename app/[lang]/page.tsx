import { getDictionary } from '@/lib/i18n/dictionaries'
import { Locale } from '@/lib/i18n/config'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/hero-section'
import { IntroStatement } from '@/components/intro-statement'
import { AboutPreview } from '@/components/about-preview'
import { BridalExperience } from '@/components/bridal-experience'
import { QuoteSection } from '@/components/quote-section'
import { PortfolioGallery } from '@/components/portfolio-gallery'

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: Locale }>
}) {
  const { lang } = await params
  const dict = await getDictionary(lang)

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <IntroStatement />
        <AboutPreview />
        <BridalExperience />
        <QuoteSection />
        <PortfolioGallery />
      </main>
      <Footer />
    </>
  )
}
