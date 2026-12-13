import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import type { SupportedLocale } from '@/locales'

export function stripLocalePrefix(path: string): string {
  const clean = path.split('?')[0]?.split('#')[0] || '/'
  if (clean === '/bn' || clean === '/bn/') {
    return '/'
  }
  if (clean.startsWith('/bn/')) {
    return clean.slice(3) || '/'
  }
  return clean
}

export function localizePath(path: string, locale: SupportedLocale): string {
  const base = stripLocalePrefix(path)
  if (locale === 'bn') {
    return base === '/' ? '/bn' : `/bn${base}`
  }
  return base
}

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
    meta: {
      locale: 'en' satisfies SupportedLocale,
      basePath: '/',
      titleKey: 'meta.titles.home',
      descriptionKey: 'meta.descriptions.home',
    },
  },
  {
    path: '/features',
    name: 'features',
    component: () => import('@/pages/FeaturesPage.vue'),
    meta: {
      locale: 'en' satisfies SupportedLocale,
      basePath: '/features',
      titleKey: 'meta.titles.features',
      descriptionKey: 'meta.descriptions.features',
    },
  },
  {
    path: '/pricing',
    name: 'pricing',
    component: () => import('@/pages/PricingPage.vue'),
    meta: {
      locale: 'en' satisfies SupportedLocale,
      basePath: '/pricing',
      titleKey: 'meta.titles.pricing',
      descriptionKey: 'meta.descriptions.pricing',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/ContactPage.vue'),
    meta: {
      locale: 'en' satisfies SupportedLocale,
      basePath: '/contact',
      titleKey: 'meta.titles.contact',
      descriptionKey: 'meta.descriptions.contact',
    },
  },
  {
    path: '/bn',
    name: 'bn-home',
    component: () => import('@/pages/HomePage.vue'),
    meta: {
      locale: 'bn' satisfies SupportedLocale,
      basePath: '/',
      titleKey: 'meta.titles.home',
      descriptionKey: 'meta.descriptions.home',
    },
  },
  {
    path: '/bn/features',
    name: 'bn-features',
    component: () => import('@/pages/FeaturesPage.vue'),
    meta: {
      locale: 'bn' satisfies SupportedLocale,
      basePath: '/features',
      titleKey: 'meta.titles.features',
      descriptionKey: 'meta.descriptions.features',
    },
  },
  {
    path: '/bn/pricing',
    name: 'bn-pricing',
    component: () => import('@/pages/PricingPage.vue'),
    meta: {
      locale: 'bn' satisfies SupportedLocale,
      basePath: '/pricing',
      titleKey: 'meta.titles.pricing',
      descriptionKey: 'meta.descriptions.pricing',
    },
  },
  {
    path: '/bn/contact',
    name: 'bn-contact',
    component: () => import('@/pages/ContactPage.vue'),
    meta: {
      locale: 'bn' satisfies SupportedLocale,
      basePath: '/contact',
      titleKey: 'meta.titles.contact',
      descriptionKey: 'meta.descriptions.contact',
    },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/NotFoundPage.vue'),
    meta: {
      titleKey: 'meta.titles.notFound',
      descriptionKey: 'meta.descriptions.notFound',
    },
  },
]

export const scrollBehavior: NonNullable<Parameters<typeof createRouter>[0]['scrollBehavior']> = (
  to,
  _from,
  savedPosition,
) => {
  if (savedPosition) return savedPosition
  if (to.hash) {
    return { el: to.hash, behavior: 'smooth' }
  }
  return { top: 0 }
}

export function createAppRouter() {
  return createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior,
  })
}

export const router = createAppRouter()
