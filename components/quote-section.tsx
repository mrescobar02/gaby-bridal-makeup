"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function QuoteSection() {
  const { t } = useLanguage()

  return (
    <section className="py-16 md:py-24 bg-[#e3ddd2]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left: Quote */}
          <div className="text-center md:text-left">
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-[#472d1e] italic leading-tight">
              {t("quote.title1")}
              <br />
              <span className="not-italic">{t("quote.title2")}</span>
            </h2>
            <p className="mt-6 text-sm tracking-wider text-[#472d1e]/60 font-sans">{t("quote.subtitle")}</p>
          </div>

          {/* Right: Image */}
          <div className="relative aspect-[4/3] max-w-md mx-auto md:mx-0 md:ml-auto">
            <Image
              src="/black-and-white-bride-portrait-elegant-timeless-we.jpg"
              alt="Elegant bride portrait"
              fill
              className="object-cover grayscale"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
