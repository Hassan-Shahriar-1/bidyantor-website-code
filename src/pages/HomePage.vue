<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import HeroSection from '@/components/sections/HeroSection.vue'
import StatsStrip from '@/components/sections/StatsStrip.vue'
import FeatureShowcase from '@/components/sections/FeatureShowcase.vue'
import PortalPreviewTabs from '@/components/sections/PortalPreviewTabs.vue'
import SectionHeader from '@/components/common/SectionHeader.vue'
import FeatureCard from '@/components/common/FeatureCard.vue'
import PricingCard from '@/components/common/PricingCard.vue'
import FaqAccordion from '@/components/common/FaqAccordion.vue'
import CtaBanner from '@/components/common/CtaBanner.vue'
import AppButton from '@/components/common/AppButton.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { FEATURES_CATALOG } from '@/data/features'
import { PRICING_PLANS, type BillingCycle } from '@/data/pricing'
import { FAQ_ITEMS } from '@/data/faqs'

const { t } = useI18n()
const billingCycle = ref<BillingCycle>('yearly')

const homeFeatures = computed(() => FEATURES_CATALOG.filter((item) => item.featuredOnHome))

const whyCards = [
  { icon: 'wallet' as const, titleKey: 'home.whyItems.mfsTitle', descKey: 'home.whyItems.mfsDesc', tone: 'bg-brand-green-soft text-brand-green-text' },
  { icon: 'graduation' as const, titleKey: 'home.whyItems.nctbTitle', descKey: 'home.whyItems.nctbDesc', tone: 'bg-brand-amber-soft text-brand-amber-text' },
  { icon: 'message' as const, titleKey: 'home.whyItems.smsTitle', descKey: 'home.whyItems.smsDesc', tone: 'bg-brand-blue-soft text-brand-blue' },
  { icon: 'shield' as const, titleKey: 'home.whyItems.onboardingTitle', descKey: 'home.whyItems.onboardingDesc', tone: 'bg-brand-violet-soft text-brand-violet-text' },
]
</script>

<template>
  <div>
    <HeroSection />
    <StatsStrip />

    <!-- Interactive Feature Preview (Subtle Feature Animations Live Here) -->
    <FeatureShowcase />

    <!-- Core Modules Overview Grid -->
    <section class="py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          :eyebrow="t('home.modulesEyebrow')"
          :title="t('home.modulesTitle')"
          :subtitle="t('home.modulesSubtitle')"
        />

        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard v-for="item in homeFeatures" :key="item.id" :feature="item" />
        </div>

        <div class="mt-10 text-center">
          <AppButton to="/features" variant="secondary" size="lg">
            {{ t('home.viewAllFeatures') }}
            <AppIcon name="arrowRight" :size="18" />
          </AppButton>
        </div>
      </div>
    </section>

    <!-- Multi-Role Portals Preview (Admin, Teacher, Student, Parent) -->
    <PortalPreviewTabs />

    <!-- Bangladesh-Ready Highlights -->
    <section class="py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          :eyebrow="t('home.whyEyebrow')"
          :title="t('home.whyTitle')"
          :subtitle="t('home.whySubtitle')"
        />

        <div class="mt-12 grid gap-6 sm:grid-cols-2">
          <article
            v-for="card in whyCards"
            :key="card.titleKey"
            class="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
          >
            <div
              class="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
              :class="card.tone"
            >
              <AppIcon :name="card.icon" :size="22" />
            </div>
            <div>
              <h3 class="text-lg font-bold text-brand-navy">{{ t(card.titleKey) }}</h3>
              <p class="mt-2 text-sm leading-relaxed text-slate-600">{{ t(card.descKey) }}</p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <!-- Pricing Preview -->
    <section class="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          :eyebrow="t('home.pricingPreviewEyebrow')"
          :title="t('home.pricingPreviewTitle')"
          :subtitle="t('home.pricingPreviewSubtitle')"
        />

        <div class="mt-12 grid gap-6 lg:grid-cols-3">
          <PricingCard
            v-for="plan in PRICING_PLANS"
            :key="plan.id"
            :plan="plan"
            :billing-cycle="billingCycle"
          />
        </div>

        <div class="mt-10 text-center">
          <AppButton to="/pricing" variant="outline" size="lg">
            {{ t('home.comparePlans') }}
            <AppIcon name="arrowRight" :size="18" />
          </AppButton>
        </div>
      </div>
    </section>

    <!-- FAQ Preview -->
    <section class="py-16 sm:py-24">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          :eyebrow="t('home.faqEyebrow')"
          :title="t('home.faqTitle')"
          :subtitle="t('home.faqSubtitle')"
        />

        <div class="mt-10">
          <FaqAccordion :items="FAQ_ITEMS" />
        </div>
      </div>
    </section>

    <CtaBanner />
  </div>
</template>
