<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const stats = [
  { valueKey: 'stats.institutionsValue', labelKey: 'stats.institutionsLabel' },
  { valueKey: 'stats.studentsValue', labelKey: 'stats.studentsLabel' },
  { valueKey: 'stats.uptimeValue', labelKey: 'stats.uptimeLabel' },
  { valueKey: 'stats.supportValue', labelKey: 'stats.supportLabel' },
]
</script>

<template>
  <section class="border-b border-slate-100 bg-slate-50/70 py-10">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <dl class="grid grid-cols-2 gap-6 text-center lg:grid-cols-4">
        <div
          v-for="item in stats"
          :key="item.valueKey"
          class="rounded-xl bg-white px-4 py-5 shadow-2xs border border-slate-200/70"
        >
          <dt class="text-xs font-semibold text-slate-600 sm:text-sm">
            {{ t(item.labelKey) }}
          </dt>
          <dd class="mt-1.5 text-2xl font-extrabold tracking-tight text-brand-navy sm:text-3xl">
            {{ t(item.valueKey) }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
