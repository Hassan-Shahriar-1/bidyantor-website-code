<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, type RouteLocationRaw } from 'vue-router'
import { useLocale } from '@/composables/useLocale'

const { currentLocale, localizeRoute } = useLocale()

const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'navy' | 'secondary' | 'outline' | 'ghost' | 'white'
    size?: 'sm' | 'md' | 'lg'
    to?: RouteLocationRaw
    href?: string
    target?: string
    rel?: string
    type?: 'button' | 'submit' | 'reset'
    disabled?: boolean
    block?: boolean
  }>(),
  {
    variant: 'primary',
    size: 'md',
    type: 'button',
    disabled: false,
    block: false,
  },
)

const variantClasses: Record<NonNullable<typeof props.variant>, string> = {
  primary:
    'bg-brand-blue text-white hover:bg-brand-blue-hover shadow-sm shadow-brand-blue/25 hover:shadow-md hover:shadow-brand-blue/30 border border-transparent',
  navy: 'bg-brand-navy text-white hover:bg-brand-navy-soft shadow-sm hover:shadow-md border border-transparent',
  secondary:
    'bg-brand-blue-soft text-brand-blue hover:bg-brand-blue-border/70 border border-brand-blue-border',
  outline:
    'bg-white text-brand-navy hover:bg-slate-50 hover:border-slate-400 border border-slate-300',
  ghost: 'bg-transparent text-brand-navy hover:bg-slate-100 border border-transparent',
  white:
    'bg-white text-brand-navy hover:bg-slate-100 shadow-sm hover:shadow-md border border-transparent',
}

const sizeClasses: Record<NonNullable<typeof props.size>, string> = {
  sm: 'px-3.5 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:text-base',
  lg: 'px-6 py-3 text-base',
}

const classes = computed(() => [
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-150 active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-blue focus-visible:ring-offset-2 cursor-pointer',
  variantClasses[props.variant],
  sizeClasses[props.size],
  props.block ? 'w-full' : '',
  props.disabled ? 'opacity-60 pointer-events-none' : '',
])
const resolvedTo = computed<RouteLocationRaw | undefined>(() => {
  if (!props.to) return undefined
  if (typeof props.to === 'string') {
    return localizeRoute(props.to)
  }
  if ('path' in props.to && typeof props.to.path === 'string') {
    return { ...props.to, path: localizeRoute(props.to.path) }
  }
  if ('name' in props.to && typeof props.to.name === 'string') {
    const baseName = props.to.name.startsWith('bn-') ? props.to.name.slice(3) : props.to.name
    return {
      ...props.to,
      name: currentLocale.value === 'bn' ? `bn-${baseName}` : baseName,
    }
  }
  return props.to
})
</script>

<template>
  <RouterLink v-if="resolvedTo" :to="resolvedTo" :class="classes">
    <slot />
  </RouterLink>

  <a
    v-else-if="href"
    :href="href"
    :target="target"
    :rel="target === '_blank' ? rel ?? 'noopener noreferrer' : rel"
    :class="classes"
  >
    <slot />
  </a>

  <button v-else :type="type" :disabled="disabled" :class="classes">
    <slot />
  </button>
</template>
