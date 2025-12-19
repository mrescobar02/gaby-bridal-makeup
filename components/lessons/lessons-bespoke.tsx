"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function LessonsBespoke() {
  const { t } = useLanguage()

  return (
    <section className="py-20 md:py-28 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <p className="text-sm tracking-[0.15em] text-foreground mb-2">{t("lessons.bespoke.title")}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">{t("lessons.bespoke.p1")}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">{t("lessons.bespoke.p2")}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-6">{t("lessons.bespoke.p3")}</p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-8">{t("lessons.bespoke.p4")}</p>

            <h3 className="font-serif text-2xl md:text-3xl text-foreground">
              {t("lessons.bespoke.cta1")}
              <br />
              <em className="italic">{t("lessons.bespoke.cta2")}</em>
            </h3>
          </div>

          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/makeup-artist-teaching-client-application.jpg"
              alt="Bespoke makeup lesson"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
