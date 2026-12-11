<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeader from '@/components/common/SectionHeader.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { SHOWCASE_ITEMS, type AccentTone, type ShowcaseItem } from '@/data/features'
import { useReducedMotion } from '@/composables/useReducedMotion'

const { t, tm, rt } = useI18n()
const { prefersReducedMotion } = useReducedMotion()

const activeIndex = ref(0)
const isAutoPlaying = ref(true)
const isHovered = ref(false)
let timerId: ReturnType<typeof setInterval> | null = null

const activeItem = computed<ShowcaseItem>(() => SHOWCASE_ITEMS[activeIndex.value]!)

const activeBullets = computed<string[]>(() => {
  const raw = tm(activeItem.value.bulletsKey)
  if (!Array.isArray(raw)) return []
  return raw.map((entry) => (typeof entry === 'string' ? entry : rt(entry)))
})

const accentBadgeMap: Record<AccentTone, string> = {
  blue: 'bg-brand-blue-soft text-brand-blue border-brand-blue-border',
  green: 'bg-brand-green-soft text-brand-green-text border-brand-green/25',
  cyan: 'bg-brand-cyan-soft text-brand-cyan-text border-brand-cyan/25',
  amber: 'bg-brand-amber-soft text-brand-amber-text border-brand-amber/30',
  violet: 'bg-brand-violet-soft text-brand-violet-text border-brand-violet/25',
}

const barColorMap: Record<AccentTone, string> = {
  blue: 'bg-brand-blue',
  green: 'bg-brand-green',
  cyan: 'bg-brand-cyan',
  amber: 'bg-brand-amber',
  violet: 'bg-brand-violet',
}

const statusToneMap: Record<'green' | 'blue' | 'amber', string> = {
  green: 'bg-brand-green-soft text-brand-green-text',
  blue: 'bg-brand-blue-soft text-brand-blue',
  amber: 'bg-brand-amber-soft text-brand-amber-text',
}

function selectTab(index: number, stopAuto = true) {
  activeIndex.value = index
  if (stopAuto) {
    isAutoPlaying.value = false
  }
}

function handleTabKeydown(event: KeyboardEvent, currentIndex: number) {
  const count = SHOWCASE_ITEMS.length
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    selectTab((currentIndex + 1) % count)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    selectTab((currentIndex - 1 + count) % count)
  } else if (event.key === 'Home') {
    event.preventDefault()
    selectTab(0)
  } else if (event.key === 'End') {
    event.preventDefault()
    selectTab(count - 1)
  }
}

function clearTimer() {
  if (timerId !== null) {
    clearInterval(timerId)
    timerId = null
  }
}

function startTimer() {
  clearTimer()
  if (prefersReducedMotion.value || !isAutoPlaying.value || isHovered.value) return
  timerId = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % SHOWCASE_ITEMS.length
  }, 5500)
}

function toggleAutoPlay() {
  isAutoPlaying.value = !isAutoPlaying.value
}

watch([isAutoPlaying, isHovered, prefersReducedMotion], () => {
  if (prefersReducedMotion.value) {
    isAutoPlaying.value = false
    clearTimer()
  } else {
    startTimer()
  }
})

onMounted(() => {
  if (prefersReducedMotion.value) {
    isAutoPlaying.value = false
  } else {
    startTimer()
  }
})

onUnmounted(() => {
  clearTimer()
})
</script>

