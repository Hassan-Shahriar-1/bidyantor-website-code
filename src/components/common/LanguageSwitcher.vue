<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useLocale } from '@/composables/useLocale'

const { t } = useI18n()
const { currentLocale, setLocale } = useLocale()
</script>

<template>
  <div
    role="group"
    :aria-label="t('nav.languageSwitcher')"
    class="inline-flex items-center rounded-lg border border-slate-200 bg-slate-100/80 p-0.5 text-xs font-semibold"
  >
    <button
      type="button"
      :aria-pressed="currentLocale === 'en'"
      class="rounded-md px-2.5 py-1.5 transition-colors duration-150 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
      :class="
        currentLocale === 'en'
          ? 'bg-white text-brand-navy shadow-xs'
          : 'text-slate-600 hover:text-brand-navy'
      "
      @click="setLocale('en')"
    >
      {{ t('nav.english') }}
    </button>
    <button
      type="button"
      :aria-pressed="currentLocale === 'bn'"
      class="rounded-md px-2.5 py-1.5 transition-colors duration-150 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
      :class="
        currentLocale === 'bn'
          ? 'bg-white text-brand-navy shadow-xs'
          : 'text-slate-600 hover:text-brand-navy'
      "
      @click="setLocale('bn')"
    >
      {{ t('nav.bangla') }}
    </button>
  </div>
</template>
