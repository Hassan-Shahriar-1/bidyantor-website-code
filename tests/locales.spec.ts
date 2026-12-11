import { describe, expect, it } from 'vitest'
import en from '@/locales/en.json'
import bn from '@/locales/bn.json'
import { FEATURES_CATALOG, FEATURE_CATEGORIES, SHOWCASE_ITEMS } from '@/data/features'
import { PRICING_PLANS, COMPARISON_ROWS } from '@/data/pricing'
import { PORTAL_ITEMS } from '@/data/portals'
import { FAQ_ITEMS } from '@/data/faqs'
import {
  INSTITUTION_TYPE_OPTIONS,
  PLAN_SELECT_OPTIONS,
  STUDENT_RANGE_OPTIONS,
} from '@/data/contact'

function collectKeys(obj: unknown, prefix = ''): string[] {
  if (Array.isArray(obj)) {
    return obj.map((_, idx) => `${prefix}[${idx}]`)
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([k, v]) =>
      collectKeys(v, prefix ? `${prefix}.${k}` : k),
    )
  }
  return [prefix]
}

function getByPath(obj: Record<string, unknown>, keyPath: string): unknown {
  return keyPath.split('.').reduce<unknown>((acc, segment) => {
    if (acc && typeof acc === 'object' && segment in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[segment]
    }
    return undefined
  }, obj)
}

describe('Bilingual Localization Parity (en & bn)', () => {
  it('has identical nested key structures in en.json and bn.json', () => {
    const enKeys = collectKeys(en).sort()
    const bnKeys = collectKeys(bn).sort()
    expect(bnKeys).toEqual(enKeys)
  })

  it('has zero empty string values in en.json and bn.json', () => {
    const assertNonEmpty = (obj: unknown, path = '') => {
      if (typeof obj === 'string') {
        expect(obj.trim().length, `Empty string at ${path}`).toBeGreaterThan(0)
      } else if (Array.isArray(obj)) {
        obj.forEach((v, i) => assertNonEmpty(v, `${path}[${i}]`))
      } else if (obj && typeof obj === 'object') {
        Object.entries(obj).forEach(([k, v]) =>
          assertNonEmpty(v, path ? `${path}.${k}` : k),
        )
      }
    }

    assertNonEmpty(en, 'en')
    assertNonEmpty(bn, 'bn')
  })

  it('resolves every static catalog translation key in both locales', () => {
    const referencedKeys: string[] = [
      ...FEATURE_CATEGORIES.map((c) => c.labelKey),
      ...FEATURES_CATALOG.flatMap((f) => [f.titleKey, f.descriptionKey]),
      ...SHOWCASE_ITEMS.flatMap((s) => [
        s.tabKey,
        s.badgeKey,
        s.titleKey,
        s.descriptionKey,
        s.bulletsKey,
        s.previewHeaderKey,
        s.metricLabelKey,
        s.metricValueKey,
        ...s.rows.flatMap((r) => [r.nameKey, r.metaKey, r.statusKey]),
      ]),
      ...PRICING_PLANS.flatMap((p) => [
        p.nameKey,
        p.descriptionKey,
        p.studentCapKey,
        p.featuresKey,
      ]),
      ...COMPARISON_ROWS.flatMap((r) => [
        r.labelKey,
        ...(typeof r.starter === 'string' ? [r.starter] : []),
        ...(typeof r.growth === 'string' ? [r.growth] : []),
        ...(typeof r.enterprise === 'string' ? [r.enterprise] : []),
      ]),
      ...PORTAL_ITEMS.flatMap((p) => [
        p.labelKey,
        p.titleKey,
        p.descriptionKey,
        p.pointsKey,
        p.cardTitleKey,
        ...p.stats.flatMap((st) => [st.labelKey, st.valueKey]),
      ]),
      ...FAQ_ITEMS.flatMap((f) => [f.questionKey, f.answerKey]),
      ...INSTITUTION_TYPE_OPTIONS.map((o) => o.labelKey),
      ...STUDENT_RANGE_OPTIONS.map((o) => o.labelKey),
      ...PLAN_SELECT_OPTIONS.map((o) => o.labelKey),
    ]

    for (const key of referencedKeys) {
      expect(getByPath(en as Record<string, unknown>, key), `Missing in en.json: ${key}`).toBeDefined()
      expect(getByPath(bn as Record<string, unknown>, key), `Missing in bn.json: ${key}`).toBeDefined()
    }
  })
})
