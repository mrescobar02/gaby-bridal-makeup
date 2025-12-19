'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Instagram, Send } from 'lucide-react'

interface ContactInfoProps {
  dict: {
    title: string
    titleEmphasis: string
    email: string
    phone: string
    location: string
    locationValue: string
    instagram: string
    quickMessage: {
      title: string
      description: string
      action: string
    }
  }
}

export default function ContactInfo({ dict }: ContactInfoProps) {
  const contactMethods = [
    {
      icon: Mail,
      title: dict.email,
      value: 'hello@makeupbyemma.com',
      link: 'mailto:hello@makeupbyemma.com',
    },
    {
      icon: Phone,
      title: dict.phone,
      value: '+353 XXX XXX XXX',
      link: 'tel:+353XXXXXXXXX',
    },
    {
      icon: MapPin,
      title: dict.location,
      value: dict.locationValue,
      link: null,
    },
    {
      icon: Instagram,
      title: dict.instagram,
      value: '@makeupbyemmamcg',
      link: 'https://www.instagram.com/makeupbyemmamcg/',
    },
  ]

  return (
    <section className="py-20 bg-cream-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-serif mb-4">
              {dict.title} <em className="text-brown-500">{dict.titleEmphasis}</em>
            </h2>
            <hr className="w-24 mx-auto border-brown-300 mt-6" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactMethods.map((method, index) => (
              <motion.div
                key={method.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white shadow-sm">
                  <method.icon className="w-6 h-6 text-brown-600" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{method.title}</h3>
                {method.link ? (
                  <a
                    href={method.link}
                    target={method.link.startsWith('http') ? '_blank' : undefined}
                    rel={method.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="text-gray-600 hover:text-brown-600 transition-colors"
                  >
                    {method.value}
                  </a>
                ) : (
                  <p className="text-gray-600">{method.value}</p>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="mt-16 text-center bg-white p-8 rounded-lg shadow-sm"
          >
            <h3 className="text-2xl font-serif mb-4">
              {dict.quickMessage.title}
            </h3>
            <p className="text-gray-600 mb-6">
              {dict.quickMessage.description}
            </p>
            <a
              href="https://www.instagram.com/makeupbyemmamcg/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-brown-600 hover:text-brown-700 font-medium transition-colors"
            >
              <Instagram className="w-5 h-5" />
              {dict.quickMessage.action}
              <Send className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
