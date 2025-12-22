"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function BridalProcess() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const { t } = useLanguage()

  const processSteps = [
    {
      titleKey: "bridal.process.step1.title",
      contentKey: "bridal.process.step1.content",
    },
    {
      titleKey: "bridal.process.step2.title",
      contentKey: "bridal.process.step2.content",
    },
    {
      titleKey: "bridal.process.step3.title",
      contentKey: "bridal.process.step3.content",
    },
    {
      titleKey: "bridal.process.step4.title",
      contentKey: "bridal.process.step4.content",
    },
  ]

  return (
    <section className="py-20 px-6 bg-card">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-3xl md:text-4xl text-center text-foreground mb-4">
          {t("bridal.process.title").split(" ")[0]}{" "}
          <em className="italic">{t("bridal.process.title").split(" ").slice(1).join(" ")}</em>
        </h2>
        <p className="text-sm text-center text-foreground/60 mb-12 font-sans tracking-wide uppercase">
          {t("bridal.process.subtitle")}
        </p>

        <div className="divide-y divide-border">
          {processSteps.map((step, index) => (
            <div key={index} className="py-6">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between text-left group"
                aria-expanded={openIndex === index}
              >
                <span className="font-serif text-xl text-foreground group-hover:text-foreground/80 transition-colors">
                  {t(step.titleKey)}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-foreground/60 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0"
                }`}
              >
                <p className="text-sm leading-relaxed text-foreground/70 font-sans whitespace-pre-line">{t(step.contentKey)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
