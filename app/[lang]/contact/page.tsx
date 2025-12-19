import { getDictionary } from '@/lib/i18n/dictionaries'
import { Locale } from '@/lib/i18n/config'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import ContactHero from '@/components/contact/contact-hero'
import ContactForm from '@/components/contact/contact-form'
import ContactInfo from '@/components/contact/contact-info'
import ContactCTA from '@/components/contact/contact-cta'

export default async function ContactPage({
  params,
}: {
  params: { lang: Locale }
}) {
  const dict = await getDictionary(params.lang)

  return (
    <>
      <Header />
      <main>
        <ContactHero dict={dict.contact.hero} />
        <ContactForm dict={dict.contact.form} lang={params.lang} />
        <ContactInfo dict={dict.contact.info} />
        <ContactCTA dict={dict.contact.cta} lang={params.lang} />
      </main>
      <Footer />
    </>
  )
}
