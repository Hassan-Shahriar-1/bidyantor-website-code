<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionHeader from '@/components/common/SectionHeader.vue'
import FilterBar from '@/components/common/FilterBar.vue'
import FeatureCard from '@/components/common/FeatureCard.vue'
import AppButton from '@/components/common/AppButton.vue'
import CtaBanner from '@/components/common/CtaBanner.vue'
import FeatureShowcase from '@/components/sections/FeatureShowcase.vue'
import PortalPreviewTabs from '@/components/sections/PortalPreviewTabs.vue'
import { FEATURE_CATEGORIES } from '@/data/features'
import { useFeatureFilter } from '@/composables/useFeatureFilter'

const { t } = useI18n()
const { activeCategory, searchQuery, filteredFeatures, setCategory, resetFilters } =
  useFeatureFilter()
</script>

<template>
  <div>
    <section class="border-b border-slate-100 bg-gradient-to-b from-brand-blue-soft/60 to-white py-14 sm:py-20">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          heading-tag="h1"
          :eyebrow="t('featuresPage.eyebrow')"
          :title="t('featuresPage.title')"
          :subtitle="t('featuresPage.subtitle')"
        />

        <div class="mt-10">
          <FilterBar
            :categories="FEATURE_CATEGORIES"
            :active-category="activeCategory"
            :search-query="searchQuery"
            :results-count="filteredFeatures.length"
            @update:active-category="setCategory"
            @update:search-query="searchQuery = $event"
          />
        </div>

        <div
          v-if="filteredFeatures.length > 0"
          class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <FeatureCard v-for="item in filteredFeatures" :key="item.id" :feature="item" />
        </div>

        <div
          v-else
          class="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-10 text-center"
        >
          <h2 class="text-lg font-bold text-brand-navy">
            {{ t('featuresPage.emptyTitle') }}
          </h2>
          <p class="mt-2 text-sm text-slate-600">
            {{ t('featuresPage.emptySubtitle') }}
          </p>
          <div class="mt-5">
            <AppButton variant="secondary" @click="resetFilters">
              {{ t('featuresPage.resetFilters') }}
            </AppButton>
          </div>
        </div>
      </div>
    </section>

    <FeatureShowcase />
    <PortalPreviewTabs />
    <CtaBanner />
  </div>
</template>
