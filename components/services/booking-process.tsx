"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function BookingProcess() {
  const { t } = useLanguage()

  const steps = [
    {
      numberKey: "services.booking.step1.number",
      titleKey: "services.booking.step1.title",
      descriptionKey: "services.booking.step1.description",
    },
    {
      numberKey: "services.booking.step2.number",
      titleKey: "services.booking.step2.title",
      descriptionKey: "services.booking.step2.description",
    },
  ]

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-4">{t("services.booking.title")}</h2>
            <p className="text-muted-foreground">{t("services.booking.description")}</p>
          </div>

          {/* Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex gap-6">
                <div className="flex-shrink-0">
                  <span className="font-serif text-3xl text-muted-foreground">{t(step.numberKey)}</span>
                </div>
                <div className="flex-1 pt-1">
                  <div className="h-px bg-border mb-4" />
                  <h4 className="font-serif text-xl text-foreground mb-3">{t(step.titleKey)}</h4>
                  <p className="text-muted-foreground leading-relaxed text-sm">{t(step.descriptionKey)}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              href="/pricelist.pdf"
              target="_blank"
              className="inline-block bg-foreground text-primary-foreground px-8 py-3 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors"
            >
              {t("services.booking.cta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
