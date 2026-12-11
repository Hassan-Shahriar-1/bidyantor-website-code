import { createI18n } from 'vue-i18n'
import en from './en.json'
import bn from './bn.json'

export type SupportedLocale = 'en' | 'bn'

export const LOCALE_STORAGE_KEY = 'bidyantor_locale'

export function getInitialLocale(): SupportedLocale {
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY)
      if (saved === 'en' || saved === 'bn') {
        return saved
      }
    } catch {
      // Ignore storage access failures in restricted browsing modes
    }
  }
  return 'en'
}

export function createAppI18n(initialLocale: SupportedLocale = getInitialLocale()) {
  return createI18n({
    legacy: false,
    locale: initialLocale,
    fallbackLocale: 'en',
    messages: {
      en,
      bn,
    },
  })
}

export const i18n = createAppI18n()
