'use client'

import { motion } from 'framer-motion'

interface ContactHeroProps {
  dict: {
    subtitle: string
    title: string
    titleEmphasis: string
    description: string
  }
}

export default function ContactHero({ dict }: ContactHeroProps) {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center bg-cream-50 pt-24 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-sm uppercase tracking-wider text-brown-600 mb-4">
              {dict.subtitle}
            </p>
            <h1 className="text-5xl md:text-7xl font-serif mb-6">
              {dict.title}
              <br />
              <em className="text-brown-500">{dict.titleEmphasis}</em>
            </h1>
            <hr className="w-24 mx-auto border-brown-300 mb-6" />
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {dict.description}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
