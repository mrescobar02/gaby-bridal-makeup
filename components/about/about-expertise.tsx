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
            <div className="space-y-4 text-muted-foreground text-sm leading-relaxed text-justify">
              <p>{t("about.expertise.p1")}</p>
              <p>{t("about.expertise.p2")}</p>
              <p>{t("about.expertise.p3")}</p>
            </div>
          </div>

          {/* Bespoke Column */}
          <div className="space-y-6">
            <div className="aspect-[4/3] relative mb-6">
              <Image src="/bride-natural-makeup-soft-glam-wedding-portrait.jpg" alt="Bespoke bridal makeup" fill className="object-cover" />
            </div>
            <h4 className="font-serif text-xl text-center text-foreground tracking-wide">{t("about.bespoke.title")}</h4>
            <div className="space-y-4 text-muted-foreground text-sm leading-relaxed text-justify">
              <p>{t("about.bespoke.p1")}</p>
              <p>{t("about.bespoke.p2")}</p>
              
              {/* Bible Verse */}
              <div className="mt-6 pt-6 border-t border-muted-foreground/20">
                <p className="font-serif italic text-foreground/80 text-sm mb-2">{t("about.bespoke.verse.title")}</p>
                <p className="font-serif text-foreground/70 text-xs mb-3">{t("about.bespoke.verse.reference")}</p>
                <p className="text-muted-foreground text-sm leading-relaxed italic">
                  {t("about.bespoke.verse.text")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
