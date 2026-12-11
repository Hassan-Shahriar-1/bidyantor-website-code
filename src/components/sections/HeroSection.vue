<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppButton from '@/components/common/AppButton.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { useReducedMotion } from '@/composables/useReducedMotion'
import type { IconName } from '@/data/features'

type HeroTabId = 'overview' | 'attendance' | 'fees' | 'exams'

const { t, tm, rt } = useI18n()
const { prefersReducedMotion } = useReducedMotion()

const activeTab = ref<HeroTabId>('overview')
const isPaused = ref(false)
const tickerIndex = ref(0)

let tabTimer: ReturnType<typeof setInterval> | null = null
let tickerTimer: ReturnType<typeof setInterval> | null = null

const consoleTabs: Array<{ id: HeroTabId; icon: IconName; labelKey: string }> = [
  { id: 'overview', icon: 'chart', labelKey: 'hero.preview.tabs.overview' },
  { id: 'attendance', icon: 'fingerprint', labelKey: 'hero.preview.tabs.attendance' },
  { id: 'fees', icon: 'wallet', labelKey: 'hero.preview.tabs.fees' },
  { id: 'exams', icon: 'graduation', labelKey: 'hero.preview.tabs.exams' },
]

const chartBars = [
  { height: 58, color: 'bg-brand-blue/35' },
  { height: 74, color: 'bg-brand-blue/55' },
  { height: 68, color: 'bg-brand-cyan/70' },
  { height: 86, color: 'bg-brand-blue/80' },
  { height: 80, color: 'bg-brand-cyan' },
  { height: 94, color: 'bg-brand-blue' },
  { height: 97, color: 'bg-brand-green' },
]

const tickerItems = [
  { key: 'hero.preview.activity1', dot: 'bg-brand-green' },
  { key: 'hero.preview.activity2', dot: 'bg-brand-cyan' },
  { key: 'hero.preview.activity3', dot: 'bg-brand-amber' },
]

const builtForTypes = computed<string[]>(() => {
  const raw = tm('hero.builtForTypes')
  if (!Array.isArray(raw)) return []
  return raw.map((entry) => (typeof entry === 'string' ? entry : rt(entry)))
})

const activeTicker = computed(() => tickerItems[tickerIndex.value]!)

function selectConsoleTab(id: HeroTabId) {
  activeTab.value = id
  isPaused.value = true
}

onMounted(() => {
  if (prefersReducedMotion.value) return

  tabTimer = setInterval(() => {
    if (isPaused.value) return
    const idx = consoleTabs.findIndex((item) => item.id === activeTab.value)
    activeTab.value = consoleTabs[(idx + 1) % consoleTabs.length]!.id
  }, 4800)

  tickerTimer = setInterval(() => {
    tickerIndex.value = (tickerIndex.value + 1) % tickerItems.length
  }, 3400)
})

onUnmounted(() => {
  if (tabTimer) clearInterval(tabTimer)
  if (tickerTimer) clearInterval(tickerTimer)
})
</script>

