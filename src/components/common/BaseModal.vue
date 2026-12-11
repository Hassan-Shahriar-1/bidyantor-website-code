<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from './AppIcon.vue'

const props = defineProps<{
  open: boolean
  title: string
}>()

const emit = defineEmits<{
  close: []
}>()

const { t } = useI18n()
const closeBtnRef = ref<HTMLButtonElement | null>(null)
let previouslyFocused: HTMLElement | null = null

function handleKeydown(event: KeyboardEvent) {
  if (props.open && event.key === 'Escape') {
    emit('close')
  }
}

watch(
  () => props.open,
  (isOpen) => {
    if (typeof document === 'undefined') return
    if (isOpen) {
      previouslyFocused = document.activeElement as HTMLElement | null
      setTimeout(() => closeBtnRef.value?.focus(), 0)
    } else if (previouslyFocused) {
      previouslyFocused.focus()
      previouslyFocused = null
    }
  },
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="modal-fade">
      <div
        v-if="open"
        class="fixed inset-0 z-50 flex items-center justify-center bg-brand-navy/50 p-4 backdrop-blur-xs"
        @click.self="emit('close')"
      >
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="base-modal-title"
          class="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
        >
          <div class="flex items-start justify-between gap-4">
            <h3 id="base-modal-title" class="text-xl font-bold text-brand-navy">
              {{ title }}
            </h3>
            <button
              ref="closeBtnRef"
              type="button"
              :aria-label="t('common.closeModal')"
              class="rounded-lg p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue cursor-pointer"
              @click="emit('close')"
            >
              <AppIcon name="close" :size="18" />
            </button>
          </div>

          <div class="mt-4">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
