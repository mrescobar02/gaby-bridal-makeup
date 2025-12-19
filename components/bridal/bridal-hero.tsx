"use client"

import Image from "next/image"
import Link from "next/link"
import { useLanguage } from "@/lib/language-context"

export function BridalHero() {
  const { t } = useLanguage()

  return (
    <section className="relative min-h-screen pt-20 pb-16 px-6 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Desktop Layout */}
        <div className="hidden lg:grid grid-cols-24 gap-3 relative min-h-[85vh]">
          {/* Left small image */}
          <div className="col-span-4 row-start-2 self-center">
            <div className="aspect-[2/3] relative">
              <Image
                src="/elegant-bride-in-wedding-dress-with-veil-looking-i.jpg"
                alt="Bride in wedding dress"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Center content area */}
          <div className="col-span-8 col-start-6 flex flex-col justify-center z-10">
            <p className="text-xs tracking-[0.3em] uppercase text-foreground/60 mb-2 font-sans">
              {t("bridal.hero.subtitle")}
            </p>
            <div className="w-full h-px bg-foreground/20 mb-4" />
            <h1 className="font-serif text-4xl xl:text-5xl leading-tight text-foreground mb-6">
              {t("bridal.hero.title1")}
              <br />
              <em className="not-italic font-serif italic">{t("bridal.hero.title2")}</em>
            </h1>
            <div className="w-full h-px bg-foreground/20 mb-6" />
            <p className="text-sm leading-relaxed text-foreground/80 mb-8 max-w-md font-sans">
              {t("bridal.hero.description")}
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-foreground text-primary-foreground text-xs tracking-[0.2em] uppercase font-sans hover:bg-foreground/90 transition-colors w-fit"
            >
              {t("bridal.hero.cta")}
            </Link>
          </div>

          {/* Center main image */}
          <div className="col-span-8 col-start-14 row-start-1">
            <div className="aspect-[2/3] relative h-full">
              <Image
                src="/smiling-bride-in-white-wedding-dress-holding-bouqu.jpg"
                alt="Smiling bride with bouquet"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right small image */}
          <div className="col-span-4 col-start-23 row-start-1 self-start mt-8">
            <div className="aspect-[2/3] relative">
              <Image
                src="/bride-back-of-wedding-dress-being-helped-with-dres.jpg"
                alt="Back of bridal dress"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Layout */}
        <div className="lg:hidden pt-8">
          {/* Main image */}
          <div className="aspect-[3/4] relative mb-8 mx-auto max-w-md">
            <Image
              src="/smiling-bride-in-white-wedding-dress-holding-bouqu.jpg"
              alt="Smiling bride with bouquet"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Two smaller images */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="aspect-[2/3] relative">
              <Image
                src="/elegant-bride-in-wedding-dress-with-veil-looking-i.jpg"
                alt="Bride in wedding dress"
                fill
                className="object-cover"
              />
            </div>
            <div className="aspect-[2/3] relative">
              <Image
                src="/bride-back-of-wedding-dress-being-helped-with-dres.jpg"
                alt="Back of bridal dress"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className="text-center">
            <p className="text-xs tracking-[0.3em] uppercase text-foreground/60 mb-2 font-sans">
              {t("bridal.hero.subtitle")}
            </p>
            <div className="w-24 h-px bg-foreground/20 mx-auto mb-4" />
            <h1 className="font-serif text-3xl md:text-4xl leading-tight text-foreground mb-6">
              {t("bridal.hero.title1")}
              <br />
              <em className="not-italic font-serif italic">{t("bridal.hero.title2")}</em>
            </h1>
            <div className="w-24 h-px bg-foreground/20 mx-auto mb-6" />
            <p className="text-sm leading-relaxed text-foreground/80 mb-8 max-w-md mx-auto font-sans">
              {t("bridal.hero.description")}
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-3 bg-foreground text-primary-foreground text-xs tracking-[0.2em] uppercase font-sans hover:bg-foreground/90 transition-colors"
            >
              {t("bridal.hero.cta")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
