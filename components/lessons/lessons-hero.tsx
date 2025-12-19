"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function LessonsHero() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center bg-secondary/30 overflow-hidden pt-24">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <Image
          src="/woman-applying-makeup-mirror-soft-lighting.jpg"
          alt="Woman applying makeup"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
        <p className="text-sm tracking-[0.2em] text-muted-foreground mb-4">{t("lessons.hero.subtitle")}</p>
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-6 whitespace-pre-line">
          {t("lessons.hero.title")}
        </h1>
        <p className="text-sm tracking-[0.15em] text-foreground">
          {t("lessons.hero.location")}
          <br />
          <em className="italic text-muted-foreground">{t("lessons.hero.city")}</em>
        </p>
      </div>
    </section>
  )
}
