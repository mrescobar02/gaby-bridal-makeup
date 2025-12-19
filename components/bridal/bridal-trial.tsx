"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function BridalTrial() {
  const { t } = useLanguage()

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] relative">
              <Image
                src="/bride-getting-makeup-applied-at-bridal-trial-makeu.jpg"
                alt="Bridal trial makeup session"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            <h3 className="text-xs tracking-[0.3em] uppercase text-foreground/60 mb-3 font-sans">
              {t("bridal.trial.subtitle")}
            </h3>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
              <em className="italic">{t("bridal.trial.title")}</em>
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-foreground/80 font-sans">
              <p>{t("bridal.trial.p1")}</p>
              <p>{t("bridal.trial.p2")}</p>
              <p>{t("bridal.trial.p3")}</p>
              <p>{t("bridal.trial.p4")}</p>
              <p>{t("bridal.trial.p5")}</p>
              <p>{t("bridal.trial.p6")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
