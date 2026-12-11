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
import RevealOnScroll from '@/components/common/RevealOnScroll.vue'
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

    <!-- Interactive Feature Preview -->
    <RevealOnScroll>
      <FeatureShowcase />
    </RevealOnScroll>

    <!-- Core Modules Overview Grid -->
    <section class="py-16 sm:py-24">
      <div class="site-container">
        <RevealOnScroll>
          <SectionHeader
            :eyebrow="t('home.modulesEyebrow')"
            :title="t('home.modulesTitle')"
            :subtitle="t('home.modulesSubtitle')"
          />
        </RevealOnScroll>

        <div class="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <RevealOnScroll
            v-for="(item, idx) in homeFeatures"
            :key="item.id"
            :delay="(idx % 3) * 75"
          >
            <FeatureCard :feature="item" />
          </RevealOnScroll>
        </div>

        <RevealOnScroll :delay="120" class="mt-10 text-center">
          <AppButton to="/features" variant="secondary" size="lg" class="group">
            {{ t('home.viewAllFeatures') }}
            <AppIcon
              name="arrowRight"
              :size="18"
              class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </AppButton>
        </RevealOnScroll>
      </div>
    </section>

    <!-- Multi-Role Portals Preview (Admin, Teacher, Student, Parent) -->
    <RevealOnScroll>
      <PortalPreviewTabs />
    </RevealOnScroll>

    <!-- Bangladesh-Ready Highlights -->
    <section class="py-16 sm:py-24">
      <div class="site-container">
        <RevealOnScroll>
          <SectionHeader
            :eyebrow="t('home.whyEyebrow')"
            :title="t('home.whyTitle')"
            :subtitle="t('home.whySubtitle')"
          />
        </RevealOnScroll>

        <div class="mt-12 grid gap-6 sm:grid-cols-2">
          <RevealOnScroll
            v-for="(card, idx) in whyCards"
            :key="card.titleKey"
            :delay="(idx % 2) * 80"
          >
            <article
              class="flex h-full items-start gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue-border hover:shadow-md motion-reduce:transform-none motion-reduce:transition-none"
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
          </RevealOnScroll>
        </div>
      </div>
    </section>

    <!-- Pricing Preview -->
    <section class="border-t border-slate-100 bg-slate-50/70 py-16 sm:py-24">
      <div class="site-container">
        <RevealOnScroll>
          <SectionHeader
            :eyebrow="t('home.pricingPreviewEyebrow')"
            :title="t('home.pricingPreviewTitle')"
            :subtitle="t('home.pricingPreviewSubtitle')"
          />
        </RevealOnScroll>

        <div class="mt-12 grid gap-6 lg:grid-cols-3">
          <RevealOnScroll
            v-for="(plan, idx) in PRICING_PLANS"
            :key="plan.id"
            :delay="idx * 80"
          >
            <PricingCard :plan="plan" :billing-cycle="billingCycle" />
          </RevealOnScroll>
        </div>

        <RevealOnScroll :delay="120" class="mt-10 text-center">
          <AppButton to="/pricing" variant="outline" size="lg" class="group">
            {{ t('home.comparePlans') }}
            <AppIcon
              name="arrowRight"
              :size="18"
              class="transition-transform duration-150 group-hover:translate-x-0.5 motion-reduce:transform-none"
            />
          </AppButton>
        </RevealOnScroll>
      </div>
    </section>

    <!-- FAQ Preview -->
    <section class="py-16 sm:py-24">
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
