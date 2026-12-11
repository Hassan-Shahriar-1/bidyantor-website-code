<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppButton from './AppButton.vue'
import AppIcon from './AppIcon.vue'
import type { BillingCycle, PricingPlan } from '@/data/pricing'

const props = defineProps<{
  plan: PricingPlan
  billingCycle: BillingCycle
}>()

const { t, tm, rt, locale } = useI18n()

const activePrice = computed(() => {
  if (props.plan.monthlyBdt === null) return null
  return props.billingCycle === 'yearly'
    ? props.plan.yearlyMonthlyEquivalentBdt
    : props.plan.monthlyBdt
})

const formattedPrice = computed(() => {
  if (activePrice.value === null) return t('pricing.customPrice')
  const formatted = new Intl.NumberFormat(locale.value === 'bn' ? 'bn-BD' : 'en-BD').format(
    activePrice.value,
  )
  return `৳ ${formatted}`
})

const planFeatures = computed<string[]>(() => {
  const raw = tm(props.plan.featuresKey)
  if (!Array.isArray(raw)) return []
  return raw.map((entry) => (typeof entry === 'string' ? entry : rt(entry)))
})
</script>

<template>
  <article
    class="relative flex h-full flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 motion-reduce:transform-none motion-reduce:transition-none sm:p-8"
    :class="
      plan.popular
        ? 'border-brand-blue bg-white shadow-lg shadow-brand-blue/10 ring-1 ring-brand-blue hover:shadow-xl hover:shadow-brand-blue/15'
        : 'border-slate-200 bg-white shadow-xs hover:border-brand-blue-border hover:shadow-md'
    "
  >
    <div v-if="plan.popular" class="mb-4">
      <span
        class="inline-flex items-center rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold text-white"
      >
        {{ t('pricing.popularBadge') }}
      </span>
    </div>

    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-xl font-bold text-brand-navy">{{ t(plan.nameKey) }}</h3>
        <p class="mt-1 text-xs font-semibold text-brand-green-text">
          {{ t(plan.studentCapKey) }}
        </p>
      </div>
    </div>

    <p class="mt-3 text-sm leading-relaxed text-slate-600">
      {{ t(plan.descriptionKey) }}
    </p>

    <div class="mt-6 border-y border-slate-100 py-5">
      <Transition name="price-swap" mode="out-in">
        <div :key="`${billingCycle}-${formattedPrice}`" class="flex items-baseline gap-1.5">
          <span class="text-3xl font-extrabold tracking-tight text-brand-navy tabular-nums sm:text-4xl">
            {{ formattedPrice }}
          </span>
          <span v-if="activePrice !== null" class="text-sm font-medium text-slate-500">
            {{ t('pricing.perMonth') }}
          </span>
        </div>
      </Transition>
      <p class="mt-1.5 text-xs text-slate-500">
        {{
          activePrice === null
            ? t('pricing.customSubtitle')
            : billingCycle === 'yearly'
              ? t('pricing.billedYearlyNote')
              : t('pricing.billedMonthlyNote')
        }}
      </p>
    </div>

    <ul class="mt-6 flex-1 space-y-3 text-sm text-slate-700">
      <li v-for="(item, idx) in planFeatures" :key="idx" class="flex items-start gap-2.5">
        <span
          class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green-soft text-brand-green-text"
        >
          <AppIcon name="check" :size="13" />
        </span>
        <span class="leading-relaxed">{{ item }}</span>
      </li>
    </ul>

    <div class="mt-8">
      <AppButton
        :to="{ name: 'contact', query: { plan: plan.id } }"
        :variant="plan.popular ? 'primary' : 'outline'"
        block
        size="lg"
      >
        {{
          activePrice === null
            ? t('pricing.contactSales')
            : t('pricing.selectPlan', { plan: t(plan.nameKey) })
        }}
      </AppButton>
    </div>
  </article>
</template>
