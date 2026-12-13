import { CONTACT_CONFIG } from '@/data/contact'
import { FAQ_ITEMS } from '@/data/faqs'
import { PRICING_PLANS } from '@/data/pricing'
import type { SupportedLocale } from '@/locales'
import { localizePath } from '@/router'

export const SITE_URL = 'https://bidyantor.com'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`

type TranslateFn = (key: string) => string

export function buildCanonicalUrl(path: string): string {
  const cleanPath = path.split('?')[0]?.split('#')[0] || '/'
  if (cleanPath === '/') {
    return `${SITE_URL}/`
  }
  return `${SITE_URL}${cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`}`
}

export function buildHreflangAlternates(path: string) {
  const enUrl = buildCanonicalUrl(localizePath(path, 'en'))
  const bnUrl = buildCanonicalUrl(localizePath(path, 'bn'))
  return [
    { hreflang: 'en', href: enUrl },
    { hreflang: 'bn', href: bnUrl },
    { hreflang: 'x-default', href: enUrl },
  ] as const
}

export function buildStructuredDataGraph(
  routeName: string,
  path: string,
  locale: SupportedLocale,
  pageTitle: string,
  pageDescription: string,
  t: TranslateFn,
): Record<string, unknown> | null {
  if (routeName === 'not-found') {
    return null
  }

  const brandName = t('brand.name')
  const canonicalUrl = buildCanonicalUrl(path)
  const inLanguage = locale === 'bn' ? 'bn-BD' : 'en-US'

  const graph: Array<Record<string, unknown>> = [
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: brandName,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/favicon.png`,
      email: CONTACT_CONFIG.email,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: CONTACT_CONFIG.email,
        availableLanguage: ['English', 'Bengali'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: brandName,
      description: pageDescription,
      inLanguage,
      publisher: { '@id': `${SITE_URL}/#organization` },
    },
  ]

  if (routeName === 'home') {
    graph.push({
      '@type': 'SoftwareApplication',
      name: brandName,
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      url: `${SITE_URL}/`,
      description: pageDescription,
      inLanguage: ['en', 'bn'],
      offers: {
        '@type': 'Offer',
        price: '2500',
        priceCurrency: 'BDT',
        availability: 'https://schema.org/InStock',
      },
      publisher: { '@id': `${SITE_URL}/#organization` },
    })
  }

  if (routeName === 'home' || routeName === 'pricing') {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: FAQ_ITEMS.map((item) => ({
        '@type': 'Question',
        name: t(item.questionKey),
        acceptedAnswer: {
          '@type': 'Answer',
          text: t(item.answerKey),
        },
      })),
    })
  }

  if (routeName === 'pricing') {
    graph.push({
      '@type': 'Product',
      name: `${brandName} — ${t('brand.tagline')}`,
      description: pageDescription,
      brand: { '@id': `${SITE_URL}/#organization` },
      offers: PRICING_PLANS.filter((plan) => plan.monthlyBdt !== null).map((plan) => ({
        '@type': 'Offer',
        name: t(plan.nameKey),
        description: t(plan.descriptionKey),
        price: String(plan.monthlyBdt),
        priceCurrency: 'BDT',
        url: canonicalUrl,
        availability: 'https://schema.org/InStock',
      })),
    })
  }

  if (routeName !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: t('nav.home'),
          item: `${SITE_URL}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: pageTitle,
          item: canonicalUrl,
        },
      ],
    })
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  }
}
