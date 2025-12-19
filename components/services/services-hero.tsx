"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function ServicesHero() {
  const { t } = useLanguage()

  return (
    <section className="relative py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Images */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[3/4] relative">
                <Image
                  src="/bride-looking-in-mirror-getting-ready-makeup.jpg"
                  alt="Bride looking in mirror"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="aspect-[3/4] relative mt-12">
                <Image
                  src="/professional-makeup-artist-applying-lipstick-to-cl.jpg"
                  alt="Makeup artist at work"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6">
            <h3 className="font-serif text-4xl md:text-5xl text-foreground">{t("services.hero.title")}</h3>

            <div className="space-y-1">
              <p className="text-sm tracking-widest text-muted-foreground uppercase">{t("services.hero.subtitle")}</p>
              <div className="w-full h-px bg-border" />
            </div>

            <p className="text-muted-foreground leading-relaxed">{t("services.hero.description")}</p>

            <div>
              <Link
                href="/contact"
                className="inline-block bg-foreground text-primary-foreground px-8 py-3 text-sm tracking-widest uppercase hover:bg-foreground/90 transition-colors"
              >
                {t("services.hero.cta")}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
