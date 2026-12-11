import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/pages/HomePage.vue'),
    meta: {
      titleKey: 'meta.titles.home',
      descriptionKey: 'meta.descriptions.home',
    },
  },
  {
    path: '/features',
    name: 'features',
    component: () => import('@/pages/FeaturesPage.vue'),
    meta: {
      titleKey: 'meta.titles.features',
      descriptionKey: 'meta.descriptions.features',
    },
  },
  {
    path: '/pricing',
    name: 'pricing',
    component: () => import('@/pages/PricingPage.vue'),
    meta: {
      titleKey: 'meta.titles.pricing',
      descriptionKey: 'meta.descriptions.pricing',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/pages/ContactPage.vue'),
    meta: {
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

export function createAppRouter() {
  return createRouter({
    history: createWebHistory(),
    routes,
    scrollBehavior(to, _from, savedPosition) {
      if (savedPosition) return savedPosition
      if (to.hash) {
        return { el: to.hash, behavior: 'smooth' }
      }
      return { top: 0 }
    },
  })
}

export const router = createAppRouter()
