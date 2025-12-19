import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ServicesHero } from "@/components/services/services-hero"
import { ServiceCards } from "@/components/services/service-cards"
import { BookingProcess } from "@/components/services/booking-process"
import { TestimonialSection } from "@/components/services/testimonial-section"

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ServicesHero />
      <ServiceCards />
      <TestimonialSection />
      <BookingProcess />
      <Footer />
    </main>
  )
}
