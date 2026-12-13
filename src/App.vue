<script setup lang="ts">
import { watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import MarketingLayout from '@/layouts/MarketingLayout.vue'
import { useLocale } from '@/composables/useLocale'
import { useSeo } from '@/composables/useSeo'
import type { SupportedLocale } from '@/locales'

const route = useRoute()
const { currentLocale, applyLocaleState } = useLocale()
const { syncSeo } = useSeo()

watch(
  [() => route.fullPath, currentLocale],
  () => {
    const routeLocale = route.meta.locale as SupportedLocale | undefined
    if (routeLocale && routeLocale !== currentLocale.value) {
      applyLocaleState(routeLocale)
    }

    const rawName = typeof route.name === 'string' ? route.name : 'home'
    const routeName = rawName.startsWith('bn-') ? rawName.slice(3) : rawName
    const titleKey = typeof route.meta.titleKey === 'string' ? route.meta.titleKey : 'meta.titles.home'
    const descriptionKey =
      typeof route.meta.descriptionKey === 'string'
        ? route.meta.descriptionKey
        : 'meta.descriptions.home'
    syncSeo({
      routeName,
      path: route.path,
      titleKey,
      descriptionKey,
      locale: routeLocale ?? currentLocale.value,
    })
  },
  { immediate: true },
)
</script>

<template>
  <MarketingLayout>
    <RouterView v-slot="{ Component }">
      <Transition name="page-fade" mode="out-in">
        <component :is="Component" :key="route.name" />
      </Transition>
    </RouterView>
  </MarketingLayout>
</template>
