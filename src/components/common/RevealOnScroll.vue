<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useReducedMotion } from '@/composables/useReducedMotion'

const props = withDefaults(
  defineProps<{
    delay?: number
    as?: string
  }>(),
  {
    delay: 0,
    as: 'div',
  },
)

const { prefersReducedMotion } = useReducedMotion()
const elRef = ref<HTMLElement | null>(null)
const isVisible = ref(false)
let observer: IntersectionObserver | null = null

onMounted(() => {
  if (
    prefersReducedMotion.value ||
    typeof window === 'undefined' ||
    typeof IntersectionObserver === 'undefined'
  ) {
    isVisible.value = true
    return
  }

  observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          isVisible.value = true
          observer?.disconnect()
          observer = null
          break
        }
      }
    },
    { threshold: 0.12, rootMargin: '0px 0px -32px 0px' },
  )

  if (elRef.value) {
    observer.observe(elRef.value)
  }
})

onUnmounted(() => {
  observer?.disconnect()
})
</script>

<template>
  <component
    :is="as"
    ref="elRef"
    class="transition-all duration-500 ease-out motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none"
    :class="isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'"
    :style="{ transitionDelay: `${props.delay}ms` }"
  >
    <slot />
  </component>
</template>
