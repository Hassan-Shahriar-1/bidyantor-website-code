<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { RouterLink, useRoute } from 'vue-router'
import BrandLogo from '@/components/common/BrandLogo.vue'
import AppButton from '@/components/common/AppButton.vue'
import LanguageSwitcher from '@/components/common/LanguageSwitcher.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { buildWhatsappUrl, CONTACT_CONFIG } from '@/data/contact'
import { useLocale } from '@/composables/useLocale'

const { t } = useI18n()
const { localizeRoute } = useLocale()
const route = useRoute()
const mobileMenuOpen = ref(false)

function isActiveNav(name: string) {
  return route.name === name || route.name === `bn-${name}`
}

const navLinks = [
  { to: '/', labelKey: 'nav.home', name: 'home' },
  { to: '/features', labelKey: 'nav.features', name: 'features' },
  { to: '/pricing', labelKey: 'nav.pricing', name: 'pricing' },
  { to: '/contact', labelKey: 'nav.contact', name: 'contact' },
]

const currentYear = new Date().getFullYear()
const whatsappHref = buildWhatsappUrl('Hello Bidyantor Team, I would like to learn more about your school management software.')

watch(
  () => route.fullPath,
  () => {
    mobileMenuOpen.value = false
  },
)

function handleKeydown(event: KeyboardEvent) {
  if (mobileMenuOpen.value && event.key === 'Escape') {
    mobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-slate-900">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
    >
      {{ t('nav.skipToContent') }}
    </a>

    <header class="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      <div class="site-container flex items-center justify-between gap-4 py-3">
        <BrandLogo />

        <nav
          :aria-label="t('nav.mainNavigation')"
          class="hidden items-center gap-1 md:flex"
        >
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="localizeRoute(link.to)"
            class="rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors duration-150 motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            :class="
              isActiveNav(link.name)
                ? 'bg-brand-blue-soft text-brand-blue'
                : 'text-slate-700 hover:bg-slate-100 hover:text-brand-navy'
            "
          >
            {{ t(link.labelKey) }}
          </RouterLink>
        </nav>

        <div class="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <AppButton to="/contact" variant="primary" size="sm">
            {{ t('nav.bookDemo') }}
          </AppButton>
        </div>

        <div class="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            :aria-expanded="mobileMenuOpen"
            aria-controls="mobile-nav-drawer"
            :aria-label="mobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')"
            class="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-brand-navy hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue cursor-pointer"
            @click="mobileMenuOpen = !mobileMenuOpen"
          >
            <AppIcon :name="mobileMenuOpen ? 'close' : 'menu'" :size="20" />
          </button>
        </div>
      </div>

      <div
        v-if="mobileMenuOpen"
        id="mobile-nav-drawer"
        class="border-t border-slate-200 bg-white px-4 py-4 shadow-md md:hidden"
      >
        <nav :aria-label="t('nav.mainNavigation')" class="flex flex-col gap-1.5">
          <RouterLink
            v-for="link in navLinks"
            :key="link.to"
            :to="localizeRoute(link.to)"
            class="rounded-lg px-3.5 py-2.5 text-sm font-semibold"
            :class="
              isActiveNav(link.name)
                ? 'bg-brand-blue-soft text-brand-blue'
                : 'text-slate-700 hover:bg-slate-100'
            "
          >
            {{ t(link.labelKey) }}
          </RouterLink>
          <div class="mt-2 pt-2 border-t border-slate-100">
            <AppButton to="/contact" variant="primary" block>
              {{ t('nav.bookDemo') }}
            </AppButton>
          </div>
        </nav>
      </div>
    </header>

    <main id="main-content" class="flex-1">
      <slot />
    </main>

    <footer class="border-t border-brand-navy-soft bg-brand-navy text-slate-200">
      <div class="site-container py-12 lg:py-16">
        <div class="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div class="lg:col-span-2">
            <BrandLogo surface="dark" size="sm" />
            <p class="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              {{ t('footer.description') }}
            </p>
          </div>

          <div>
            <h2 class="text-sm font-bold tracking-wider text-white uppercase">
              {{ t('footer.productHeading') }}
            </h2>
            <ul class="mt-4 space-y-2.5 text-sm">
              <li v-for="link in navLinks" :key="link.to">
                <RouterLink
                  :to="localizeRoute(link.to)"
                  class="text-slate-300 transition-colors hover:text-white focus:outline-none focus-visible:underline"
                >
                  {{ t(link.labelKey) }}
                </RouterLink>
              </li>
            </ul>
          </div>

          <div>
            <h2 class="text-sm font-bold tracking-wider text-white uppercase">
              {{ t('footer.contactHeading') }}
            </h2>
            <ul class="mt-4 space-y-3 text-sm text-slate-300">
              <li>
                <a :href="CONTACT_CONFIG.phoneHref" class="inline-flex items-center gap-2 hover:text-white">
                  <AppIcon name="phone" :size="15" />
                  <span>{{ t('contact.phoneValue') }}</span>
                </a>
              </li>
              <li>
                <a :href="CONTACT_CONFIG.emailHref" class="inline-flex items-center gap-2 hover:text-white">
                  <AppIcon name="mail" :size="15" />
                  <span>{{ t('contact.emailValue') }}</span>
                </a>
              </li>
              <li>
                <a
                  :href="whatsappHref"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 hover:text-white"
                >
                  <AppIcon name="whatsapp" :size="15" />
                  <span>{{ t('footer.whatsapp') }}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row"
        >
          <p>{{ t('footer.copyright', { year: currentYear }) }}</p>
          <p>{{ t('footer.madeFor') }}</p>
        </div>
      </div>
    </footer>
  </div>
</template>
