import { onMounted, onUnmounted, ref } from 'vue'

export function useReducedMotion() {
  const prefersReducedMotion = ref(false)
  let mediaQuery: MediaQueryList | null = null

  function handleChange(event: MediaQueryListEvent) {
    prefersReducedMotion.value = event.matches
  }

  onMounted(() => {
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
      prefersReducedMotion.value = mediaQuery.matches
      mediaQuery.addEventListener?.('change', handleChange)
    }
  })

  onUnmounted(() => {
    mediaQuery?.removeEventListener?.('change', handleChange)
  })

  return {
    prefersReducedMotion,
  }
}
