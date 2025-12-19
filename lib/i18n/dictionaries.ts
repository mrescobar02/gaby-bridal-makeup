import 'server-only'
import type { Locale } from './config'

export const getDictionary = async (locale: Locale) => {
  if (locale === 'en') {
    return import('./dictionaries/en.json').then((module) => module.default)
  }
  return import('./dictionaries/es.json').then((module) => module.default)
}
