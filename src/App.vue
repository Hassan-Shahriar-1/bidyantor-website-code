<script setup lang="ts">
import { watch } from 'vue'
import { RouterView, useRoute } from 'vue-router'
import MarketingLayout from '@/layouts/MarketingLayout.vue'
import { useLocale } from '@/composables/useLocale'

const route = useRoute()
const { currentLocale, syncDocumentMeta } = useLocale()

watch(
  [() => route.fullPath, currentLocale],
  () => {
    const titleKey = typeof route.meta.titleKey === 'string' ? route.meta.titleKey : 'meta.titles.home'
    const descriptionKey =
      typeof route.meta.descriptionKey === 'string'
        ? route.meta.descriptionKey
        : 'meta.descriptions.home'
    syncDocumentMeta(titleKey, descriptionKey)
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
