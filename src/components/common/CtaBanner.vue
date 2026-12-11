<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppButton from './AppButton.vue'
import AppIcon from './AppIcon.vue'
import { buildWhatsappUrl } from '@/data/contact'

const { t } = useI18n()
const whatsappHref = buildWhatsappUrl('Hello Bidyantor Team, I would like to book a free demo.')
</script>

<template>
  <section class="py-14 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div
        class="relative overflow-hidden rounded-3xl bg-brand-navy px-6 py-12 text-center shadow-lg sm:px-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-brand-blue/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          class="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-brand-green/15 blur-3xl"
        />

        <div class="relative mx-auto max-w-2xl">
          <h2 class="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {{ t('cta.title') }}
          </h2>
          <p class="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            {{ t('cta.subtitle') }}
          </p>

          <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <AppButton to="/contact" variant="primary" size="lg">
              {{ t('cta.primary') }}
              <AppIcon name="arrowRight" :size="18" />
            </AppButton>
            <AppButton :href="whatsappHref" target="_blank" variant="white" size="lg">
              <AppIcon name="whatsapp" :size="18" class="text-brand-green-text" />
              {{ t('cta.secondary') }}
            </AppButton>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