<template>
  <section class="py-16 sm:py-24">
    <div class="site-container">
      <SectionHeader
        :eyebrow="t('showcase.eyebrow')"
        :title="t('showcase.title')"
        :subtitle="t('showcase.subtitle')"
      />

      <!-- Tab Controls + Reduced-Motion-Safe Autoplay Toggle -->
      <div class="mt-10 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div
          role="tablist"
          :aria-label="t('showcase.tablistLabel')"
          class="flex flex-wrap justify-center gap-2 sm:justify-start"
        >
          <button
            v-for="(item, index) in SHOWCASE_ITEMS"
            :id="`showcase-tab-${item.id}`"
            :key="item.id"
            role="tab"
            type="button"
            :aria-selected="activeIndex === index"
            :aria-controls="`showcase-panel-${item.id}`"
            :tabindex="activeIndex === index ? 0 : -1"
            class="relative inline-flex items-center gap-2 overflow-hidden rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
            :class="
              activeIndex === index
                ? 'border-brand-blue bg-brand-blue text-white shadow-md shadow-brand-blue/20'
                : 'border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-brand-blue-border hover:text-brand-navy motion-reduce:transform-none'
            "
            @click="selectTab(index)"
            @keydown="handleTabKeydown($event, index)"
          >
            <AppIcon :name="item.icon" :size="16" />
            <span>{{ t(item.tabKey) }}</span>
            <span
              v-if="activeIndex === index && isAutoPlaying && !isHovered && !prefersReducedMotion"
              :key="`progress-${activeItem.id}`"
              aria-hidden="true"
              class="animate-tab-progress absolute right-0 bottom-0 left-0 h-0.5 bg-white/75"
            />
          </button>
        </div>

        <button
          v-if="!prefersReducedMotion"
          type="button"
          :aria-label="isAutoPlaying ? t('showcase.pauseLabel') : t('showcase.playLabel')"
          class="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-slate-300 hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue cursor-pointer"
          @click="toggleAutoPlay"
        >
          <AppIcon :name="isAutoPlaying ? 'pause' : 'play'" :size="14" />
          <span>{{ isAutoPlaying ? t('showcase.autoPlayOn') : t('showcase.autoPlayOff') }}</span>
        </button>
      </div>

      <!-- Animated Feature Preview Panel -->
      <div
        class="mt-8 rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50/90 via-white to-brand-blue-soft/35 p-6 shadow-xs sm:p-8 lg:p-10"
        @mouseenter="isHovered = true"
        @mouseleave="isHovered = false"
      >
        <Transition name="feature-panel" mode="out-in">
          <div
            :id="`showcase-panel-${activeItem.id}`"
            :key="activeItem.id"
            role="tabpanel"
            :aria-labelledby="`showcase-tab-${activeItem.id}`"
            class="grid items-center gap-8 lg:grid-cols-12"
          >
            <!-- Left Feature Details -->
            <div class="lg:col-span-6">
              <span
                class="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold"
                :class="accentBadgeMap[activeItem.accent]"
              >
                <AppIcon :name="activeItem.icon" :size="14" />
                {{ t(activeItem.badgeKey) }}
              </span>

              <h3 class="mt-4 text-2xl font-bold text-brand-navy sm:text-3xl">
                {{ t(activeItem.titleKey) }}
              </h3>

              <p class="mt-3 text-base leading-relaxed text-slate-600">
                {{ t(activeItem.descriptionKey) }}
              </p>

              <ul class="mt-6 space-y-3">
                <li
                  v-for="(bullet, idx) in activeBullets"
                  :key="idx"
                  class="animate-row-slide flex items-start gap-2.5 text-sm font-medium text-slate-700 sm:text-base"
                  :style="{ animationDelay: `${idx * 70}ms` }"
                >
                  <span
                    class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-green-soft text-brand-green-text"
                  >
                    <AppIcon name="check" :size="13" />
                  </span>
                  <span>{{ bullet }}</span>
                </li>
              </ul>
            </div>

            <!-- Right Interactive UI Card with Subtle Feature Bar & Staggered Row Animation -->
            <div class="lg:col-span-6">
              <div class="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-lg shadow-brand-navy/5 sm:p-6">
                <div class="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div class="flex items-center gap-2.5">
                    <span
                      class="flex h-9 w-9 items-center justify-center rounded-lg border"
                      :class="accentBadgeMap[activeItem.accent]"
                    >
                      <AppIcon :name="activeItem.icon" :size="18" />
                    </span>
                    <span class="text-sm font-bold text-brand-navy">
                      {{ t(activeItem.previewHeaderKey) }}
                    </span>
                  </div>
                  <span class="rounded-full bg-brand-blue-soft px-2.5 py-0.5 text-xs font-bold text-brand-blue">
                    {{ t(activeItem.metricValueKey) }}
                  </span>
                </div>

                <!-- Animated Progress Indicator -->
                <div class="mt-4">
                  <div class="flex items-center justify-between text-xs font-medium text-slate-600">
                    <span>{{ t(activeItem.metricLabelKey) }}</span>
                    <span class="font-bold text-brand-navy">{{ t(activeItem.metricValueKey) }}</span>
                  </div>
                  <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      class="animate-feature-bar h-full rounded-full"
                      :class="barColorMap[activeItem.accent]"
                      :style="{ width: `${activeItem.progressPercent}%` }"
                    />
                  </div>
                </div>

                <!-- Live Preview Rows -->
                <ul class="mt-5 space-y-2.5">
                  <li
                    v-for="(row, rIdx) in activeItem.rows"
                    :key="rIdx"
                    class="animate-row-slide flex items-center justify-between gap-3 rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-3 transition-colors duration-150 hover:border-brand-blue-border/70 hover:bg-white"
                    :style="{ animationDelay: `${90 + rIdx * 80}ms` }"
                  >
                    <div class="min-w-0">
                      <p class="truncate text-sm font-semibold text-brand-navy">
                        {{ t(row.nameKey) }}
                      </p>
                      <p class="mt-0.5 text-xs text-slate-500">
                        {{ t(row.metaKey) }}
                      </p>
                    </div>
                    <span
                      class="shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold"
                      :class="statusToneMap[row.tone]"
                    >
                      {{ t(row.statusKey) }}
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>
