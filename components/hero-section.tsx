"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  return (
    <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-[#f5f2f0]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left: Large Portrait */}
          <div className="relative aspect-[3/4] w-full max-w-lg mx-auto md:mx-0">
            <Image
              src="/elegant-bride-portrait-soft-natural-makeup-beige-t.jpg"
              alt="Elegant bride with natural makeup"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Right: Text Card */}
          <div className="flex flex-col items-start justify-center">
            <div className="bg-[#f1ebe7] p-8 md:p-12 shadow-sm max-w-md">
              <p className="text-xs tracking-[0.3em] text-[#ab9a89] mb-4 font-sans uppercase">{t("hero.subtitle")}</p>
              <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl text-[#472d1e] leading-tight mb-6">
                {t("hero.title")}
              </h1>
              <p className="text-[#472d1e]/70 leading-relaxed font-sans text-sm md:text-base">
                {t("hero.description")}
              </p>
              <button className="mt-8 text-sm tracking-wider text-[#472d1e] border-b border-[#472d1e] pb-1 hover:text-[#ab9a89] hover:border-[#ab9a89] transition-colors font-sans">
                {t("hero.cta")}
              </button>
            </div>

            {/* Decorative Element */}
            <div className="hidden md:block mt-8 ml-auto">
              <Image
                src="/makeup-brush-and-lipstick-elegant-beauty-products.jpg"
                alt="Makeup products"
                width={100}
                height={120}
                className="object-cover opacity-80"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
