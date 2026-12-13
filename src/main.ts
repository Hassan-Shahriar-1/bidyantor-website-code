import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes, scrollBehavior } from './router'
import { createAppI18n, getInitialLocale } from './locales'
import './styles/main.css'

export const createApp = ViteSSG(
  App,
  {
    routes,
    scrollBehavior,
  },
  ({ app, router, isClient }) => {
    const initialLocale = isClient ? getInitialLocale() : 'en'
    const i18n = createAppI18n(initialLocale)
    app.use(i18n)

    router.beforeEach((to) => {
      const routeLocale = to.meta.locale
      if (routeLocale === 'en' || routeLocale === 'bn') {
        i18n.global.locale.value = routeLocale
      }
    })

    if (isClient) {
      router.afterEach((to) => {
        const w = window as Window & {
          dataLayer?: Array<Record<string, unknown>>
          gtag?: (...args: unknown[]) => void
        }
        if (typeof w.gtag === 'function') {
          w.gtag('event', 'page_view', {
            page_path: to.fullPath,
            page_title: document.title,
          })
        } else {
          w.dataLayer = w.dataLayer || []
          w.dataLayer.push({
            event: 'page_view',
            page_path: to.fullPath,
            page_title: document.title,
          })
        }
      })
    }
  },
)
