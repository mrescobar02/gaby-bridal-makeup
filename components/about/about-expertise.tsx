"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function AboutExpertise() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16">
          {/* Expertise Column */}
          <div className="space-y-6">
            <div className="aspect-[4/3] relative mb-6">
              <Image
                src="/makeup-products-brushes-professional-flatlay-elega.jpg"
                alt="Professional makeup products"
                fill
                className="object-cover"
              />
            </div>
            <h4 className="font-serif text-xl text-center text-foreground tracking-wide">
              {t("about.expertise.title")}
            </h4>
            <p className="text-muted-foreground text-sm leading-relaxed text-justify">
              {t("about.expertise.description")}
            </p>
          </div>

          {/* Bespoke Column */}
          <div className="space-y-6">
            <div className="aspect-[4/3] relative mb-6">
              <Image src="/bride-natural-makeup-soft-glam-wedding-portrait.jpg" alt="Bespoke bridal makeup" fill className="object-cover" />
            </div>
            <h4 className="font-serif text-xl text-center text-foreground tracking-wide">{t("about.bespoke.title")}</h4>
            <p className="text-muted-foreground text-sm leading-relaxed text-justify">
              {t("about.bespoke.description")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
