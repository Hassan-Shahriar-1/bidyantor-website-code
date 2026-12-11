<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeader from '@/components/common/SectionHeader.vue'
import PricingCard from '@/components/common/PricingCard.vue'
import FaqAccordion from '@/components/common/FaqAccordion.vue'
import CtaBanner from '@/components/common/CtaBanner.vue'
import RevealOnScroll from '@/components/common/RevealOnScroll.vue'
import ComparisonTable from '@/components/sections/ComparisonTable.vue'
import { PRICING_PLANS, type BillingCycle } from '@/data/pricing'
import { FAQ_ITEMS } from '@/data/faqs'

const { t } = useI18n()
const billingCycle = ref<BillingCycle>('yearly')
</script>

<template>
  <div>
    <section class="border-b border-slate-100 bg-gradient-to-b from-brand-blue-soft/60 to-white py-14 sm:py-20">
      <div class="site-container">
        <SectionHeader
          heading-tag="h1"
          :eyebrow="t('pricing.eyebrow')"
          :title="t('pricing.title')"
          :subtitle="t('pricing.subtitle')"
        />

        <!-- Billing Cycle Switch -->
        <div class="mt-8 flex justify-center">
          <div
            role="group"
            :aria-label="t('pricing.eyebrow')"
            class="inline-flex items-center rounded-xl border border-slate-200 bg-white p-1 shadow-2xs"
          >
            <button
              type="button"
              :aria-pressed="billingCycle === 'monthly'"
              class="rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              :class="
                billingCycle === 'monthly'
                  ? 'bg-brand-navy text-white'
                  : 'text-slate-600 hover:text-brand-navy'
              "
              @click="billingCycle = 'monthly'"
            >
              {{ t('pricing.billingMonthly') }}
            </button>
            <button
              type="button"
              :aria-pressed="billingCycle === 'yearly'"
              class="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
              :class="
                billingCycle === 'yearly'
                  ? 'bg-brand-navy text-white'
                  : 'text-slate-600 hover:text-brand-navy'
              "
              @click="billingCycle = 'yearly'"
            >
              <span>{{ t('pricing.billingYearly') }}</span>
              <span
                class="rounded-full bg-brand-green-soft px-2 py-0.5 text-xs font-bold text-brand-green-text"
              >
                {{ t('pricing.yearlySaveBadge') }}
              </span>
            </button>
          </div>
        </div>

        <div class="mt-10 grid gap-6 lg:grid-cols-3">
          <RevealOnScroll
            v-for="(plan, idx) in PRICING_PLANS"
            :key="plan.id"
            :delay="idx * 80"
          >
            <PricingCard :plan="plan" :billing-cycle="billingCycle" />
          </RevealOnScroll>
        </div>
      </div>
    </section>

    <!-- Feature Comparison Matrix -->
    <section class="py-16 sm:py-24">
      <div class="site-container">
        <RevealOnScroll>
          <SectionHeader
            :title="t('pricing.comparisonTitle')"
            :subtitle="t('pricing.comparisonSubtitle')"
          />
        </RevealOnScroll>
        <RevealOnScroll :delay="80" class="mt-10">
          <ComparisonTable />
        </RevealOnScroll>
      </div>
    </section>

    <!-- Pricing FAQ -->
    <section class="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-24">
      <div class="mx-auto w-full max-w-5xl px-4 sm:px-5 lg:px-6">
        <RevealOnScroll>
          <SectionHeader
            :eyebrow="t('home.faqEyebrow')"
            :title="t('home.faqTitle')"
            :subtitle="t('home.faqSubtitle')"
          />
        </RevealOnScroll>
        <RevealOnScroll :delay="80" class="mt-10">
          <FaqAccordion :items="FAQ_ITEMS" />
        </RevealOnScroll>
      </div>
    </section>

    <RevealOnScroll>
      <CtaBanner />
    </RevealOnScroll>
  </div>
</template>
