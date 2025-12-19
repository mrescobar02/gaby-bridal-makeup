"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function AboutQuote() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h4 className="font-serif text-xl md:text-2xl text-foreground leading-relaxed italic">
            {t("about.quote.text")}
          </h4>
        </div>

        <div className="aspect-[21/9] relative w-full">
          <Image src="/bride-getting-ready-wedding-morning-makeup-being-a.jpg" alt="Bride getting ready" fill className="object-cover" />
        </div>
      </div>
    </section>
  )
}
