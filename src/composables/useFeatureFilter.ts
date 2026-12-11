import { computed, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'
import {
  FEATURES_CATALOG,
  FEATURE_CATEGORIES,
  type FeatureCategory,
  type FeatureItem,
} from '@/data/features'

const VALID_CATEGORIES = new Set<FeatureCategory>(FEATURE_CATEGORIES.map((c) => c.id))

export function useFeatureFilter() {
  const { t } = useI18n()
  const route = useRoute()
  const router = useRouter()

  const initialCategory =
    typeof route.query.category === 'string' &&
    VALID_CATEGORIES.has(route.query.category as FeatureCategory)
      ? (route.query.category as FeatureCategory)
      : 'all'

  const initialQuery = typeof route.query.q === 'string' ? route.query.q : ''

  const activeCategory = ref<FeatureCategory>(initialCategory)
  const searchQuery = ref<string>(initialQuery)

  watch([activeCategory, searchQuery], ([category, query]) => {
    const nextQuery: Record<string, string> = {}
    if (category !== 'all') nextQuery.category = category
    if (query.trim()) nextQuery.q = query.trim()

    const currentCat = typeof route.query.category === 'string' ? route.query.category : undefined
    const currentQ = typeof route.query.q === 'string' ? route.query.q : undefined

    if (currentCat !== nextQuery.category || currentQ !== nextQuery.q) {
      router.replace({ query: nextQuery }).catch(() => {
        // Ignore redundant navigation errors
      })
    }
  })

  const filteredFeatures = computed<FeatureItem[]>(() => {
    const needle = searchQuery.value.trim().toLowerCase()
    return FEATURES_CATALOG.filter((item) => {
      const categoryMatches =
        activeCategory.value === 'all' || item.category === activeCategory.value
      if (!categoryMatches) return false
      if (!needle) return true
      const title = t(item.titleKey).toLowerCase()
      const description = t(item.descriptionKey).toLowerCase()
      return (
        title.includes(needle) ||
        description.includes(needle) ||
        item.id.toLowerCase().includes(needle)
      )
    })
  })

  function setCategory(category: FeatureCategory) {
    activeCategory.value = category
  }

  function resetFilters() {
    activeCategory.value = 'all'
    searchQuery.value = ''
  }

  return {
    activeCategory,
    searchQuery,
    filteredFeatures,
    setCategory,
    resetFilters,
  }
}
