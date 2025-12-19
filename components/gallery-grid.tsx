"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function GalleryGrid() {
  const { t } = useLanguage()

  const galleryItems = [
    {
      src: "/bridal-soft-glam-makeup-natural-bride-portrait.jpg",
      alt: "Bridal Soft Glam",
      titleKey: "gallery.softGlam",
    },
    {
      src: "/radiant-bride-makeup-dewy-skin-natural-beauty.jpg",
      alt: "Radiant Bride",
      titleKey: "gallery.radiant",
    },
    {
      src: "/timeless-bridal-makeup-classic-elegant-bride.jpg",
      alt: "Timeless Elegance",
      titleKey: "gallery.timeless",
    },
  ]

  return (
    <section className="py-16 md:py-24 bg-[#e3ddd2]/30">
      <div className="max-w-5xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {galleryItems.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden rounded-sm bg-[#f1ebe7]">
                <Image
                  src={item.src || "/placeholder.svg"}
                  alt={item.alt}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-center text-sm tracking-wider text-[#472d1e]/70 font-sans">{t(item.titleKey)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
