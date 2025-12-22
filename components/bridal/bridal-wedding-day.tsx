"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function BridalWeddingDay() {
  const { t } = useLanguage()

  return (
    <section className="py-20 px-6 bg-card">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            <h3 className="text-xs tracking-[0.3em] uppercase text-foreground/60 mb-3 font-sans">
              {t("bridal.weddingDay.subtitle")}
            </h3>
            <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-8">
              <em className="italic">{t("bridal.weddingDay.title")}</em>
            </h2>

            <div className="space-y-4 text-sm leading-relaxed text-foreground/80 font-sans mb-8">
              <p>{t("bridal.weddingDay.p1")}</p>
              <p>{t("bridal.weddingDay.p2")}</p>
              <p>{t("bridal.weddingDay.p3")}</p>
              <p>{t("bridal.weddingDay.p4")}</p>
              <p>{t("bridal.weddingDay.p5")}</p>
              <p>{t("bridal.weddingDay.p6")}</p>
            </div>

            <div className="mb-8">
              <p className="text-sm text-foreground/60 font-sans mb-1">{t("bridal.weddingDay.priceLabel")}</p>
              <p className="font-serif text-3xl text-foreground">{t("bridal.weddingDay.price")}</p>
            </div>

            <Link
              href="/contact"
              className="inline-block text-sm text-foreground/80 italic underline underline-offset-4 hover:text-foreground transition-colors font-sans"
            >
              {t("bridal.weddingDay.cta")}
            </Link>

            <p className="text-xs text-foreground/60 mt-4 font-sans">{t("bridal.weddingDay.note")}</p>
          </div>

          {/* Image */}
          <div className="relative order-1 lg:order-2">
            <div className="aspect-[4/5] relative">
              <Image
                src="/bride-on-wedding-day-getting-ready-makeup-artist-a.jpg"
                alt="Bride on wedding day"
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
