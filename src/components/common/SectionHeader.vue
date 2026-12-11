<script setup lang="ts">
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle?: string
    align?: 'center' | 'left'
    headingTag?: 'h1' | 'h2'
  }>(),
  {
    align: 'center',
    headingTag: 'h2',
  },
)
</script>

<template>
  <div :class="align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl text-left'">
    <span
      v-if="eyebrow"
      class="inline-flex items-center rounded-full border border-brand-blue-border bg-brand-blue-soft px-3.5 py-1 text-xs font-semibold tracking-wide text-brand-blue uppercase"
    >
      {{ eyebrow }}
    </span>

    <component
      :is="headingTag"
      class="mt-3 font-bold tracking-tight text-brand-navy"
      :class="
        headingTag === 'h1'
          ? 'text-3xl sm:text-4xl lg:text-5xl'
          : 'text-2xl sm:text-3xl lg:text-4xl'
      "
    >
      {{ title }}
    </component>

    <p
      v-if="subtitle"
      class="mt-4 text-base text-slate-600 sm:text-lg leading-relaxed"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
