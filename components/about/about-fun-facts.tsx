"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function AboutFunFacts() {
  const { t } = useLanguage()

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Text */}
          <div className="space-y-6">
            <p className="text-primary text-sm tracking-wider">{t("about.funFacts.subtitle")}</p>
            <h3 className="font-serif text-3xl md:text-4xl text-foreground">{t("about.funFacts.title")}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{t("about.funFacts.intro")}</p>

            <ul className="space-y-4 text-muted-foreground text-sm leading-relaxed">
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>{t("about.funFacts.fact1")}</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>{t("about.funFacts.fact2")}</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>{t("about.funFacts.fact3")}</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>{t("about.funFacts.fact4")}</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary">•</span>
                <span>{t("about.funFacts.fact5")}</span>
              </li>
            </ul>
          </div>

          {/* Right Column - Images */}
          <div className="grid grid-cols-2 gap-4">
            <div className="aspect-square relative">
              <Image src="/makeup-artist-lifestyle-coffee-selfcare-morning.jpg" alt="Lifestyle" fill className="object-cover" />
            </div>
            <div className="aspect-square relative">
              <Image src="/ocean-sea-beach-calming-relaxing-view.jpg" alt="By the sea" fill className="object-cover" />
            </div>
            <div className="aspect-square relative col-span-2">
              <Image src="/candles-flowers-fresh-home-decor-elegant-minimal.jpg" alt="Home atmosphere" fill className="object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
