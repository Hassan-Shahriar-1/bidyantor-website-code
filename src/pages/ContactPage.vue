<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import SectionHeader from '@/components/common/SectionHeader.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import AppButton from '@/components/common/AppButton.vue'
import DemoRequestForm from '@/components/sections/DemoRequestForm.vue'
import { buildWhatsappUrl, CONTACT_CONFIG } from '@/data/contact'

const { t } = useI18n()
const route = useRoute()

const initialPlan = computed(() =>
  typeof route.query.plan === 'string' ? route.query.plan : 'growth',
)

const whatsappHref = buildWhatsappUrl('Hello Bidyantor Team, I would like to book a free demo.')
</script>

<template>
  <section class="bg-gradient-to-b from-brand-blue-soft/60 via-white to-white py-14 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        heading-tag="h1"
        :eyebrow="t('contact.eyebrow')"
        :title="t('contact.title')"
        :subtitle="t('contact.subtitle')"
      />

      <div class="mt-12 grid items-start gap-8 lg:grid-cols-12">
        <!-- Demo Booking Form -->
        <div class="lg:col-span-7">
          <DemoRequestForm :initial-plan="initialPlan" />
        </div>

        <!-- Direct Channels Card Stack -->
        <aside class="space-y-5 lg:col-span-5">
          <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 class="text-lg font-bold text-brand-navy">
              {{ t('contact.directTitle') }}
            </h2>
            <p class="mt-1 text-sm text-slate-600">
              {{ t('contact.directSubtitle') }}
            </p>

            <div class="mt-6 space-y-4">
              <div class="rounded-xl border border-brand-green/25 bg-brand-green-soft/60 p-4">
                <div class="flex items-center gap-3">
                  <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-green text-white"
                  >
                    <AppIcon name="whatsapp" :size="20" />
                  </span>
                  <div>
                    <p class="text-xs font-semibold text-brand-green-text">
                      {{ t('contact.whatsappLabel') }}
                    </p>
                    <p class="text-sm font-bold text-brand-navy">
                      {{ t('contact.whatsappValue') }}
                    </p>
                  </div>
                </div>
                <div class="mt-3">
                  <AppButton :href="whatsappHref" target="_blank" variant="navy" size="sm" block>
                    {{ t('contact.whatsappAction') }}
                  </AppButton>
                </div>
              </div>

              <div class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                <div class="flex items-center gap-3">
                  <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-blue-soft text-brand-blue"
                  >
                    <AppIcon name="phone" :size="18" />
                  </span>
                  <div>
                    <p class="text-xs font-semibold text-slate-500">
                      {{ t('contact.phoneLabel') }}
                    </p>
                    <p class="text-sm font-bold text-brand-navy">
                      {{ t('contact.phoneValue') }}
                    </p>
                  </div>
                </div>
                <AppButton :href="CONTACT_CONFIG.phoneHref" variant="outline" size="sm">
                  {{ t('contact.phoneAction') }}
                </AppButton>
              </div>

              <div class="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4">
                <div class="flex items-center gap-3 min-w-0">
                  <span
                    class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-violet-soft text-brand-violet-text"
                  >
                    <AppIcon name="mail" :size="18" />
                  </span>
                  <div class="min-w-0">
                    <p class="text-xs font-semibold text-slate-500">
                      {{ t('contact.emailLabel') }}
                    </p>
                    <p class="truncate text-sm font-bold text-brand-navy">
                      {{ t('contact.emailValue') }}
                    </p>
                  </div>
                </div>
                <AppButton :href="CONTACT_CONFIG.emailHref" variant="outline" size="sm">
                  {{ t('contact.emailAction') }}
                </AppButton>
              </div>
            </div>
          </div>

          <div class="rounded-2xl border border-slate-200 bg-slate-50/80 p-6 space-y-4">
            <div class="flex items-start gap-3">
              <AppIcon name="clock" :size="18" class="mt-0.5 text-brand-blue" />
              <div>
                <p class="text-xs font-semibold text-slate-500">{{ t('contact.hoursLabel') }}</p>
                <p class="text-sm font-semibold text-brand-navy">{{ t('contact.hoursValue') }}</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <AppIcon name="mapPin" :size="18" class="mt-0.5 text-brand-blue" />
              <div>
                <p class="text-xs font-semibold text-slate-500">{{ t('contact.officeLabel') }}</p>
                <p class="text-sm font-semibold text-brand-navy">{{ t('contact.officeValue') }}</p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  </section>
</template>
