"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function ServiceCards() {
  const { t } = useLanguage()

  const services = [
    {
      titleKey: "services.cards.lessons.title",
      titleAccentKey: "services.cards.lessons.accent",
      subtitleKey: "services.cards.lessons.subtitle",
      descriptionKey: "services.cards.lessons.description",
      image: "/woman-learning-makeup-application-techniques-lesso.jpg",
      link: "/makeup-lessons",
    },
    {
      titleKey: "services.cards.bridal.title",
      titleAccentKey: "services.cards.bridal.accent",
      subtitleKey: "services.cards.bridal.subtitle",
      descriptionKey: "services.cards.bridal.description",
      image: "/elegant-bride-natural-bridal-makeup-soft-glam.jpg",
      link: "/bridal",
    },
    {
      titleKey: "services.cards.occasional.title",
      titleAccentKey: "services.cards.occasional.accent",
      subtitleKey: "services.cards.occasional.subtitle",
      descriptionKey: "services.cards.occasional.description",
      image: "/woman-elegant-evening-makeup-special-occasion-glam.jpg",
      link: "/contact",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col gap-6">
              {/* Image */}
              <div className="aspect-[4/5] relative overflow-hidden">
                <Image
                  src={service.image || "/placeholder.svg"}
                  alt={`${t(service.titleKey)} ${t(service.titleAccentKey)}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>

              {/* Content */}
              <div className="flex flex-col gap-4">
                <h3 className="font-serif text-2xl md:text-3xl">
                  <span className="text-foreground">{t(service.titleKey)}</span>{" "}
                  <span className="text-muted-foreground">{t(service.titleAccentKey)}</span>
                </h3>

                <p className="text-xs tracking-widest text-foreground uppercase">{t(service.subtitleKey)}</p>

                <p className="text-sm text-muted-foreground leading-relaxed">{t(service.descriptionKey)}</p>

                <Link
                  href={service.link}
                  className="inline-block self-start bg-foreground text-primary-foreground px-6 py-2.5 text-xs tracking-widest uppercase hover:bg-foreground/90 transition-colors mt-2"
                >
                  {t("services.cards.cta")}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
