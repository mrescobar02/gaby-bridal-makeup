'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Locale } from '@/lib/i18n/config'
import { Send, ChevronDown } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { countryCodes, countryCodeToDialCode } from '@/lib/country-codes'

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
    services: string
    servicesPlaceholder: string
    serviceOptions: {
      bridal: string
      trial: string
      occasion: string
      lessons: string
      other: string
    }
    date: string
    dateFlexible: string
    location: string
    locationPlaceholder: string
    locationUndefined: string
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
    services: [] as string[],
    date: '',
    location: '',
    message: '',
  })
  const [isDateFlexible, setIsDateFlexible] = useState(false)
  const [isLocationUndefined, setIsLocationUndefined] = useState(false)
  const [countryCode, setCountryCode] = useState('+353')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)

  // Detectar país del usuario y establecer código de país
  useEffect(() => {
    fetch('https://ipapi.co/json/')
      .then(res => res.json())
      .then(data => {
        if (data.country_code && countryCodeToDialCode[data.country_code]) {
          setCountryCode(countryCodeToDialCode[data.country_code])
        }
      })
      .catch(() => {
        // En caso de error, mantener valor por defecto +353
        console.log('Could not detect country, using default +353')
      })
  }, [])

  // Cerrar dropdown al hacer clic fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false)
        setSearchQuery('')
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    // Detectar idioma actual desde la URL
    const currentLang = pathname.startsWith('/es') ? 'es' : 'en'
    
    // Construir el mensaje de WhatsApp
    const servicesText = formData.services.length > 0
      ? formData.services.map(s => dict.serviceOptions[s as keyof typeof dict.serviceOptions]).join(', ')
      : ''
    
    const greeting = currentLang === 'es' 
      ? 'Hola qué tal, mi nombre es'
      : 'Hello, my name is'
    
    const emailText = currentLang === 'es' ? 'mi correo es' : 'my email is'
    const interestText = currentLang === 'es' 
      ? 'Me interesan los siguientes servicios' 
      : "I'm interested in the following services"
    
    const eventText = currentLang === 'es'
      ? 'El evento se realizaría para'
      : 'The event would be on'
    
    const locationText = currentLang === 'es'
      ? 'Ubicación del evento'
      : 'Event location'
    
    const descriptionText = currentLang === 'es' ? 'Descripción' : 'Description'
    
    let message = `${greeting} ${formData.name}, ${emailText} ${formData.email}`
    
    if (formData.phone) {
      const phoneText = currentLang === 'es' ? 'mi teléfono es' : 'my phone is'
      message += `, ${phoneText} ${countryCode} ${formData.phone}`
    }
    
    if (servicesText) {
      message += `\n\n${interestText}: ${servicesText}`
    }
    
    // Solo incluir fecha si no es flexible y hay una fecha seleccionada
    if (!isDateFlexible && formData.date) {
      message += `\n\n${eventText} ${formData.date}`
    }
    
    // Incluir ubicación si no es indefinida y hay una ubicación
    if (!isLocationUndefined && formData.location) {
      message += `\n${locationText}: ${formData.location}`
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

  const handleServiceChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }))
  }

  // Calcular fecha mínima según los servicios seleccionados
  const getMinDate = () => {
    const today = new Date()
    let minDate = new Date(today)
    
    // Si incluye bridal, mínimo 1 mes
    if (formData.services.includes('bridal')) {
      minDate.setMonth(minDate.getMonth() + 1)
    }
    // Si incluye trial (y no bridal), mínimo 1 semana
    else if (formData.services.includes('trial')) {
      minDate.setDate(minDate.getDate() + 7)
    }
    // Otros servicios sin restricción
    else {
      minDate = today
    }
    
    return minDate.toISOString().split('T')[0]
  }

  // Filtrar países según búsqueda
  const filteredCountries = countryCodes.filter(country => {
    const query = searchQuery.toLowerCase()
    return (
      country.name.toLowerCase().includes(query) ||
      country.dialCode.includes(query) ||
      country.code.toLowerCase().includes(query)
    )
  })

  const handleCountrySelect = (dialCode: string) => {
    setCountryCode(dialCode)
    setIsDropdownOpen(false)
    setSearchQuery('')
  }

  return (
    <section id="contact-form" className="py-20 bg-white">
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
                <div className="flex gap-2">
                  {/* Custom searchable country code selector */}
                  <div className="relative" ref={dropdownRef}>
                    <button
                      type="button"
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className="w-32 h-10 flex items-center justify-between gap-2 rounded-md border border-input bg-cream-50/30 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="truncate">
                        {countryCodes.find(c => c.dialCode === countryCode)?.flag} {countryCode}
                      </span>
                      <ChevronDown className="w-4 h-4 opacity-50" />
                    </button>
                    
                    {isDropdownOpen && (
                      <div className="absolute z-50 top-full mt-1 w-80 max-h-80 overflow-hidden rounded-md border border-input bg-white shadow-lg">
                        {/* Search input */}
                        <div className="p-2 border-b">
                          <Input
                            type="text"
                            placeholder="Search country..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="h-8 text-sm"
                            autoFocus
                          />
                        </div>
                        {/* Country list */}
                        <div className="overflow-y-auto max-h-64">
                          {filteredCountries.length > 0 ? (
                            filteredCountries.map((country) => (
                              <button
                                key={country.code}
                                type="button"
                                onClick={() => handleCountrySelect(country.dialCode)}
                                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-accent text-left"
                              >
                                <span className="text-lg">{country.flag}</span>
                                <span className="flex-1 truncate">{country.name}</span>
                                <span className="text-muted-foreground">{country.dialCode}</span>
                              </button>
                            ))
                          ) : (
                            <div className="px-3 py-8 text-center text-sm text-muted-foreground">
                              No countries found
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={dict.phonePlaceholder}
                    className="bg-cream-50/30 flex-1"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <Label>{dict.services}{dict.required}</Label>
                <div className="space-y-2 p-4 border border-input rounded-md bg-cream-50/30">
                  {Object.entries(dict.serviceOptions).map(([key, label]) => (
                    <div key={key} className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`service-${key}`}
                        checked={formData.services.includes(key)}
                        onChange={() => handleServiceChange(key)}
                        className="w-4 h-4 text-brown-600 border-gray-300 rounded focus:ring-brown-500"
                      />
                      <Label 
                        htmlFor={`service-${key}`}
                        className="font-normal text-sm cursor-pointer"
                      >
                        {label}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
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

              <div className="space-y-3">
                <Label htmlFor="location">{dict.location}</Label>
                <Input
                  id="location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange}
                  disabled={isLocationUndefined}
                  placeholder={dict.locationPlaceholder}
                  className="bg-cream-50/30"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="locationUndefined"
                    checked={isLocationUndefined}
                    onChange={(e) => {
                      setIsLocationUndefined(e.target.checked)
                      if (e.target.checked) {
                        setFormData({ ...formData, location: '' })
                      }
                    }}
                    className="w-4 h-4 text-brown-600 border-gray-300 rounded focus:ring-brown-500"
                  />
                  <Label 
                    htmlFor="locationUndefined" 
                    className="font-normal text-sm text-gray-600 cursor-pointer"
                  >
                    {dict.locationUndefined}
                  </Label>
                </div>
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
