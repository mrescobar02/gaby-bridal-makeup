"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function AboutHero() {
  const { t } = useLanguage()

  return (
    <section className="pt-32 pb-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text */}
          <div className="space-y-8">
            <div>
              <h3 className="font-serif text-4xl md:text-5xl text-foreground leading-tight">
                {t("about.hero.title1")} <br />
                <em className="text-primary">{t("about.hero.title2")}</em>
              </h3>
            </div>

            <div className="w-16 h-px bg-primary/40" />

            <p className="text-muted-foreground leading-relaxed text-base">{t("about.hero.intro")}</p>

            <div className="pt-4">
              <p className="font-serif text-foreground text-base mb-1">{t("about.hero.signature.name")}</p>
              <p className="font-serif italic text-foreground/70 text-sm">{t("about.hero.signature.title")}</p>
            </div>

            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-primary text-primary-foreground text-sm tracking-wider hover:bg-primary/90 transition-colors"
            >
              {t("about.hero.cta")}
            </Link>
          </div>

          {/* Right Column - Image */}
          <div className="relative">
            <div className="aspect-[3/4] relative">
              <Image
                src="/professional-makeup-artist-portrait-elegant-studio.jpg"
                alt="Gabriela Alvarez - Makeup Artist"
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
