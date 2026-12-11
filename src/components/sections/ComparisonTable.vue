<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppIcon from '@/components/common/AppIcon.vue'
import { COMPARISON_ROWS } from '@/data/pricing'

const { t } = useI18n()
</script>

<template>
  <div class="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
    <table class="min-w-full divide-y divide-slate-200 text-left text-sm">
      <thead class="bg-slate-50">
        <tr>
          <th scope="col" class="px-5 py-4 font-bold text-brand-navy">
            {{ t('pricing.tableFeatureHeader') }}
          </th>
          <th scope="col" class="px-5 py-4 text-center font-bold text-brand-navy">
            {{ t('pricing.plans.starter.name') }}
          </th>
          <th
            scope="col"
            class="bg-brand-blue-soft/70 px-5 py-4 text-center font-bold text-brand-blue"
          >
            {{ t('pricing.plans.growth.name') }}
          </th>
          <th scope="col" class="px-5 py-4 text-center font-bold text-brand-navy">
            {{ t('pricing.plans.enterprise.name') }}
          </th>
        </tr>
      </thead>
      <tbody class="divide-y divide-slate-100">
        <tr v-for="row in COMPARISON_ROWS" :key="row.id" class="hover:bg-slate-50/50">
          <th scope="row" class="px-5 py-3.5 font-medium text-slate-700">
            {{ t(row.labelKey) }}
          </th>

          <td
            v-for="(val, colKey) in { starter: row.starter, growth: row.growth, enterprise: row.enterprise }"
            :key="colKey"
            class="px-5 py-3.5 text-center"
            :class="colKey === 'growth' ? 'bg-brand-blue-soft/30 font-semibold' : ''"
          >
            <template v-if="typeof val === 'boolean'">
              <span
                v-if="val"
                class="inline-flex h-6 w-6 items-center justify-center rounded-full bg-brand-green-soft text-brand-green-text"
                :aria-label="t('pricing.included')"
              >
                <AppIcon name="check" :size="14" />
              </span>
              <span
                v-else
                class="text-slate-400"
                :aria-label="t('pricing.notIncluded')"
              >
                —
              </span>
            </template>
            <template v-else>
              <span class="text-xs font-semibold text-brand-navy sm:text-sm">
                {{ t(val) }}
              </span>
            </template>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
