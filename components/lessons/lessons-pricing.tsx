"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function LessonsPricing() {
  const { t } = useLanguage()

  const pricingOptions = [
    {
      titleKey: "lessons.pricing.oneOnOne.title",
      priceKey: "lessons.pricing.oneOnOne.price",
      durationKey: "lessons.pricing.oneOnOne.duration",
      includedKeys: [
        "lessons.pricing.oneOnOne.item1",
        "lessons.pricing.oneOnOne.item2",
        "lessons.pricing.oneOnOne.item3",
        "lessons.pricing.oneOnOne.item4",
        "lessons.pricing.oneOnOne.item5",
        "lessons.pricing.oneOnOne.item6",
      ],
    },
    {
      titleKey: "lessons.pricing.masterclass.title",
      priceKey: "lessons.pricing.masterclass.price",
      durationKey: "lessons.pricing.masterclass.duration",
      includedKeys: [
        "lessons.pricing.masterclass.item1",
        "lessons.pricing.masterclass.item2",
        "lessons.pricing.masterclass.item3",
        "lessons.pricing.masterclass.item4",
        "lessons.pricing.masterclass.item5",
      ],
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-secondary/20">
      <div className="container mx-auto px-6">
        <p className="text-sm tracking-[0.2em] text-center text-muted-foreground mb-12">{t("lessons.pricing.title")}</p>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {pricingOptions.map((option, index) => (
            <div key={index} className="bg-background p-8">
              <h3 className="font-serif text-xl text-center text-foreground mb-4">{t(option.titleKey)}</h3>
              <p className="text-xs tracking-[0.15em] text-muted-foreground text-center mb-1">
                {t("lessons.pricing.startingFrom")}
              </p>
              <p className="text-center text-foreground mb-6">
                {t(option.priceKey)}
                <br />
                <span className="text-sm text-muted-foreground">{t(option.durationKey)}</span>
              </p>

              <div className="border-t border-border pt-6">
                <p className="text-sm tracking-[0.1em] text-foreground mb-4">{t("lessons.pricing.included")}</p>
                <ul className="space-y-3">
                  {option.includedKeys.map((itemKey, itemIndex) => (
                    <li key={itemIndex} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                      <span className="text-accent">•</span>
                      {t(itemKey)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/contact"
            className="inline-block border-b border-foreground text-sm tracking-[0.15em] text-foreground pb-1 hover:border-accent hover:text-accent transition-colors"
          >
            {t("lessons.pricing.cta")}
          </Link>
        </div>
      </div>
    </section>
  )
}
