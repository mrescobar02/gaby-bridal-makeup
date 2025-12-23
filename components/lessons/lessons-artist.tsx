"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function LessonsArtist() {
  const { t } = useLanguage()

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">
          {/* Text Content - Left Side */}
          <div className="order-2 lg:order-1 lg:pr-12 z-10">
            <h3 className="font-serif text-sm tracking-[0.2em] text-foreground/70 mb-2">
              {t("lessons.artist.subtitle")}
            </h3>
            <p className="font-serif text-lg text-foreground mb-8">{t("lessons.artist.name")}</p>

            <div className="space-y-6 text-foreground/80 text-sm leading-relaxed">
              <p>{t("lessons.artist.p1")}</p>
              <p>{t("lessons.artist.p2")}</p>
              <p>{t("lessons.artist.p3")}</p>
              <p>{t("lessons.artist.p4")}</p>
            </div>

            {/* Signature */}
            <div className="mt-8 mb-8">
              <p className="font-serif italic text-2xl text-foreground">{t("lessons.artist.signature")}</p>
            </div>

            <Link
              href="/about"
              className="inline-block border border-foreground px-8 py-3 text-xs tracking-[0.2em] text-foreground hover:bg-foreground hover:text-background transition-colors duration-300"
            >
              {t("lessons.artist.cta")}
            </Link>
          </div>

          {/* Image - Right Side */}
          <div className="order-1 lg:order-2 relative lg:-ml-12">
            <div className="aspect-[3/4] relative">
              <Image
                src="/makeup-artist-portrait-with-client-friendly.jpg"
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