<template>
  <section
    class="relative overflow-hidden bg-gradient-to-br from-brand-blue-soft/90 via-white to-brand-green-soft/35 pt-12 pb-20 sm:pt-16 sm:pb-28 lg:pt-20"
  >
    <!-- Layered Ambient SaaS Mesh & Floating Orbs -->
    <div
      aria-hidden="true"
      class="bg-hero-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_top,white_55%,transparent_100%)]"
    />
    <div
      aria-hidden="true"
      class="animate-blob-drift pointer-events-none absolute -top-28 -right-24 h-96 w-96 rounded-full bg-brand-blue/15 blur-3xl"
    />
    <div
      aria-hidden="true"
      class="animate-blob-drift pointer-events-none absolute top-1/3 -left-28 h-80 w-80 rounded-full bg-brand-cyan/15 blur-3xl"
      style="animation-delay: -4s"
    />
    <div
      aria-hidden="true"
      class="animate-blob-drift pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-brand-green/12 blur-3xl"
      style="animation-delay: -8s"
    />

    <div class="site-container relative">
      <div class="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <!-- Left Hero Copy -->
        <div class="lg:col-span-6">
          <div
            class="animate-hero-up inline-flex items-center gap-2 rounded-full border border-brand-blue-border bg-white/95 px-4 py-1.5 text-xs font-semibold text-brand-blue shadow-sm shadow-brand-blue/10 backdrop-blur-xs"
          >
            <span class="animate-soft-pulse h-2 w-2 rounded-full bg-brand-green" aria-hidden="true" />
            <span>{{ t('hero.badge') }}</span>
          </div>

          <h1
            class="animate-hero-up mt-6 text-3xl font-extrabold tracking-tight text-brand-navy sm:text-4xl lg:text-[3.15rem] lg:leading-[1.14]"
            style="animation-delay: 80ms"
          >
            <span>{{ t('hero.titlePrefix') }} </span>
            <span class="relative inline-block">
              <span
                class="bg-gradient-to-r from-brand-blue via-brand-cyan-text to-brand-green-text bg-clip-text text-transparent"
              >
                {{ t('hero.titleHighlight') }}
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 12"
                fill="none"
                class="mt-0.5 h-3 w-full"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 9.5C58 2.5 148 1.5 218 8.5"
                  stroke="url(#heroUnderlineGrad)"
                  stroke-width="3.5"
                  stroke-linecap="round"
                  class="animate-draw-underline"
                />
                <defs>
                  <linearGradient id="heroUnderlineGrad" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#0070D0" />
                    <stop offset="0.55" stop-color="#00A4F8" />
                    <stop offset="1" stop-color="#3AB500" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </h1>

          <p
            class="animate-hero-up mt-5 text-base leading-relaxed text-slate-600 sm:text-lg"
            style="animation-delay: 160ms"
          >
            {{ t('hero.subtitle') }}
          </p>

          <!-- Primary & Secondary CTAs -->
          <div
            class="animate-hero-up mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            style="animation-delay: 230ms"
          >
            <AppButton
              to="/contact"
              variant="primary"
              size="lg"
              class="group relative overflow-hidden"
            >
              <span>{{ t('hero.primaryCta') }}</span>
              <AppIcon
                name="arrowRight"
                :size="18"
                class="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </AppButton>
            <AppButton to="/features" variant="outline" size="lg" class="bg-white/90">
              <AppIcon name="play" :size="15" class="text-brand-blue" />
              <span>{{ t('hero.secondaryCta') }}</span>
            </AppButton>
          </div>

          <!-- Core Capability Checks -->
          <div
            class="animate-hero-up mt-7 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs font-semibold text-brand-navy sm:text-sm"
            style="animation-delay: 300ms"
          >
            <span class="inline-flex items-center gap-1.5">
              <span class="flex h-5 w-5 items-center justify-center rounded-full bg-brand-green-soft text-brand-green-text">
                <AppIcon name="check" :size="12" />
              </span>
              {{ t('hero.highlights.cloud') }}
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span class="flex h-5 w-5 items-center justify-center rounded-full bg-brand-blue-soft text-brand-blue">
                <AppIcon name="check" :size="12" />
              </span>
              {{ t('hero.highlights.bilingual') }}
            </span>
            <span class="inline-flex items-center gap-1.5">
              <span class="flex h-5 w-5 items-center justify-center rounded-full bg-brand-amber-soft text-brand-amber-text">
                <AppIcon name="check" :size="12" />
              </span>
              {{ t('hero.highlights.mfs') }}
            </span>
          </div>

          <!-- Institution Types Strip -->
          <div
            class="animate-hero-up mt-7 border-t border-slate-200/80 pt-5"
            style="animation-delay: 360ms"
          >
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-xs font-semibold text-slate-500">
                {{ t('hero.builtForLabel') }}:
              </span>
              <span
                v-for="label in builtForTypes"
                :key="label"
                class="rounded-full border border-slate-200 bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-brand-navy shadow-2xs"
              >
                {{ label }}
              </span>
            </div>
          </div>
        </div>

        <!-- Right Interactive Animated Bidyantor SaaS Console -->
        <div
          class="animate-hero-up relative lg:col-span-6"
          style="animation-delay: 180ms"
          @mouseenter="isPaused = true"
          @mouseleave="isPaused = false"
        >
          <!-- Soft Halo Behind Mockup -->
          <div
            aria-hidden="true"
            class="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-brand-blue/15 via-brand-cyan/10 to-brand-green/15 blur-xl"
          />

          <!-- Floating Card 1: Animated Circular Attendance Ring (Top Right) -->
          <div
            aria-hidden="true"
            class="animate-float-slow pointer-events-none absolute -top-6 -right-3 z-20 hidden items-center gap-3 rounded-2xl border border-slate-200/90 bg-white/95 px-3.5 py-2.5 shadow-xl shadow-brand-navy/10 backdrop-blur-sm sm:flex"
          >
            <div class="relative flex h-12 w-12 items-center justify-center">
              <svg class="h-12 w-12 -rotate-90" viewBox="0 0 48 48">
                <circle cx="24" cy="24" r="20" fill="none" stroke="#E2E8F0" stroke-width="4" />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="#3AB500"
                  stroke-width="4"
                  stroke-linecap="round"
                  class="animate-ring-progress"
                />
              </svg>
              <span class="absolute text-[10px] font-extrabold text-brand-navy">96%</span>
            </div>
            <div class="leading-tight">
              <p class="text-[11px] font-semibold text-slate-500">{{ t('hero.preview.todayAttendance') }}</p>
              <p class="mt-0.5 text-sm font-extrabold text-brand-green-text">
                {{ t('hero.preview.attendanceValue') }}
              </p>
            </div>
          </div>

          <!-- Floating Card 2: bKash/Nagad Instant Payment Chip (Bottom Left) -->
          <div
            aria-hidden="true"
            class="animate-float-slow-reverse pointer-events-none absolute -bottom-5 -left-4 z-20 hidden items-center gap-2.5 rounded-2xl border border-brand-blue-border bg-white/95 px-3.5 py-2.5 shadow-xl shadow-brand-navy/10 backdrop-blur-sm sm:flex"
          >
            <span class="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-blue text-white shadow-sm">
              <AppIcon name="wallet" :size="17" />
            </span>
            <div class="leading-tight">
              <p class="text-[11px] font-semibold text-brand-blue">{{ t('hero.highlights.mfs') }}</p>
              <p class="mt-0.5 text-sm font-extrabold text-brand-navy">
                {{ t('hero.preview.feesValue') }}
              </p>
            </div>
          </div>

          <!-- Floating Card 3: 4 Role Portals Pill (Bottom Right) -->
          <div
            aria-hidden="true"
            class="animate-float-slow pointer-events-none absolute right-4 -bottom-5 z-20 hidden items-center gap-2 rounded-full border border-slate-200 bg-brand-navy px-3.5 py-1.5 text-white shadow-lg md:flex"
            style="animation-delay: -2s"
          >
            <span class="flex -space-x-1">
              <span class="h-2.5 w-2.5 rounded-full bg-brand-cyan ring-2 ring-brand-navy" />
              <span class="h-2.5 w-2.5 rounded-full bg-brand-green ring-2 ring-brand-navy" />
              <span class="h-2.5 w-2.5 rounded-full bg-brand-amber ring-2 ring-brand-navy" />
              <span class="h-2.5 w-2.5 rounded-full bg-brand-violet ring-2 ring-brand-navy" />
            </span>
            <span class="text-[11px] font-semibold">{{ t('hero.preview.portalsBadge') }}</span>
          </div>

          <!-- Main Interactive Console Shell (Echoing Bidyantor Logo Window + Sidebar) -->
          <div
            class="relative overflow-hidden rounded-2xl border-2 border-brand-navy/15 bg-white shadow-2xl shadow-brand-navy/12"
          >
            <!-- Top Window Bar -->
            <div
              class="flex items-center justify-between bg-gradient-to-r from-brand-navy via-brand-blue to-brand-blue px-4 py-3 text-white"
            >
              <div class="flex items-center gap-1.5" aria-hidden="true">
                <span class="h-2.5 w-2.5 rounded-full bg-white/95" />
                <span class="h-2.5 w-2.5 rounded-full bg-white/75" />
                <span class="h-2.5 w-2.5 rounded-full bg-white/50" />
              </div>
              <span class="text-xs font-bold tracking-wide text-white">
                {{ t('hero.preview.windowTitle') }}
              </span>
              <span
                class="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold"
              >
                <span class="animate-soft-pulse h-1.5 w-1.5 rounded-full bg-brand-green" aria-hidden="true" />
                {{ t('hero.preview.liveStatus') }}
              </span>
            </div>

            <!-- Interactive Sidebar + Dynamic Console Body -->
            <div class="grid sm:grid-cols-12">
              <!-- Mini App Sidebar (Directly inspired by Bidyantor logo!) -->
              <div
                role="tablist"
                :aria-label="t('hero.preview.sidebarLabel')"
                class="flex flex-row gap-1 border-b border-brand-blue-border/60 bg-brand-blue-soft/65 p-2 sm:col-span-3 sm:flex-col sm:border-r sm:border-b-0 sm:p-3"
              >
                <button
                  v-for="tab in consoleTabs"
                  :key="tab.id"
                  role="tab"
                  type="button"
                  :aria-selected="activeTab === tab.id"
                  class="flex flex-1 items-center justify-center gap-2 rounded-xl px-2.5 py-2 text-xs font-semibold transition-all duration-150 sm:flex-none sm:justify-start cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
                  :class="
                    activeTab === tab.id
                      ? 'bg-brand-blue text-white shadow-sm'
                      : 'text-brand-navy/80 hover:bg-white/80 hover:text-brand-navy'
                  "
                  @click="selectConsoleTab(tab.id)"
                >
                  <AppIcon :name="tab.icon" :size="15" />
                  <span class="truncate">{{ t(tab.labelKey) }}</span>
                </button>
              </div>

              <!-- Animated Dynamic Console Panel -->
              <div class="p-4 sm:col-span-9 sm:p-5">
                <Transition name="feature-panel" mode="out-in">
                  <!-- Overview View: 4 Bidyantor Logo Tiles + Animated Bar Chart -->
                  <div v-if="activeTab === 'overview'" key="overview" class="space-y-4">
                    <div class="grid grid-cols-2 gap-3">
                      <div class="rounded-xl border border-brand-green/25 bg-brand-green-soft/65 p-3">
                        <div class="flex items-center justify-between">
                          <span class="text-[11px] font-semibold text-brand-green-text">
                            {{ t('hero.preview.todayAttendance') }}
                          </span>
                          <AppIcon name="fingerprint" :size="14" class="text-brand-green-text" />
                        </div>
                        <p class="mt-1 text-xl font-extrabold text-brand-navy">
                          {{ t('hero.preview.attendanceValue') }}
                        </p>
                      </div>

                      <div class="rounded-xl border border-brand-amber/30 bg-brand-amber-soft/75 p-3">
                        <div class="flex items-center justify-between">
                          <span class="text-[11px] font-semibold text-brand-amber-text">
                            {{ t('hero.preview.feesCollected') }}
                          </span>
                          <AppIcon name="wallet" :size="14" class="text-brand-amber-text" />
                        </div>
                        <p class="mt-1 text-xl font-extrabold text-brand-navy">
                          {{ t('hero.preview.feesValue') }}
                        </p>
                      </div>

                      <div class="rounded-xl border border-brand-violet/25 bg-brand-violet-soft/65 p-3">
                        <div class="flex items-center justify-between">
                          <span class="text-[11px] font-semibold text-brand-violet-text">
                            {{ t('hero.preview.smsSent') }}
                          </span>
                          <AppIcon name="message" :size="14" class="text-brand-violet-text" />
                        </div>
                        <p class="mt-1 text-xl font-extrabold text-brand-navy">
                          {{ t('hero.preview.smsValue') }}
                        </p>
                      </div>

                      <div class="rounded-xl border border-brand-cyan/30 bg-brand-cyan-soft/70 p-3">
                        <div class="flex items-center justify-between">
                          <span class="text-[11px] font-semibold text-brand-cyan-text">
                            {{ t('hero.preview.examsReady') }}
                          </span>
                          <AppIcon name="graduation" :size="14" class="text-brand-cyan-text" />
                        </div>
                        <p class="mt-1 text-xl font-extrabold text-brand-navy">
                          {{ t('hero.preview.examsValue') }}
                        </p>
                      </div>
                    </div>

                    <!-- Animated Mini Bar Chart -->
                    <div class="rounded-xl border border-slate-200/80 bg-slate-50/75 p-3.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="text-[11px] font-bold text-brand-navy">
                          {{ t('hero.preview.chartTitle') }}
                        </span>
                        <span
                          class="rounded-full bg-brand-green-soft px-2 py-0.5 text-[10px] font-bold text-brand-green-text"
                        >
                          {{ t('hero.preview.chartBadge') }}
                        </span>
                      </div>
                      <div class="mt-3 flex h-20 items-end gap-2" aria-hidden="true">
                        <div
                          v-for="(bar, bIdx) in chartBars"
                          :key="bIdx"
                          class="flex-1 rounded-t-md animate-bar-rise transition-opacity hover:opacity-80"
                          :class="bar.color"
                          :style="{
                            height: `${bar.height}%`,
                            animationDelay: `${bIdx * 65}ms`,
                          }"
                        />
                      </div>
                    </div>
                  </div>

                  <!-- Attendance View -->
                  <div v-else-if="activeTab === 'attendance'" key="attendance" class="space-y-3.5">
                    <div class="rounded-xl border border-brand-green/25 bg-brand-green-soft/60 p-4">
                      <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-brand-green-text">
                          {{ t('showcase.items.attendance.preview.header') }}
                        </span>
                        <span class="text-sm font-extrabold text-brand-navy">
                          {{ t('hero.preview.attendanceValue') }}
                        </span>
                      </div>
                      <div class="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white">
                        <div class="animate-feature-bar h-full w-[96%] rounded-full bg-brand-green" />
                      </div>
                      <p class="mt-2 text-xs text-slate-600">{{ t('hero.preview.attendanceSub') }}</p>
                    </div>
                    <div class="space-y-2">
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.attendance.preview.row1Name') }}</span>
                        <span class="rounded-full bg-brand-green-soft px-2 py-0.5 font-semibold text-brand-green-text">{{ t('showcase.items.attendance.preview.row1Status') }}</span>
                      </div>
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs" style="animation-delay: 80ms">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.attendance.preview.row2Name') }}</span>
                        <span class="rounded-full bg-brand-green-soft px-2 py-0.5 font-semibold text-brand-green-text">{{ t('showcase.items.attendance.preview.row2Status') }}</span>
                      </div>
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs" style="animation-delay: 160ms">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.attendance.preview.row3Name') }}</span>
                        <span class="rounded-full bg-brand-amber-soft px-2 py-0.5 font-semibold text-brand-amber-text">{{ t('showcase.items.attendance.preview.row3Status') }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Fees View -->
                  <div v-else-if="activeTab === 'fees'" key="fees" class="space-y-3.5">
                    <div class="rounded-xl border border-brand-amber/30 bg-brand-amber-soft/70 p-4">
                      <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-brand-amber-text">
                          {{ t('showcase.items.fees.preview.header') }}
                        </span>
                        <span class="text-sm font-extrabold text-brand-navy">
                          {{ t('hero.preview.feesValue') }}
                        </span>
                      </div>
                      <div class="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white">
                        <div class="animate-feature-bar h-full w-[89%] rounded-full bg-brand-amber" />
                      </div>
                      <p class="mt-2 text-xs text-slate-600">{{ t('hero.preview.feesSub') }}</p>
                    </div>
                    <div class="space-y-2">
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.fees.preview.row1Name') }}</span>
                        <span class="rounded-full bg-brand-green-soft px-2 py-0.5 font-semibold text-brand-green-text">{{ t('showcase.items.fees.preview.row1Status') }}</span>
                      </div>
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs" style="animation-delay: 80ms">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.fees.preview.row2Name') }}</span>
                        <span class="rounded-full bg-brand-green-soft px-2 py-0.5 font-semibold text-brand-green-text">{{ t('showcase.items.fees.preview.row2Status') }}</span>
                      </div>
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs" style="animation-delay: 160ms">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.fees.preview.row3Name') }}</span>
                        <span class="rounded-full bg-brand-amber-soft px-2 py-0.5 font-semibold text-brand-amber-text">{{ t('showcase.items.fees.preview.row3Status') }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Exams View -->
                  <div v-else key="exams" class="space-y-3.5">
                    <div class="rounded-xl border border-brand-cyan/30 bg-brand-cyan-soft/70 p-4">
                      <div class="flex items-center justify-between">
                        <span class="text-xs font-bold text-brand-cyan-text">
                          {{ t('showcase.items.exams.preview.header') }}
                        </span>
                        <span class="text-sm font-extrabold text-brand-navy">
                          {{ t('hero.preview.examsValue') }}
                        </span>
                      </div>
                      <div class="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white">
                        <div class="animate-feature-bar h-full w-[98%] rounded-full bg-brand-cyan" />
                      </div>
                      <p class="mt-2 text-xs text-slate-600">{{ t('hero.preview.examsSub') }}</p>
                    </div>
                    <div class="space-y-2">
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.exams.preview.row1Name') }}</span>
                        <span class="rounded-full bg-brand-green-soft px-2 py-0.5 font-semibold text-brand-green-text">{{ t('showcase.items.exams.preview.row1Status') }}</span>
                      </div>
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs" style="animation-delay: 80ms">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.exams.preview.row2Name') }}</span>
                        <span class="rounded-full bg-brand-blue-soft px-2 py-0.5 font-semibold text-brand-blue">{{ t('showcase.items.exams.preview.row2Status') }}</span>
                      </div>
                      <div class="animate-row-slide flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50 px-3 py-2.5 text-xs" style="animation-delay: 160ms">
                        <span class="font-semibold text-brand-navy">{{ t('showcase.items.exams.preview.row3Name') }}</span>
                        <span class="rounded-full bg-brand-blue-soft px-2 py-0.5 font-semibold text-brand-blue">{{ t('showcase.items.exams.preview.row3Status') }}</span>
                      </div>
                    </div>
                  </div>
                </Transition>

                <!-- Live Rotating Campus Feed Strip -->
                <div class="mt-4 flex items-center gap-2.5 overflow-hidden rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
                  <span class="shrink-0 rounded-md bg-brand-navy px-2 py-0.5 text-[10px] font-bold text-white">
                    {{ t('hero.preview.recentActivity') }}
                  </span>
                  <div class="min-w-0 flex-1 overflow-hidden">
                    <Transition name="ticker-slide" mode="out-in">
                      <p
                        :key="activeTicker.key"
                        class="flex items-center gap-2 truncate text-xs font-medium text-slate-700"
                      >
                        <span class="h-1.5 w-1.5 shrink-0 rounded-full" :class="activeTicker.dot" aria-hidden="true" />
                        <span class="truncate">{{ t(activeTicker.key) }}</span>
                      </p>
                    </Transition>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Clean Subtle Curved Bottom Divider -->
    <div aria-hidden="true" class="pointer-events-none absolute right-0 bottom-0 left-0 overflow-hidden leading-none">
      <svg viewBox="0 0 1440 36" fill="none" class="h-6 w-full sm:h-9" preserveAspectRatio="none">
        <path
          d="M0 36V18C320 0 1120 0 1440 18V36H0Z"
          fill="#F8FAFC"
        />
      </svg>
    </div>
  </section>
</template>
