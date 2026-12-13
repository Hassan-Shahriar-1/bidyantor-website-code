<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { RouterLink } from 'vue-router'
import logoSrc from '@/assets/bidyantor-logo.png'
import { useLocale } from '@/composables/useLocale'

withDefaults(
  defineProps<{
    surface?: 'light' | 'dark'
    size?: 'sm' | 'md'
  }>(),
  {
    surface: 'light',
    size: 'md',
  },
)

const { t } = useI18n()
const { localizeRoute } = useLocale()
</script>

<template>
  <RouterLink
    :to="localizeRoute('/')"
    class="inline-flex items-center rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2"
    :class="surface === 'dark' ? 'bg-white px-3 py-1.5 shadow-sm' : ''"
  >
    <img
      :src="logoSrc"
      :alt="t('brand.logoAlt')"
      :class="size === 'sm' ? 'h-9 w-auto' : 'h-10 sm:h-11 w-auto'"
      class="object-contain"
    />
  </RouterLink>
</template>
