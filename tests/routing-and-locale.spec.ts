import { describe, expect, it, beforeEach } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import App from '@/App.vue'
import { routes } from '@/router'
import { createAppI18n, LOCALE_STORAGE_KEY } from '@/locales'

async function mountAppAt(initialPath: string, initialLocale: 'en' | 'bn' = 'en') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  })
  await router.push(initialPath)
  await router.isReady()

  const i18n = createAppI18n(initialLocale)
  const wrapper = mount(App, {
    global: {
      plugins: [router, i18n],
    },
  })
  await flushPromises()
  return { wrapper, router, i18n }
}

describe('Routing & Bilingual Localization', () => {
  beforeEach(() => {
    window.localStorage.clear()
    document.documentElement.setAttribute('lang', 'en')
  })

  it('renders HomePage on / and updates document title', async () => {
    const { wrapper } = await mountAppAt('/')
    expect(wrapper.find('h1').text()).toContain('Run Your Entire School')
    expect(document.title).toContain('Bidyantor')
  })

  it('navigates across separated pages (/features, /pricing, /contact, 404)', async () => {
    const { wrapper, router } = await mountAppAt('/features')
    expect(wrapper.find('h1').text()).toContain('Every Tool Your School Needs')

    await router.push('/pricing')
    await flushPromises()
    expect(wrapper.find('h1').text()).toContain('Transparent Plans')

    await router.push('/contact')
    await flushPromises()
    expect(wrapper.find('h1').text()).toContain('Book Your Free Live Demo')

    await router.push('/non-existent-route')
    await flushPromises()
    expect(wrapper.find('h1').text()).toContain('Page Not Found')
  })

  it('switches cleanly between EN and Bangla (bn), updates <html lang>, and navigates to /bn', async () => {
    const { wrapper, router } = await mountAppAt('/', 'en')
    expect(document.documentElement.getAttribute('lang')).toBe('en')

    const bnButton = wrapper.findAll('button').find((b) => b.text().trim() === 'বাংলা')
    expect(bnButton).toBeDefined()
    await bnButton!.trigger('click')
    await flushPromises()

    expect(router.currentRoute.value.path).toBe('/bn')
    expect(document.documentElement.getAttribute('lang')).toBe('bn')
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe('bn')
    expect(wrapper.find('h1').text()).toContain('আপনার পুরো শিক্ষাপ্রতিষ্ঠান')
    expect(document.title).toContain('বিদ্যানতর')
  })

  it('loads Bangla automatically when visiting /bn/pricing directly', async () => {
    const { wrapper } = await mountAppAt('/bn/pricing', 'en')
    expect(document.documentElement.getAttribute('lang')).toBe('bn')
    expect(wrapper.find('h1').text()).toContain('প্রতিষ্ঠানের আকার অনুযায়ী')
  })

  it('toggles the mobile navigation drawer with accessible aria-expanded', async () => {
    const { wrapper } = await mountAppAt('/')
    const menuBtn = wrapper.find('button[aria-controls="mobile-nav-drawer"]')
    expect(menuBtn.attributes('aria-expanded')).toBe('false')

    await menuBtn.trigger('click')
    expect(menuBtn.attributes('aria-expanded')).toBe('true')
    expect(wrapper.find('#mobile-nav-drawer').exists()).toBe(true)
  })
})
