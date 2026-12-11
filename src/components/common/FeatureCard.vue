<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppIcon from './AppIcon.vue'
import type { AccentTone, FeatureItem } from '@/data/features'

defineProps<{
  feature: FeatureItem
}>()

const { t } = useI18n()

const accentStyles: Record<AccentTone, string> = {
  blue: 'bg-brand-blue-soft text-brand-blue border-brand-blue-border',
  green: 'bg-brand-green-soft text-brand-green-text border-brand-green/25',
  cyan: 'bg-brand-cyan-soft text-brand-cyan-text border-brand-cyan/25',
  amber: 'bg-brand-amber-soft text-brand-amber-text border-brand-amber/30',
  violet: 'bg-brand-violet-soft text-brand-violet-text border-brand-violet/25',
}
</script>

<template>
  <article
    class="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-0.5 hover:border-brand-blue-border hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
  >
    <div
      class="flex h-12 w-12 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 motion-reduce:transform-none"
      :class="accentStyles[feature.accent]"
    >
      <AppIcon :name="feature.icon" :size="22" />
    </div>

    <h3 class="mt-5 text-lg font-bold text-brand-navy">
      {{ t(feature.titleKey) }}
    </h3>

    <p class="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
      {{ t(feature.descriptionKey) }}
    </p>
  </article>
</template>
