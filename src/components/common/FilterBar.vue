<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppIcon from './AppIcon.vue'
import type { FeatureCategory } from '@/data/features'

defineProps<{
  categories: Array<{ id: FeatureCategory; labelKey: string }>
  activeCategory: FeatureCategory
  searchQuery: string
  resultsCount: number
}>()

const emit = defineEmits<{
  'update:activeCategory': [category: FeatureCategory]
  'update:searchQuery': [query: string]
}>()

const { t } = useI18n()
</script>

<template>
  <div class="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
    <div class="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div class="relative w-full lg:max-w-md">
        <label for="feature-search-input" class="sr-only">
          {{ t('featuresPage.searchLabel') }}
        </label>
        <span
          class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400"
        >
          <AppIcon name="search" :size="18" />
        </span>
        <input
          id="feature-search-input"
          type="search"
          :value="searchQuery"
          :placeholder="t('featuresPage.searchPlaceholder')"
          class="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
          @input="emit('update:searchQuery', ($event.target as HTMLInputElement).value)"
        />
        <button
          v-if="searchQuery"
          type="button"
          :aria-label="t('featuresPage.clearSearch')"
          class="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue rounded-md cursor-pointer"
          @click="emit('update:searchQuery', '')"
        >
          <AppIcon name="close" :size="16" />
        </button>
      </div>

      <div class="flex flex-wrap items-center gap-2" role="group" :aria-label="t('featuresPage.categories.all')">
        <button
          v-for="cat in categories"
          :key="cat.id"
          type="button"
          :aria-pressed="activeCategory === cat.id"
          class="rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-150 motion-reduce:transition-none sm:text-sm cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          :class="
            activeCategory === cat.id
              ? 'bg-brand-blue text-white shadow-xs'
              : 'border border-slate-200 bg-white text-slate-700 hover:border-brand-blue-border hover:text-brand-blue'
          "
          @click="emit('update:activeCategory', cat.id)"
        >
          {{ t(cat.labelKey) }}
        </button>
      </div>
    </div>

    <p class="mt-3 text-xs font-medium text-slate-500">
      {{ t('featuresPage.resultsCount', { count: resultsCount }) }}
    </p>
  </div>
</template>
