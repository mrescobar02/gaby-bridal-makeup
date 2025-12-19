"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function BridalExperience() {
  const { t } = useLanguage()

  return (
    <section className="py-16 md:py-24 bg-[#f1ebe7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm tracking-wider text-[#472d1e]/60 font-sans mb-4">{t("experience.subtitle")}</p>
          <h2 className="font-serif text-2xl md:text-3xl text-[#472d1e]">{t("experience.title")}</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className="bg-[#f5f2f0] p-8 md:p-12">
            <p className="text-xs tracking-[0.3em] text-[#ab9a89] mb-4 font-sans uppercase">
              {t("experience.lessons")}
            </p>
            <h3 className="font-serif text-3xl md:text-4xl text-[#472d1e] mb-6 leading-tight">
              {t("experience.enhancing")}
              <br />
              <span className="text-[#ab9a89]">{t("experience.beauty")}</span>
            </h3>
            <p className="text-[#472d1e]/70 leading-relaxed font-sans text-sm mb-6">{t("experience.description1")}</p>
            <p className="text-[#472d1e]/70 leading-relaxed font-sans text-sm mb-8">{t("experience.description2")}</p>
            <button className="text-sm tracking-wider text-[#472d1e] border-b border-[#472d1e] pb-1 hover:text-[#ab9a89] hover:border-[#ab9a89] transition-colors font-sans">
              {t("experience.cta")}
            </button>
          </div>

          {/* Right: Image Collage */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-square">
              <Image
                src="/bride-getting-ready-wedding-day-makeup-application.jpg"
                alt="Bride getting ready"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4]">
              <Image
                src="/elegant-bride-portrait-soft-makeup-natural-light.jpg"
                alt="Elegant bride"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[4/3]">
              <Image
                src="/bridal-makeup-details-close-up-eyelashes-lips.jpg"
                alt="Makeup details"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-square">
              <Image
                src="/professional-makeup-artist-tools-brushes-products.jpg"
                alt="Makeup tools"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
