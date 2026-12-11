<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from './AppIcon.vue'
import type { FaqItem } from '@/data/faqs'

const props = defineProps<{
  items: FaqItem[]
  defaultOpenId?: string
}>()

const { t } = useI18n()
const openId = ref<string | null>(props.defaultOpenId ?? props.items[0]?.id ?? null)

function toggle(id: string) {
  openId.value = openId.value === id ? null : id
}
</script>

<template>
  <div class="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-2xs">
    <div v-for="item in items" :key="item.id" class="p-5 sm:p-6">
      <h3>
        <button
          :id="`faq-trigger-${item.id}`"
          type="button"
          :aria-expanded="openId === item.id"
          :aria-controls="`faq-panel-${item.id}`"
          class="flex w-full items-center justify-between gap-4 rounded-md text-left text-base font-semibold text-brand-navy transition-colors hover:text-brand-blue focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue cursor-pointer"
          @click="toggle(item.id)"
        >
          <span>{{ t(item.questionKey) }}</span>
          <AppIcon
            name="chevronDown"
            :size="18"
            class="text-slate-500 transition-transform duration-250 motion-reduce:transition-none"
            :class="openId === item.id ? 'rotate-180 text-brand-blue' : ''"
          />
        </button>
      </h3>

      <div
        :id="`faq-panel-${item.id}`"
        role="region"
        :aria-labelledby="`faq-trigger-${item.id}`"
        :aria-hidden="openId !== item.id"
        class="grid transition-[grid-template-rows,opacity] duration-250 ease-out motion-reduce:transition-none"
        :class="openId === item.id ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
      >
        <div class="overflow-hidden">
          <p class="pt-3 pr-6 text-sm leading-relaxed text-slate-600 sm:text-base">
            {{ t(item.answerKey) }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
