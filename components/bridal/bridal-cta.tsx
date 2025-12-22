"use client"

import Link from "next/link"
import { useLanguage } from "@/lib/language-context"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function BridalCTA() {
  const { t } = useLanguage()
  const pathname = usePathname()
  const currentLang = pathname.split('/')[1] || 'es'

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-6 max-w-3xl text-center">
        <h2 className="font-serif text-3xl md:text-5xl text-foreground mb-6">
          <em className="italic">{t("bridal.cta.title")}</em>
        </h2>
        
        <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-8 max-w-2xl mx-auto">
          {t("bridal.cta.description")}
        </p>

        <Link href={`/${currentLang}/contact#contact-form`}>
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 flex items-center gap-2 mx-auto"
          >
            {t("bridal.cta.button")}
            <ArrowRight className="w-5 h-5" />
          </Button>
        </Link>
      </div>
    </section>
  )
}
