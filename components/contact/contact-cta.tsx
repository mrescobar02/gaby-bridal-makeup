'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface ContactCTAProps {
  dict: {
    subtitle: string
    title: string
    titleEmphasis: string
    description: string
    viewServices: string
    bridalPackages: string
    nextSteps: {
      title: string
      step1: {
        title: string
        description: string
      }
      step2: {
        title: string
        description: string
      }
      step3: {
        title: string
        description: string
      }
    }
  }
  lang?: string
}

export default function ContactCTA({ dict, lang = 'es' }: ContactCTAProps) {
  return (
    <section className="relative py-32 bg-gradient-to-b from-white to-cream-50 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-brown-300 rounded-full filter blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-brown-300 rounded-full filter blur-3xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-sm uppercase tracking-wider text-brown-600 mb-4">
            {dict.subtitle}
          </p>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">
            {dict.title}
            <br />
            <em className="text-brown-500">{dict.titleEmphasis}</em>
          </h2>
          <hr className="w-24 mx-auto border-brown-300 mb-8" />
          <p className="text-lg text-gray-600 mb-12">
            {dict.description}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              asChild
              size="lg"
              className="bg-brown-600 hover:bg-brown-700 text-white px-8"
            >
              <Link href={`/${lang}/services`}>{dict.viewServices}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-brown-600 text-brown-600 hover:bg-brown-50 px-8"
            >
              <Link href={`/${lang}/bridal`}>{dict.bridalPackages}</Link>
            </Button>
          </div>

          <div className="mt-16 pt-12 border-t border-gray-200">
            <h3 className="text-xl font-serif mb-4">{dict.nextSteps.title}</h3>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div>
                <div className="w-10 h-10 rounded-full bg-brown-100 text-brown-600 flex items-center justify-center font-semibold mb-3">
                  01
                </div>
                <h4 className="font-semibold mb-2">{dict.nextSteps.step1.title}</h4>
                <p className="text-sm text-gray-600">
                  {dict.nextSteps.step1.description}
                </p>
              </div>
              <div>
                <div className="w-10 h-10 rounded-full bg-brown-100 text-brown-600 flex items-center justify-center font-semibold mb-3">
                  02
                </div>
                <h4 className="font-semibold mb-2">{dict.nextSteps.step2.title}</h4>
                <p className="text-sm text-gray-600">
                  {dict.nextSteps.step2.description}
                </p>
              </div>
              <div>
                <div className="w-10 h-10 rounded-full bg-brown-100 text-brown-600 flex items-center justify-center font-semibold mb-3">
                  03
                </div>
                <h4 className="font-semibold mb-2">{dict.nextSteps.step3.title}</h4>
                <p className="text-sm text-gray-600">
                  {dict.nextSteps.step3.description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
