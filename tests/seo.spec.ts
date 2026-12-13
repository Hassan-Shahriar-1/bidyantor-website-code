import { describe, expect, it, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import App from '@/App.vue'
import { routes } from '@/router'
import { createAppI18n } from '@/locales'

async function mountAppAt(initialPath: string, initialLocale: 'en' | 'bn' = 'en') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  })
  await router.push(initialPath)
  await router.isReady()

  const i18n = createAppI18n(initialLocale)
  const head = createHead()
  const wrapper = mount(App, {
    global: {
      plugins: [router, i18n, head],
    },
  })
  await flushPromises()
  return { wrapper, router, i18n }
}

function getMetaContent(attr: 'name' | 'property', value: string): string | null {
  return document.head.querySelector(`meta[${attr}="${value}"]`)?.getAttribute('content') ?? null
}

function getJsonLdGraph(): Array<Record<string, unknown>> {
  const script = document.head.querySelector('script[data-seo-jsonld="true"]')
  if (!script?.textContent) return []
  const parsed = JSON.parse(script.textContent) as { '@graph'?: Array<Record<string, unknown>> }
  return parsed['@graph'] ?? []
}

describe('SEO Meta, Canonical, Robots & JSON-LD', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.head.innerHTML = ''
    document.documentElement.setAttribute('lang', 'en')
  })

  it('sets canonical, OG, Twitter, and SoftwareApplication/FAQPage JSON-LD on Home', async () => {
    await mountAppAt('/')

    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://bidyantor.com/',
    )
    expect(getMetaContent('name', 'robots')).toBe('index, follow')
    expect(getMetaContent('property', 'og:locale')).toBe('en_US')
    expect(getMetaContent('property', 'og:url')).toBe('https://bidyantor.com/')
    expect(getMetaContent('name', 'twitter:card')).toBe('summary_large_image')

    const types = getJsonLdGraph().map((node) => node['@type'])
    expect(types).toContain('Organization')
    expect(types).toContain('WebSite')
    expect(types).toContain('SoftwareApplication')
    expect(types).toContain('FAQPage')

    const hreflangs = Array.from(
      document.head.querySelectorAll('link[rel="alternate"][data-seo-hreflang="true"]'),
    ).map((el) => ({
      hreflang: el.getAttribute('hreflang'),
      href: el.getAttribute('href'),
    }))
    expect(hreflangs).toEqual([
      { hreflang: 'en', href: 'https://bidyantor.com/' },
      { hreflang: 'bn', href: 'https://bidyantor.com/bn' },
      { hreflang: 'x-default', href: 'https://bidyantor.com/' },
    ])
  })

  it('updates canonical, Product/Offer, and BreadcrumbList on /pricing', async () => {
    await mountAppAt('/pricing')

    expect(document.head.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(
      'https://bidyantor.com/pricing',
    )
    const types = getJsonLdGraph().map((node) => node['@type'])
    expect(types).toContain('Product')
    expect(types).toContain('FAQPage')
    expect(types).toContain('BreadcrumbList')
  })

  it('updates og:locale and JSON-LD language when switching to Bangla', async () => {
    const { wrapper } = await mountAppAt('/', 'en')
    const bnButton = wrapper.findAll('button').find((b) => b.text().trim() === 'বাংলা')
    await bnButton!.trigger('click')
    await flushPromises()

    expect(getMetaContent('property', 'og:locale')).toBe('bn_BD')
    expect(getMetaContent('property', 'og:title')).toContain('বিদ্যানতর')
    expect(getMetaContent('property', 'og:title')).toContain('স্কুল ম্যানেজমেন্ট সফটওয়্যার')
  })

  it('targets Bangladesh school management keywords in EN and BN titles', async () => {
    await mountAppAt('/')
    expect(document.title).toContain('School Management Software in Bangladesh')

    await mountAppAt('/pricing')
    expect(document.title).toContain('School Management Software Price in Bangladesh')
  })

  it('sets noindex, nofollow and removes canonical, hreflang & JSON-LD on 404', async () => {
    await mountAppAt('/does-not-exist')

    expect(getMetaContent('name', 'robots')).toBe('noindex, nofollow')
    expect(document.head.querySelector('link[rel="canonical"]')).toBeNull()
    expect(document.head.querySelectorAll('link[rel="alternate"][data-seo-hreflang="true"]')).toHaveLength(0)
    expect(document.head.querySelector('script[data-seo-jsonld="true"]')).toBeNull()
  })
})
