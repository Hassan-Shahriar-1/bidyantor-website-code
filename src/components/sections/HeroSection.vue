<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppButton from '@/components/common/AppButton.vue'
import AppIcon from '@/components/common/AppIcon.vue'

const { t } = useI18n()
</script>

<template>
  <section
    class="relative overflow-hidden border-b border-slate-100 bg-gradient-to-b from-brand-blue-soft/65 via-white to-white pt-12 pb-16 sm:pt-16 sm:pb-24"
  >
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <!-- Left Copy -->
        <div class="lg:col-span-6">
          <div
            class="inline-flex items-center gap-2 rounded-full border border-brand-blue-border bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-blue shadow-2xs"
          >
            <span class="h-2 w-2 rounded-full bg-brand-green" aria-hidden="true" />
            <span>{{ t('hero.badge') }}</span>
          </div>

          <h1
            class="mt-5 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-5xl lg:leading-[1.15]"
          >
            {{ t('hero.title') }}
          </h1>

          <p class="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            {{ t('hero.subtitle') }}
          </p>

          <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <AppButton to="/contact" variant="primary" size="lg">
              {{ t('hero.primaryCta') }}
              <AppIcon name="arrowRight" :size="18" />
            </AppButton>
            <AppButton to="/features" variant="outline" size="lg">
              {{ t('hero.secondaryCta') }}
            </AppButton>
          </div>

          <p class="mt-4 text-xs font-medium text-slate-500 sm:text-sm">
            {{ t('hero.trustNote') }}
          </p>

          <div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-semibold text-brand-navy sm:text-sm">
            <span class="inline-flex items-center gap-1.5">
              <AppIcon name="check" :size="15" class="text-brand-green-text" />
              {{ t('hero.highlights.cloud') }}
            </span>
            <span class="inline-flex items-center gap-1.5">
              <AppIcon name="check" :size="15" class="text-brand-green-text" />
              {{ t('hero.highlights.bilingual') }}
            </span>
            <span class="inline-flex items-center gap-1.5">
              <AppIcon name="check" :size="15" class="text-brand-green-text" />
              {{ t('hero.highlights.mfs') }}
            </span>
          </div>
        </div>

        <!-- Right Clean SaaS Console Mockup (echoing Bidyantor logo window) -->
        <div class="lg:col-span-6">
          <div
            class="overflow-hidden rounded-2xl border-2 border-brand-navy/15 bg-white shadow-xl shadow-brand-navy/10"
          >
            <!-- Browser Bar -->
            <div class="flex items-center justify-between bg-brand-blue px-4 py-3 text-white">
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="h-2.5 w-2.5 rounded-full bg-white/90" />
                <span class="h-2.5 w-2.5 rounded-full bg-white/70" />
                <span class="h-2.5 w-2.5 rounded-full bg-white/50" />
              </div>
              <span class="text-xs font-semibold tracking-wide text-white/95">
                {{ t('hero.preview.windowTitle') }}
              </span>
              <span
                class="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-brand-green" aria-hidden="true" />
                {{ t('hero.preview.liveStatus') }}
              </span>
            </div>

            <div class="p-5 sm:p-6">
              <!-- Metric Tiles echoing Bidyantor logo colors -->
              <div class="grid gap-3.5 sm:grid-cols-3">
                <div class="rounded-xl border border-brand-green/25 bg-brand-green-soft/60 p-3.5">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-semibold text-brand-green-text">
                      {{ t('hero.preview.todayAttendance') }}
                    </span>
                    <AppIcon name="fingerprint" :size="16" class="text-brand-green-text" />
                  </div>
                  <p class="mt-2 text-2xl font-extrabold text-brand-navy">
                    {{ t('hero.preview.attendanceValue') }}
                  </p>
                  <p class="mt-1 text-[11px] leading-snug text-slate-600">
                    {{ t('hero.preview.attendanceSub') }}
                  </p>
                </div>

                <div class="rounded-xl border border-brand-amber/30 bg-brand-amber-soft/70 p-3.5">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-semibold text-brand-amber-text">
                      {{ t('hero.preview.feesCollected') }}
                    </span>
                    <AppIcon name="wallet" :size="16" class="text-brand-amber-text" />
                  </div>
                  <p class="mt-2 text-2xl font-extrabold text-brand-navy">
                    {{ t('hero.preview.feesValue') }}
                  </p>
                  <p class="mt-1 text-[11px] leading-snug text-slate-600">
                    {{ t('hero.preview.feesSub') }}
                  </p>
                </div>

                <div class="rounded-xl border border-brand-violet/25 bg-brand-violet-soft/65 p-3.5">
                  <div class="flex items-center justify-between">
                    <span class="text-xs font-semibold text-brand-violet-text">
                      {{ t('hero.preview.smsSent') }}
                    </span>
                    <AppIcon name="message" :size="16" class="text-brand-violet-text" />
                  </div>
                  <p class="mt-2 text-2xl font-extrabold text-brand-navy">
                    {{ t('hero.preview.smsValue') }}
                  </p>
                  <p class="mt-1 text-[11px] leading-snug text-slate-600">
                    {{ t('hero.preview.smsSub') }}
                  </p>
                </div>
              </div>

              <!-- Activity Feed -->
              <div class="mt-5 rounded-xl border border-slate-200 bg-slate-50/75 p-4">
                <p class="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  {{ t('hero.preview.recentActivity') }}
                </p>
                <ul class="mt-3 space-y-2.5 text-xs sm:text-sm text-slate-700">
                  <li class="flex items-start gap-2.5 rounded-lg bg-white px-3 py-2 shadow-2xs">
                    <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-green" aria-hidden="true" />
                    <span>{{ t('hero.preview.activity1') }}</span>
                  </li>
                  <li class="flex items-start gap-2.5 rounded-lg bg-white px-3 py-2 shadow-2xs">
                    <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-cyan" aria-hidden="true" />
                    <span>{{ t('hero.preview.activity2') }}</span>
                  </li>
                  <li class="flex items-start gap-2.5 rounded-lg bg-white px-3 py-2 shadow-2xs">
                    <span class="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-amber" aria-hidden="true" />
                    <span>{{ t('hero.preview.activity3') }}</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
