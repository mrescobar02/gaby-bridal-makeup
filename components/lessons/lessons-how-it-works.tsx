"use client"

import { useLanguage } from "@/lib/language-context"

export function LessonsHowItWorks() {
  const { t } = useLanguage()

  const steps = [
    {
      titleKey: "lessons.howItWorks.step1.title",
      descriptionKey: "lessons.howItWorks.step1.description",
    },
    {
      titleKey: "lessons.howItWorks.step2.title",
      descriptionKey: "lessons.howItWorks.step2.description",
    },
    {
      titleKey: "lessons.howItWorks.step3.title",
      descriptionKey: "lessons.howItWorks.step3.description",
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="font-serif text-3xl md:text-4xl text-center text-foreground mb-16">
          {t("lessons.howItWorks.title")}
        </h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-1/2 top-5 bottom-0 w-px bg-border -translate-x-1/2 hidden md:block" />

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="text-center relative">
                <h3 className="text-sm tracking-[0.15em] text-foreground mb-4 bg-background">
                  {t(step.titleKey)}
                </h3>
                {/* Circle marker below title with background */}
                <div className="hidden md:block absolute left-1/2 top-5 w-3 h-3 rounded-full bg-accent -translate-x-1/2 ring-4 ring-background" />
                <p className="text-sm text-muted-foreground leading-relaxed max-w-xl mx-auto bg-background relative z-10">
                  {t(step.descriptionKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
