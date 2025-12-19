import { Locale, i18n } from '@/lib/i18n/config'
import { ReactNode } from 'react'
import ScrollToTop from './scroll-to-top'

export async function generateStaticParams() {
  return i18n.locales.map((locale) => ({ lang: locale }))
}

export default function LangLayout({
  children,
  params,
}: {
  children: ReactNode
  params: { lang: Locale }
}) {
  return (
    <>
      <ScrollToTop />
      {children}
    </>
  )
}
