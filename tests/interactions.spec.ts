import { describe, expect, it } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import { createRouter, createMemoryHistory } from 'vue-router'
import { routes } from '@/router'
import { createAppI18n } from '@/locales'
import FeaturesPage from '@/pages/FeaturesPage.vue'
import PricingPage from '@/pages/PricingPage.vue'
import ContactPage from '@/pages/ContactPage.vue'
import FeatureShowcase from '@/components/sections/FeatureShowcase.vue'
import HeroSection from '@/components/sections/HeroSection.vue'
import PortalPreviewTabs from '@/components/sections/PortalPreviewTabs.vue'
import FaqAccordion from '@/components/common/FaqAccordion.vue'
import { FAQ_ITEMS } from '@/data/faqs'

async function mountWithRouter(component: unknown, path = '/') {
  const router = createRouter({
    history: createMemoryHistory(),
    routes,
  })
  await router.push(path)
  await router.isReady()

  const i18n = createAppI18n('en')
  const wrapper = mount(component as never, {
    global: {
      plugins: [router, i18n],
    },
  })
  await flushPromises()
  return { wrapper, router }
}

describe('Interactive SaaS Components & Pages', () => {
  it('switches HeroSection interactive console tabs cleanly', async () => {
    const { wrapper } = await mountWithRouter(HeroSection)
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs.length).toBe(4)
    expect(tabs[0]!.attributes('aria-selected')).toBe('true')

    await tabs[2]!.trigger('click')
    expect(tabs[2]!.attributes('aria-selected')).toBe('true')
    expect(wrapper.text()).toContain('Fee Collection — March Cycle')
  })

  it('switches FeatureShowcase tabs via click and ArrowRight keyboard navigation', async () => {
    const { wrapper } = await mountWithRouter(FeatureShowcase)
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs.length).toBe(4)
    expect(tabs[0]!.attributes('aria-selected')).toBe('true')

    await tabs[1]!.trigger('click')
    expect(tabs[1]!.attributes('aria-selected')).toBe('true')
    expect(wrapper.text()).toContain('Automated Tuition Billing')

    await tabs[1]!.trigger('keydown', { key: 'ArrowRight' })
    expect(tabs[2]!.attributes('aria-selected')).toBe('true')
    expect(wrapper.text()).toContain('Error-Free Marks Entry')
  })

  it('switches PortalPreviewTabs across Admin, Teacher, Student, and Parent roles', async () => {
    const { wrapper } = await mountWithRouter(PortalPreviewTabs)
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs.length).toBe(4)

    await tabs[3]!.trigger('click')
    expect(tabs[3]!.attributes('aria-selected')).toBe('true')
    expect(wrapper.text()).toContain('Real-Time Peace of Mind')
  })

  it('filters modules by category and search query on FeaturesPage with empty state reset', async () => {
    const { wrapper } = await mountWithRouter(FeaturesPage, '/features')
    expect(wrapper.text()).toContain('Showing 12 modules')

    const financeBtn = wrapper
      .findAll('button')
      .find((b) => b.text().trim() === 'Finance & Fees')
    await financeBtn!.trigger('click')
    expect(wrapper.text()).toContain('Showing 3 modules')

    const searchInput = wrapper.find('#feature-search-input')
    await searchInput.setValue('nonexistentxyz')
    expect(wrapper.text()).toContain('No matching modules found')

    const resetBtn = wrapper
      .findAll('button')
      .find((b) => b.text().trim() === 'Show All Modules')
    await resetBtn!.trigger('click')
    expect(wrapper.text()).toContain('Showing 12 modules')
  })

  it('toggles Monthly/Yearly billing on PricingPage and updates displayed price', async () => {
    const { wrapper } = await mountWithRouter(PricingPage, '/pricing')
    // Default is yearly (Starter = 2,000)
    expect(wrapper.text()).toContain('2,000')

    const monthlyBtn = wrapper.findAll('button').find((b) => b.text().trim() === 'Monthly')
    await monthlyBtn!.trigger('click')
    expect(wrapper.text()).toContain('2,500')
    expect(wrapper.text()).toContain('5,500')
  })

  it('validates and submits DemoRequestForm on ContactPage with pre-selected plan', async () => {
    const { wrapper } = await mountWithRouter(ContactPage, '/contact?plan=starter')
    const planSelect = wrapper.find<HTMLSelectElement>('#demo-plan')
    expect(planSelect.element.value).toBe('starter')

    await wrapper.find('form').trigger('submit.prevent')
    expect(wrapper.text()).toContain('Please enter your school or institution name.')
    expect(wrapper.text()).toContain('Please enter your full name.')

    await wrapper.find('#demo-institution').setValue('Dhaka Model High School')
    await wrapper.find('#demo-name').setValue('Kamrul Hasan')
    await wrapper.find('#demo-phone').setValue('01712345678')
    await wrapper.find('#demo-email').setValue('principal@dhakamodel.edu.bd')

    await wrapper.find('form').trigger('submit.prevent')
    await new Promise((r) => setTimeout(r, 300))
    await flushPromises()

    expect(wrapper.text()).toContain('Demo Request Received!')
    expect(wrapper.text()).toContain('Dhaka Model High School')
  })

  it('toggles FaqAccordion panels with aria-expanded', async () => {
    const acc = mount(FaqAccordion, {
      props: { items: FAQ_ITEMS },
      global: { plugins: [createAppI18n('en')] },
    })

    const firstTrigger = acc.find('#faq-trigger-q1')
    const secondTrigger = acc.find('#faq-trigger-q2')
    expect(firstTrigger.attributes('aria-expanded')).toBe('true')
    expect(secondTrigger.attributes('aria-expanded')).toBe('false')

    await secondTrigger.trigger('click')
    expect(firstTrigger.attributes('aria-expanded')).toBe('false')
    expect(secondTrigger.attributes('aria-expanded')).toBe('true')
  })
})
