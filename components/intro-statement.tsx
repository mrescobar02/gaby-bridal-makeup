"use client"

import { useLanguage } from "@/lib/language-context"

export function IntroStatement() {
  const { t } = useLanguage()

  return (
    <section className="py-16 md:py-24 bg-[#f5f2f0]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-serif text-2xl md:text-3xl lg:text-4xl text-[#472d1e] leading-relaxed mb-6 text-balance">
          {t("intro.title")}
        </h2>
        <p className="text-[#472d1e]/60 leading-relaxed font-sans text-sm md:text-base max-w-2xl mx-auto">
          {t("intro.description")}
        </p>
      </div>
    </section>
  )
}
