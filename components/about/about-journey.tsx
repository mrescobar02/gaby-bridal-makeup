"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function AboutJourney() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Text */}
          <div className="space-y-6">
            <h3 className="font-serif text-3xl md:text-4xl text-foreground leading-tight">
              {t("about.journey.title1")} <br />
              {t("about.journey.title2")} <br />
              {t("about.journey.title3")} <br />
              {t("about.journey.title4")}
            </h3>

            <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
              <p>{t("about.journey.p1")}</p>
              <p>{t("about.journey.p2")}</p>
              <p>{t("about.journey.p3")}</p>
              <p>{t("about.journey.p4")}</p>
              <p>{t("about.journey.p5")}</p>
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="aspect-[4/5] relative">
              <Image
                src="/makeup-artist-working-on-bride-elegant-wedding-mor.jpg"
                alt="Gabriela working with a bride"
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
