import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import ContactHero from '@/components/contact/contact-hero'
import ContactForm from '@/components/contact/contact-form'
import ContactInfo from '@/components/contact/contact-info'
import ContactCTA from '@/components/contact/contact-cta'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <ContactHero />
      <ContactForm />
      <ContactInfo />
      <ContactCTA />
      <Footer />
    </main>
  )
}
