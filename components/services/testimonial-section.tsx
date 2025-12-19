"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function TestimonialSection() {
  const { t } = useLanguage()

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Collage - Left Side */}
          <div className="relative h-[500px] md:h-[600px]">
            {/* Top left image */}
            <div className="absolute top-0 left-0 w-[45%] h-[45%] z-10">
              <Image
                src="/testimonial-bride-smiling-black-white.jpg"
                alt="Smiling bride in wedding dress holding bouquet"
                fill
                className="object-cover"
              />
            </div>

            {/* Top right image */}
            <div className="absolute top-0 left-[40%] w-[45%] h-[45%] z-20">
              <Image
                src="/testimonial-bride-groom-looking.jpg"
                alt="Bride and groom looking at each other smiling"
                fill
                className="object-cover"
              />
            </div>

            {/* Bottom large image */}
            <div className="absolute top-[40%] left-[5%] w-[80%] h-[58%] z-0">
              <Image
                src="/testimonial-bride-bridesmaids.jpg"
                alt="Bride and bridesmaids in white holding bouquets"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Testimonial Content - Right Side */}
          <div className="space-y-6">
            <p className="text-lg text-muted-foreground font-sans">{t("services.testimonial.name")}</p>

            <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl text-foreground leading-relaxed">
              {t("services.testimonial.quote")}
            </h3>

            <p className="text-sm md:text-base text-muted-foreground leading-relaxed font-sans">
              {t("services.testimonial.text")}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
