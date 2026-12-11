<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppButton from '@/components/common/AppButton.vue'

const { t } = useI18n()
</script>

<template>
  <section class="py-24 sm:py-32">
    <div class="mx-auto max-w-xl px-4 text-center sm:px-6">
      <p class="text-6xl font-extrabold text-brand-blue">
        {{ t('notFound.code') }}
      </p>
      <h1 class="mt-4 text-3xl font-bold text-brand-navy sm:text-4xl">
        {{ t('notFound.title') }}
      </h1>
      <p class="mt-4 text-base leading-relaxed text-slate-600">
        {{ t('notFound.description') }}
      </p>
      <div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <AppButton to="/" variant="primary" size="lg">
          {{ t('notFound.backHome') }}
        </AppButton>
        <AppButton to="/features" variant="outline" size="lg">
          {{ t('notFound.viewFeatures') }}
        </AppButton>
      </div>
    </div>
  </section>
</template>
