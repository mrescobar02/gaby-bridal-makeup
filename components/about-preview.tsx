"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function AboutPreview() {
  const { t } = useLanguage()

  return (
    <section id="about" className="py-16 md:py-24 bg-[#f5f2f0]">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-xs tracking-[0.3em] text-[#ab9a89] mb-8 text-center font-sans uppercase">
          {t("about.subtitle")}
        </p>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left: Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4]">
              <Image
                src="/makeup-artist-working-on-bride-professional-bridal.jpg"
                alt="Gabriela working on a bride"
                fill
                className="object-cover"
              />
            </div>
            <div className="relative aspect-[3/4] mt-8">
              <Image
                src="/professional-makeup-artist-portrait-warm-smile-fri.jpg"
                alt="Gabriela Alvarez portrait"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Right: Text */}
          <div className="max-w-md">
            <h3 className="font-serif text-3xl md:text-4xl text-[#472d1e] mb-6 whitespace-pre-line">
              {t("about.title")}
            </h3>
            <p className="text-xs tracking-[0.3em] text-[#ab9a89] mb-4 font-sans uppercase">{t("about.role")}</p>
            <p className="text-[#472d1e]/70 leading-relaxed font-sans text-sm mb-4">{t("about.description1")}</p>
            <p className="text-[#472d1e]/70 leading-relaxed font-sans text-sm mb-6">{t("about.description2")}</p>

            <div className="space-y-2 mb-8">
              <p className="text-sm text-[#ab9a89] font-sans">{t("about.secrets")}</p>
              <p className="text-sm text-[#ab9a89] font-sans">{t("about.products")}</p>
              <p className="text-sm text-[#ab9a89] font-sans">{t("about.findDate")}</p>
            </div>

            <button className="text-sm tracking-wider text-[#472d1e] border-b border-[#472d1e] pb-1 hover:text-[#ab9a89] hover:border-[#ab9a89] transition-colors font-sans">
              {t("about.cta")}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
