"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function LessonsIntro() {
  const { t } = useLanguage()

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/makeup-lesson-client-learning-techniques.jpg"
              alt="Makeup lesson in progress"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="text-center md:text-left">
            <p className="text-sm tracking-[0.2em] text-muted-foreground mb-3">{t("lessons.intro.subtitle")}</p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground mb-6">{t("lessons.intro.title")}</h2>
            <p className="text-muted-foreground leading-relaxed">{t("lessons.intro.description")}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
