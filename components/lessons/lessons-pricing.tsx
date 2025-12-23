"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function LessonsPricing() {
  const { t } = useLanguage()

  const oneOnOneSections = [
    {
      key: "forWhom",
      titleKey: "lessons.pricing.oneOnOne.forWhom.title",
      items: [
        "lessons.pricing.oneOnOne.forWhom.item1",
        "lessons.pricing.oneOnOne.forWhom.item2",
        "lessons.pricing.oneOnOne.forWhom.item3",
      ],
    },
    {
      key: "includes",
      titleKey: "lessons.pricing.oneOnOne.includes.title",
      items: [
        "lessons.pricing.oneOnOne.includes.item1",
        "lessons.pricing.oneOnOne.includes.item2",
        "lessons.pricing.oneOnOne.includes.item3",
        "lessons.pricing.oneOnOne.includes.item4",
      ],
    },
    {
      key: "willLearn",
      titleKey: "lessons.pricing.oneOnOne.willLearn.title",
      items: [
        "lessons.pricing.oneOnOne.willLearn.item1",
        "lessons.pricing.oneOnOne.willLearn.item2",
        "lessons.pricing.oneOnOne.willLearn.item3",
        "lessons.pricing.oneOnOne.willLearn.item4",
        "lessons.pricing.oneOnOne.willLearn.item5",
        "lessons.pricing.oneOnOne.willLearn.item6",
        "lessons.pricing.oneOnOne.willLearn.item7",
        "lessons.pricing.oneOnOne.willLearn.item8",
      ],
    },
    {
      key: "duration",
      titleKey: "lessons.pricing.oneOnOne.duration.title",
      items: [
        "lessons.pricing.oneOnOne.duration.time",
        "lessons.pricing.oneOnOne.duration.modality",
      ],
    },
  ]

  const groupLessonsSections = [
    {
      key: "forWhom",
      titleKey: "lessons.pricing.masterclass.forWhom.title",
      items: [
        "lessons.pricing.masterclass.forWhom.item1",
        "lessons.pricing.masterclass.forWhom.item2",
        "lessons.pricing.masterclass.forWhom.item3",
      ],
    },
    {
      key: "includes",
      titleKey: "lessons.pricing.masterclass.includes.title",
      items: [
        "lessons.pricing.masterclass.includes.item1",
        "lessons.pricing.masterclass.includes.item2",
        "lessons.pricing.masterclass.includes.item3",
        "lessons.pricing.masterclass.includes.item4",
      ],
    },
    {
      key: "willLearn",
      titleKey: "lessons.pricing.masterclass.willLearn.title",
      items: [
        "lessons.pricing.masterclass.willLearn.item1",
        "lessons.pricing.masterclass.willLearn.item2",
        "lessons.pricing.masterclass.willLearn.item3",
        "lessons.pricing.masterclass.willLearn.item4",
        "lessons.pricing.masterclass.willLearn.item5",
      ],
    },
    {
      key: "duration",
      titleKey: "lessons.pricing.masterclass.duration.title",
      items: [
        "lessons.pricing.masterclass.duration.time",
        "lessons.pricing.masterclass.duration.modality",
      ],
    },
  ]

  const corporateSections = [
    {
      key: "forWhom",
      titleKey: "lessons.pricing.corporate.forWhom.title",
      items: [
        "lessons.pricing.corporate.forWhom.item1",
        "lessons.pricing.corporate.forWhom.item2",
      ],
    },
    {
      key: "includes",
      titleKey: "lessons.pricing.corporate.includes.title",
      items: [
        "lessons.pricing.corporate.includes.item1",
        "lessons.pricing.corporate.includes.item2",
        "lessons.pricing.corporate.includes.item3",
        "lessons.pricing.corporate.includes.item4",
      ],
    },
    {
      key: "willLearn",
      titleKey: "lessons.pricing.corporate.willLearn.title",
      items: [
        "lessons.pricing.corporate.willLearn.item1",
        "lessons.pricing.corporate.willLearn.item2",
        "lessons.pricing.corporate.willLearn.item3",
        "lessons.pricing.corporate.willLearn.item4",
        "lessons.pricing.corporate.willLearn.item5",
      ],
    },
    {
      key: "duration",
      titleKey: "lessons.pricing.corporate.duration.title",
      items: [
        "lessons.pricing.corporate.duration.time",
        "lessons.pricing.corporate.duration.modality",
      ],
    },
  ]

  return (
    <section className="py-20 md:py-28 bg-secondary/20">
      <div className="container mx-auto px-6">
        <p className="text-sm tracking-[0.2em] text-center text-muted-foreground mb-12">{t("lessons.pricing.title")}</p>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {/* Clases 1:1 con tabs */}
          <div className="bg-background p-8">
            <h3 className="font-serif text-xl text-center text-foreground mb-4">
              {t("lessons.pricing.oneOnOne.title")}
            </h3>
            <p className="text-xs tracking-[0.15em] text-muted-foreground text-center mb-1">
              {t("lessons.pricing.startingFrom")}
            </p>
            <p className="text-center text-foreground mb-6">
              {t("lessons.pricing.oneOnOne.price")}
              <br />
              <span className="text-sm text-muted-foreground">{t("lessons.pricing.oneOnOne.duration")}</span>
            </p>

            <Tabs defaultValue="forWhom" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 h-auto gap-1">
                {oneOnOneSections.map((section) => (
                  <TabsTrigger 
                    key={section.key} 
                    value={section.key}
                    className="text-xs hover:bg-background/50 transition-colors py-2"
                  >
                    {t(section.titleKey)}
                  </TabsTrigger>
                ))}
              </TabsList>
              {oneOnOneSections.map((section) => (
                <TabsContent key={section.key} value={section.key} className="mt-0">
                  <div className="border-t border-border pt-6">
                    <ul className="space-y-3">
                      {section.items.map((itemKey, itemIndex) => (
                        <li key={itemIndex} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                          <span className="text-accent">•</span>
                          <span>{t(itemKey)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Masterclass - mantener formato original */}
          <div className="bg-background p-8">
            <h3 className="font-serif text-xl text-center text-foreground mb-4">
              {t("lessons.pricing.masterclass.title")}
            </h3>
            <p className="text-xs tracking-[0.15em] text-muted-foreground text-center mb-1">
              {t("lessons.pricing.startingFrom")}
            </p>
            <p className="text-center text-foreground mb-6">
              {t("lessons.pricing.masterclass.price")}
              <br />
              <span className="text-sm text-muted-foreground">{t("lessons.pricing.masterclass.duration")}</span>
            </p>

            <Tabs defaultValue="forWhom" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 h-auto gap-1">
                {groupLessonsSections.map((section) => (
                  <TabsTrigger 
                    key={section.key} 
                    value={section.key}
                    className="text-xs hover:bg-background/50 transition-colors py-2"
                  >
                    {t(section.titleKey)}
                  </TabsTrigger>
                ))}
              </TabsList>
              {groupLessonsSections.map((section) => (
                <TabsContent key={section.key} value={section.key} className="mt-0">
                  <div className="border-t border-border pt-6">
                    <ul className="space-y-3">
                      {section.items.map((itemKey, itemIndex) => (
                        <li key={itemIndex} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                          <span className="text-accent">•</span>
                          <span>{t(itemKey)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>

          {/* Talleres */}
          <div className="bg-background p-8">
            <h3 className="font-serif text-xl text-center text-foreground mb-4">
              {t("lessons.pricing.corporate.title")}
            </h3>
            <p className="text-xs tracking-[0.15em] text-muted-foreground text-center mb-1">
              {t("lessons.pricing.startingFrom")}
            </p>
            <p className="text-center text-foreground mb-6">
              {t("lessons.pricing.corporate.price")}
              <br />
              <span className="text-sm text-muted-foreground">{t("lessons.pricing.corporate.duration")}</span>
            </p>

            <Tabs defaultValue="forWhom" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6 h-auto gap-1">
                {corporateSections.map((section) => (
                  <TabsTrigger 
                    key={section.key} 
                    value={section.key}
                    className="text-xs hover:bg-background/50 transition-colors py-2"
                  >
                    {t(section.titleKey)}
                  </TabsTrigger>
                ))}
              </TabsList>
              {corporateSections.map((section) => (
                <TabsContent key={section.key} value={section.key} className="mt-0">
                  <div className="border-t border-border pt-6">
                    <ul className="space-y-3">
                      {section.items.map((itemKey, itemIndex) => (
                        <li key={itemIndex} className="text-sm text-muted-foreground leading-relaxed flex gap-2">
                          <span className="text-accent">•</span>
                          <span>{t(itemKey)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/contact"
            className="inline-block border-b border-foreground text-sm tracking-[0.15em] text-foreground pb-1 hover:border-accent hover:text-accent transition-colors"
          >
            {t("lessons.pricing.cta")}
          </Link>
        </div>
      </div>
    </section>
  )
}
