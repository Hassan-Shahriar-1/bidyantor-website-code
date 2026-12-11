<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeader from '@/components/common/SectionHeader.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import { PORTAL_ITEMS, type PortalItem } from '@/data/portals'

const { t, tm, rt } = useI18n()
const activeIndex = ref(0)

const activePortal = computed<PortalItem>(() => PORTAL_ITEMS[activeIndex.value]!)

const activePoints = computed<string[]>(() => {
  const raw = tm(activePortal.value.pointsKey)
  if (!Array.isArray(raw)) return []
  return raw.map((entry) => (typeof entry === 'string' ? entry : rt(entry)))
})

function handleKeydown(event: KeyboardEvent, index: number) {
  const count = PORTAL_ITEMS.length
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    activeIndex.value = (index + 1) % count
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    activeIndex.value = (index - 1 + count) % count
  } else if (event.key === 'Home') {
    event.preventDefault()
    activeIndex.value = 0
  } else if (event.key === 'End') {
    event.preventDefault()
    activeIndex.value = count - 1
  }
}
</script>

<template>
  <section class="border-y border-slate-100 bg-slate-50/65 py-16 sm:py-24">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <SectionHeader
        :eyebrow="t('portals.eyebrow')"
        :title="t('portals.title')"
        :subtitle="t('portals.subtitle')"
      />

      <div
        role="tablist"
        :aria-label="t('portals.tablistLabel')"
        class="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2"
      >
        <button
          v-for="(portal, index) in PORTAL_ITEMS"
          :id="`portal-tab-${portal.id}`"
          :key="portal.id"
          role="tab"
          type="button"
          :aria-selected="activeIndex === index"
          :aria-controls="`portal-panel-${portal.id}`"
          :tabindex="activeIndex === index ? 0 : -1"
          class="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors duration-150 motion-reduce:transition-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue"
          :class="
            activeIndex === index
              ? 'border-brand-navy bg-brand-navy text-white shadow-xs'
              : 'border-slate-200 bg-white text-slate-700 hover:border-brand-blue-border hover:text-brand-navy'
          "
          @click="activeIndex = index"
          @keydown="handleKeydown($event, index)"
        >
          <AppIcon :name="portal.icon" :size="16" />
          <span>{{ t(portal.labelKey) }}</span>
        </button>
      </div>

      <div class="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:p-10">
        <Transition name="feature-panel" mode="out-in">
          <div
            :id="`portal-panel-${activePortal.id}`"
            :key="activePortal.id"
            role="tabpanel"
            :aria-labelledby="`portal-tab-${activePortal.id}`"
            class="grid items-center gap-8 lg:grid-cols-12"
          >
            <div class="lg:col-span-7">
              <h3 class="text-2xl font-bold text-brand-navy">
                {{ t(activePortal.titleKey) }}
              </h3>
              <p class="mt-3 text-base leading-relaxed text-slate-600">
                {{ t(activePortal.descriptionKey) }}
              </p>

              <ul class="mt-6 space-y-3">
                <li
                  v-for="(point, idx) in activePoints"
                  :key="idx"
                  class="flex items-start gap-2.5 text-sm font-medium text-slate-700 sm:text-base"
                >
                  <span
                    class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-blue-soft text-brand-blue"
                  >
                    <AppIcon name="check" :size="13" />
                  </span>
                  <span>{{ point }}</span>
                </li>
              </ul>
            </div>

            <div class="lg:col-span-5">
              <div class="rounded-2xl border border-brand-blue-border bg-brand-blue-soft/45 p-5 sm:p-6">
                <div class="flex items-center gap-3 border-b border-brand-blue-border/70 pb-4">
                  <span
                    class="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-navy text-white"
                  >
                    <AppIcon :name="activePortal.icon" :size="20" />
                  </span>
                  <div>
                    <p class="text-sm font-bold text-brand-navy">
                      {{ t(activePortal.cardTitleKey) }}
                    </p>
                    <p class="text-xs text-slate-600">{{ t('brand.tagline') }}</p>
                  </div>
                </div>

                <div class="mt-4 grid gap-3">
                  <div
                    v-for="stat in activePortal.stats"
                    :key="stat.labelKey"
                    class="flex items-center justify-between rounded-xl border border-white bg-white px-4 py-3 shadow-2xs"
                  >
                    <span class="text-xs font-medium text-slate-600">
                      {{ t(stat.labelKey) }}
                    </span>
                    <span class="text-sm font-bold text-brand-navy">
                      {{ t(stat.valueKey) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>
