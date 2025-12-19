"use client"

import Link from "next/link"
import { Instagram, Facebook, Mail } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="py-16 md:py-20 bg-[#f1ebe7]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Left: Services Menu */}
          <div>
            <h4 className="font-serif text-lg text-[#472d1e] mb-6 italic">{t("footer.services")}</h4>
            <nav className="space-y-3">
              <Link
                href="/bridal"
                className="block text-sm text-[#472d1e]/70 hover:text-[#472d1e] transition-colors font-sans"
              >
                {t("footer.bridal")}
              </Link>
              <Link
                href="/services"
                className="block text-sm text-[#472d1e]/70 hover:text-[#472d1e] transition-colors font-sans"
              >
                {t("footer.specialEvents")}
              </Link>
              <Link
                href="/makeup-lessons"
                className="block text-sm text-[#472d1e]/70 hover:text-[#472d1e] transition-colors font-sans"
              >
                {t("footer.lessons")}
              </Link>
              <Link
                href="/blog"
                className="block text-sm text-[#472d1e]/70 hover:text-[#472d1e] transition-colors font-sans"
              >
                {t("footer.blog")}
              </Link>
            </nav>
          </div>

          {/* Center: Logo/Monogram */}
          <div className="flex flex-col items-center justify-center">
            <div className="font-serif text-5xl md:text-6xl text-[#472d1e] tracking-tight">
              <span className="relative">
                G<span className="absolute -right-2 top-0">A</span>
              </span>
            </div>
            <p className="mt-4 text-xs tracking-[0.2em] text-[#ab9a89] font-sans">{t("footer.weddingMakeup")}</p>
            <div className="flex gap-4 mt-6">
              <Link
                href="#"
                className="text-[#472d1e]/60 hover:text-[#472d1e] transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </Link>
              <Link href="#" className="text-[#472d1e]/60 hover:text-[#472d1e] transition-colors" aria-label="Facebook">
                <Facebook size={18} />
              </Link>
              <Link href="#" className="text-[#472d1e]/60 hover:text-[#472d1e] transition-colors" aria-label="Email">
                <Mail size={18} />
              </Link>
            </div>
          </div>

          {/* Right: Info Menu */}
          <div className="md:text-right">
            <h4 className="font-serif text-lg text-[#472d1e] mb-6 italic">{t("footer.info")}</h4>
            <nav className="space-y-3">
              <Link
                href="/contact"
                className="block text-sm text-[#472d1e]/70 hover:text-[#472d1e] transition-colors font-sans"
              >
                {t("footer.contactMe")}
              </Link>
              <Link
                href="#"
                className="block text-sm text-[#472d1e]/70 hover:text-[#472d1e] transition-colors font-sans"
              >
                {t("footer.policies")}
              </Link>
              <Link
                href="#"
                className="block text-sm text-[#472d1e]/70 hover:text-[#472d1e] transition-colors font-sans"
              >
                {t("footer.privacy")}
              </Link>
              <Link
                href="#"
                className="block text-sm text-[#472d1e]/70 hover:text-[#472d1e] transition-colors font-sans"
              >
                {t("footer.terms")}
              </Link>
            </nav>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-16 pt-8 border-t border-[#e3ddd2] text-center">
          <p className="text-xs text-[#472d1e]/50 font-sans">{t("footer.copyright")}</p>
        </div>
      </div>
    </footer>
  )
}
