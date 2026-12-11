import { computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { LOCALE_STORAGE_KEY, type SupportedLocale } from '@/locales'

export function applyDocumentLocale(lang: SupportedLocale) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', lang)
  }
}

export function useLocale() {
  const { locale, t } = useI18n()

  const currentLocale = computed<SupportedLocale>(() =>
    locale.value === 'bn' ? 'bn' : 'en',
  )

  function setLocale(next: SupportedLocale) {
    locale.value = next
    applyDocumentLocale(next)
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(LOCALE_STORAGE_KEY, next)
      } catch {
        // Ignore storage write failures
      }
    }
  }

  function toggleLocale() {
    setLocale(currentLocale.value === 'en' ? 'bn' : 'en')
  }

  function syncDocumentMeta(titleKey?: string, descriptionKey?: string) {
    if (typeof document === 'undefined') return
    if (titleKey) {
      document.title = t(titleKey)
    }
    if (descriptionKey) {
      const meta = document.querySelector('meta[name="description"]')
      if (meta) {
        meta.setAttribute('content', t(descriptionKey))
      }
    }
  }

  watch(
    currentLocale,
    (lang) => {
      applyDocumentLocale(lang)
    },
    { immediate: true },
  )

  return {
    currentLocale,
    setLocale,
    toggleLocale,
    syncDocumentMeta,
  }
}
