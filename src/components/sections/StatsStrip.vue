<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useReducedMotion } from '@/composables/useReducedMotion'

const { t, locale } = useI18n()
const { prefersReducedMotion } = useReducedMotion()

interface StatConfig {
  id: string
  valueKey: string
  labelKey: string
  target?: number
  decimals?: number
  suffix?: string
}

const stats: StatConfig[] = [
  { id: 'inst', valueKey: 'stats.institutionsValue', labelKey: 'stats.institutionsLabel', target: 150, suffix: '+' },
  { id: 'stud', valueKey: 'stats.studentsValue', labelKey: 'stats.studentsLabel', target: 85000, suffix: '+' },
  { id: 'up', valueKey: 'stats.uptimeValue', labelKey: 'stats.uptimeLabel', target: 99.9, decimals: 1, suffix: '%' },
  { id: 'sup', valueKey: 'stats.supportValue', labelKey: 'stats.supportLabel' },
]

const sectionRef = ref<HTMLElement | null>(null)
const progress = ref(1)
const hasAnimated = ref(false)
let observer: IntersectionObserver | null = null
let rafId: number | null = null

function formatAnimatedStat(item: StatConfig): string {
  if (item.target === undefined || progress.value >= 1) {
    return t(item.valueKey)
  }
  const current = item.target * progress.value
  const decimals = item.decimals ?? 0
  const formatted = new Intl.NumberFormat(locale.value === 'bn' ? 'bn-BD' : 'en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(decimals > 0 ? Number(current.toFixed(decimals)) : Math.round(current))
  return `${formatted}${item.suffix ?? ''}`
}

function runCountUp() {
  if (hasAnimated.value) return
  hasAnimated.value = true

  if (prefersReducedMotion.value || typeof requestAnimationFrame === 'undefined') {
    progress.value = 1
    return
  }

  const duration = 850
  const start = performance.now()
  progress.value = 0

  const step = (now: number) => {
    const elapsed = now - start
    const raw = Math.min(elapsed / duration, 1)
    // Cubic ease-out for crisp SaaS settle
    progress.value = 1 - Math.pow(1 - raw, 3)
    if (raw < 1) {
      rafId = requestAnimationFrame(step)
    } else {
      progress.value = 1
      rafId = null
    }
  }

  rafId = requestAnimationFrame(step)
}

onMounted(() => {
  if (
    prefersReducedMotion.value ||
    typeof window === 'undefined' ||
    typeof IntersectionObserver === 'undefined'
  ) {
    progress.value = 1
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        runCountUp()
        observer?.disconnect()
        observer = null
      }
    },
    { threshold: 0.2 },
  )

  if (sectionRef.value) {
    observer.observe(sectionRef.value)
  }
})

onUnmounted(() => {
  observer?.disconnect()
  if (rafId !== null) cancelAnimationFrame(rafId)
})
</script>

<template>
  <section ref="sectionRef" class="border-b border-slate-100 bg-slate-50/70 py-10">
    <div class="site-container">
      <dl class="grid grid-cols-2 gap-4 text-center sm:gap-6 lg:grid-cols-4">
        <div
          v-for="item in stats"
          :key="item.id"
          class="rounded-xl border border-slate-200/70 bg-white px-4 py-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-blue-border hover:shadow-sm motion-reduce:transform-none motion-reduce:transition-none"
        >
          <dt class="text-xs font-semibold text-slate-600 sm:text-sm">
            {{ t(item.labelKey) }}
          </dt>
          <dd class="mt-1.5 text-2xl font-extrabold tracking-tight text-brand-navy tabular-nums sm:text-3xl">
            {{ formatAnimatedStat(item) }}
          </dd>
        </div>
      </dl>
    </div>
  </section>
</template>
