import { ref } from 'vue'
import { injectHead, useHead } from '@unhead/vue'
import { useI18n } from 'vue-i18n'
import {
  buildCanonicalUrl,
  buildHreflangAlternates,
  buildStructuredDataGraph,
  DEFAULT_OG_IMAGE,
} from '@/data/seo'
import type { SupportedLocale } from '@/locales'

const JSON_LD_SELECTOR = 'script[data-seo-jsonld="true"]'
const HREFLANG_SELECTOR = 'link[rel="alternate"][data-seo-hreflang="true"]'

function upsertMeta(attrName: 'name' | 'property', attrValue: string, content: string) {
  let element = document.head.querySelector(`meta[${attrName}="${attrValue}"]`)
  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attrName, attrValue)
    document.head.appendChild(element)
  }
  element.setAttribute('content', content)
}

function upsertCanonical(href: string | null) {
  const existing = document.head.querySelector('link[rel="canonical"]')
  if (!href) {
    existing?.remove()
    return
  }
  if (existing) {
    existing.setAttribute('href', href)
    return
  }
  const link = document.createElement('link')
  link.setAttribute('rel', 'canonical')
  link.setAttribute('href', href)
  document.head.appendChild(link)
}

function syncHreflangLinks(path: string | null) {
  document.head.querySelectorAll(HREFLANG_SELECTOR).forEach((el) => el.remove())
  if (!path) return

  for (const alt of buildHreflangAlternates(path)) {
    const link = document.createElement('link')
    link.setAttribute('rel', 'alternate')
    link.setAttribute('hreflang', alt.hreflang)
    link.setAttribute('href', alt.href)
    link.setAttribute('data-seo-hreflang', 'true')
    document.head.appendChild(link)
  }
}

function syncJsonLd(payload: Record<string, unknown> | null) {
  const existing = document.head.querySelector(JSON_LD_SELECTOR)
  if (!payload) {
    existing?.remove()
    return
  }
  const serialized = JSON.stringify(payload)
  if (existing) {
    existing.textContent = serialized
    return
  }
  const script = document.createElement('script')
  script.setAttribute('type', 'application/ld+json')
  script.setAttribute('data-seo-jsonld', 'true')
  script.textContent = serialized
  document.head.appendChild(script)
}

export interface SyncSeoOptions {
  routeName: string
  path: string
  titleKey: string
  descriptionKey: string
  locale: SupportedLocale
}

interface SeoHeadState {
  htmlAttrs?: { lang: string }
  title?: string
  meta?: Array<Record<string, string>>
  link?: Array<Record<string, string>>
  script?: Array<Record<string, string>>
}

export function useSeo() {
  const { t } = useI18n()
  const head = injectHead()
  const headInput = ref<SeoHeadState>({})

  if (head) {
    useHead(() => headInput.value)
  }

  function syncSeo({ routeName, path, titleKey, descriptionKey, locale }: SyncSeoOptions) {
    const title = t(titleKey)
    const description = t(descriptionKey)
    const isNotFound = routeName === 'not-found'
    const canonicalUrl = isNotFound ? null : buildCanonicalUrl(path)
    const ogUrl = canonicalUrl ?? buildCanonicalUrl('/')
    const ogLocale = locale === 'bn' ? 'bn_BD' : 'en_US'
    const robots = isNotFound ? 'noindex, nofollow' : 'index, follow'
    const structuredData = buildStructuredDataGraph(
      routeName,
      path,
      locale,
      title,
      description,
      t,
    )

    if (head) {
      const links: Array<Record<string, string>> = []
      if (canonicalUrl) {
        links.push({ rel: 'canonical', href: canonicalUrl })
        for (const alt of buildHreflangAlternates(path)) {
          links.push({
            rel: 'alternate',
            hreflang: alt.hreflang,
            href: alt.href,
            'data-seo-hreflang': 'true',
          })
        }
      }

      const scripts: Array<Record<string, string>> = structuredData
        ? [
            {
              type: 'application/ld+json',
              'data-seo-jsonld': 'true',
              innerHTML: JSON.stringify(structuredData),
            },
          ]
        : []

      headInput.value = {
        htmlAttrs: { lang: locale },
        title,
        meta: [
          { name: 'description', content: description },
          { name: 'robots', content: robots },
          { property: 'og:type', content: 'website' },
          { property: 'og:site_name', content: t('brand.name') },
          { property: 'og:title', content: title },
          { property: 'og:description', content: description },
          { property: 'og:url', content: ogUrl },
          { property: 'og:image', content: DEFAULT_OG_IMAGE },
          { property: 'og:locale', content: ogLocale },
          { name: 'twitter:card', content: 'summary_large_image' },
          { name: 'twitter:title', content: title },
          { name: 'twitter:description', content: description },
          { name: 'twitter:image', content: DEFAULT_OG_IMAGE },
        ],
        link: links,
        script: scripts,
      }
      return
    }

    if (typeof document === 'undefined') return

    document.title = title
    upsertMeta('name', 'description', description)
    upsertMeta('name', 'robots', robots)
    upsertCanonical(canonicalUrl)
    syncHreflangLinks(isNotFound ? null : path)

    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', t('brand.name'))
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', ogUrl)
    upsertMeta('property', 'og:image', DEFAULT_OG_IMAGE)
    upsertMeta('property', 'og:locale', ogLocale)

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', DEFAULT_OG_IMAGE)

    syncJsonLd(structuredData)
  }

  return { syncSeo }
}
