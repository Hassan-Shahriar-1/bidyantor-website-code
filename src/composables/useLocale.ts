import { computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import { LOCALE_STORAGE_KEY, type SupportedLocale } from '@/locales'
import { localizePath } from '@/router'

export function applyDocumentLocale(lang: SupportedLocale) {
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('lang', lang)
  }
}

export function useLocale() {
  const { locale, t } = useI18n()

  let router: ReturnType<typeof useRouter> | null = null
  let route: ReturnType<typeof useRoute> | null = null
  try {
    router = useRouter()
    route = useRoute()
  } catch {
    // Allow useLocale() outside router context
  }

  const currentLocale = computed<SupportedLocale>(() =>
    locale.value === 'bn' ? 'bn' : 'en',
  )

  function applyLocaleState(next: SupportedLocale) {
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

  function setLocale(next: SupportedLocale) {
    applyLocaleState(next)
    if (router && route && route.name !== 'not-found') {
      const targetPath = localizePath(route.path, next)
      if (targetPath !== route.path) {
        void router.push({
          path: targetPath,
          query: route.query,
          hash: route.hash,
        })
      }
    }
  }

  function toggleLocale() {
    setLocale(currentLocale.value === 'en' ? 'bn' : 'en')
  }

  function localizeRoute(path: string): string {
    return localizePath(path, currentLocale.value)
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
    applyLocaleState,
    setLocale,
    toggleLocale,
    localizeRoute,
    syncDocumentMeta,
  }
}
