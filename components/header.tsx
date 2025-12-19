"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { usePathname } from "next/navigation"
import { LanguageSelector } from "./language-selector"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()
  
  // Extract current language from pathname
  const currentLang = pathname.split('/')[1] === 'es' || pathname.split('/')[1] === 'en' 
    ? pathname.split('/')[1] 
    : 'es'

  // Navigation translations
  const navTranslations = {
    en: {
      bridal: "Bridal",
      services: "Services",
      makeupLessons: "Makeup Lessons",
      about: "About",
      contact: "Contact",
      blog: "Blog"
    },
    es: {
      bridal: "Novia",
      services: "Servicios",
      makeupLessons: "Clases de Maquillaje",
      about: "Sobre Mí",
      contact: "Contacto",
      blog: "Blog"
    }
  }

  const t = navTranslations[currentLang as 'en' | 'es'] || navTranslations.es

  const navItems = [
    { name: t.bridal, href: `/${currentLang}/bridal` },
    { name: t.services, href: `/${currentLang}/services` },
    { name: t.makeupLessons, href: `/${currentLang}/makeup-lessons` },
    { name: t.about, href: `/${currentLang}/about` },
    { name: t.contact, href: `/${currentLang}/contact` },
    { name: t.blog, href: `/${currentLang}/blog` },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm">
      <div className="border-b border-border/50">
        <div className="max-w-7xl mx-auto px-6 py-2 flex justify-end">
          <LanguageSelector />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href={`/${currentLang}`} className="font-serif text-xl tracking-wide text-foreground">
          GABRIELA ALVAREZ
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm tracking-wider transition-colors font-sans ${
                pathname === item.href ? "text-foreground" : "text-foreground/60 hover:text-foreground"
              }`}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-foreground"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <nav className="md:hidden bg-background border-t border-border px-6 py-4">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm tracking-wider transition-colors font-sans ${
                  pathname === item.href ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="pt-2 border-t border-border mt-2">
              <LanguageSelector />
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}
