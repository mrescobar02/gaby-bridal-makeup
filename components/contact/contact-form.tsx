'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Locale } from '@/lib/i18n/config'
import { Send } from 'lucide-react'
import { usePathname } from 'next/navigation'

interface ContactFormProps {
  dict: {
    title: string
    titleEmphasis: string
    subtitle: string
    fullName: string
    fullNamePlaceholder: string
    email: string
    emailPlaceholder: string
    phone: string
    phonePlaceholder: string
    service: string
    servicePlaceholder: string
    serviceOptions: {
      bridal: string
      trial: string
      occasion: string
      lessons: string
      other: string
    }
    date: string
    dateFlexible: string
    message: string
    messagePlaceholder: string
    submit: string
    required: string
  }
  lang: Locale
}

export default function ContactForm({ dict, lang }: ContactFormProps) {
  const pathname = usePathname()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  })
  const [isDateFlexible, setIsDateFlexible] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Detectar idioma actual desde la URL
    const currentLang = pathname.startsWith('/es') ? 'es' : 'en'
    
    // Construir el mensaje de WhatsApp
    const serviceText = formData.service 
      ? dict.serviceOptions[formData.service as keyof typeof dict.serviceOptions] 
      : ''
    
    const greeting = currentLang === 'es' 
      ? 'Hola qué tal, mi nombre es'
      : 'Hello, my name is'
    
    const emailText = currentLang === 'es' ? 'mi correo es' : 'my email is'
    const interestText = currentLang === 'es' 
      ? 'me interesa solicitar un servicio de' 
      : "I'm interested in a service of"
    
    const eventText = currentLang === 'es'
      ? 'El evento se realizaría para'
      : 'The event would be on'
    
    const descriptionText = currentLang === 'es' ? 'Descripción' : 'Description'
    
    let message = `${greeting} ${formData.name}, ${emailText} ${formData.email}`
    
    if (formData.phone) {
      const phoneText = currentLang === 'es' ? 'mi teléfono es' : 'my phone is'
      message += `, ${phoneText} ${formData.phone}`
    }
    
    if (serviceText) {
      message += `, ${interestText} ${serviceText}`
    }
    
    // Solo incluir fecha si no es flexible y hay una fecha seleccionada
    if (!isDateFlexible && formData.date) {
      message += `\n\n${eventText} ${formData.date}`
    }
    
    if (formData.message) {
      message += `\n\n${descriptionText}:\n${formData.message}`
    }
    
    // Número de WhatsApp desde variable de entorno
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER
    
    if (!whatsappNumber) {
      console.error('WhatsApp number not configured')
      alert(currentLang === 'es' 
        ? 'Error: Número de WhatsApp no configurado' 
        : 'Error: WhatsApp number not configured')
      return
    }
    
    // Codificar el mensaje para URL
    const encodedMessage = encodeURIComponent(message)
    
    // Abrir WhatsApp
    window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank')
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  // Calcular fecha mínima según el servicio
  const getMinDate = () => {
    const today = new Date()
    let minDate = new Date(today)
    
    switch (formData.service) {
      case 'bridal': // Maquillaje de novia - mínimo 1 mes
        minDate.setMonth(minDate.getMonth() + 1)
        break
      case 'trial': // Prueba de novia - mínimo 1 semana
        minDate.setDate(minDate.getDate() + 7)
        break
      case 'occasion': // Ocasión especial - sin restricción
      case 'lessons': // Clases - sin restricción
      case 'other': // Otro - sin restricción
      default:
        minDate = today
        break
    }
    
    return minDate.toISOString().split('T')[0]
  }

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4">
              {dict.title} <em className="text-brown-500">{dict.titleEmphasis}</em>
            </h2>
            <p className="text-gray-600">
              {dict.subtitle}
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="name">{dict.fullName}{dict.required}</Label>
                <Input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder={dict.fullNamePlaceholder}
                  className="bg-cream-50/30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">{dict.email}{dict.required}</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder={dict.emailPlaceholder}
                  className="bg-cream-50/30"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="phone">{dict.phone}</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={dict.phonePlaceholder}
                  className="bg-cream-50/30"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="service">{dict.service}{dict.required}</Label>
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full rounded-md border border-input bg-cream-50/30 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">{dict.servicePlaceholder}</option>
                  <option value="bridal">{dict.serviceOptions.bridal}</option>
                  <option value="trial">{dict.serviceOptions.trial}</option>
                  <option value="occasion">{dict.serviceOptions.occasion}</option>
                  <option value="lessons">{dict.serviceOptions.lessons}</option>
                  <option value="other">{dict.serviceOptions.other}</option>
                </select>
              </div>
            </div>

            <div className="space-y-3">
              <Label htmlFor="date">{dict.date}</Label>
              <Input
                id="date"
                name="date"
                type="date"
                value={formData.date}
                onChange={handleChange}
                min={getMinDate()}
                disabled={isDateFlexible}
                className="bg-cream-50/30"
              />
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="dateFlexible"
                  checked={isDateFlexible}
                  onChange={(e) => {
                    setIsDateFlexible(e.target.checked)
                    if (e.target.checked) {
                      setFormData({ ...formData, date: '' })
                    }
                  }}
                  className="w-4 h-4 text-brown-600 border-gray-300 rounded focus:ring-brown-500"
                />
                <Label 
                  htmlFor="dateFlexible" 
                  className="font-normal text-sm text-gray-600 cursor-pointer"
                >
                  {dict.dateFlexible}
                </Label>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="message">{dict.message}{dict.required}</Label>
              <Textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder={dict.messagePlaceholder}
                rows={6}
                className="bg-cream-50/30 resize-none"
              />
            </div>

            <div className="text-center pt-4">
              <Button
                type="submit"
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white px-12 flex items-center gap-2 mx-auto"
              >
                <Send className="w-5 h-5" />
                {dict.submit}
              </Button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
