import type { AccentTone, IconName } from './features'

export type PortalId = 'admin' | 'teacher' | 'student' | 'parent'

export interface PortalItem {
  id: PortalId
  icon: IconName
  accent: AccentTone
  labelKey: string
  titleKey: string
  descriptionKey: string
  pointsKey: string
  cardTitleKey: string
  stats: Array<{
    labelKey: string
    valueKey: string
  }>
}

export const PORTAL_ITEMS: PortalItem[] = [
  {
    id: 'admin',
    icon: 'shield',
    accent: 'blue',
    labelKey: 'portals.items.admin.label',
    titleKey: 'portals.items.admin.title',
    descriptionKey: 'portals.items.admin.description',
    pointsKey: 'portals.items.admin.points',
    cardTitleKey: 'portals.items.admin.cardTitle',
    stats: [
      { labelKey: 'portals.items.admin.stat1Label', valueKey: 'portals.items.admin.stat1Value' },
      { labelKey: 'portals.items.admin.stat2Label', valueKey: 'portals.items.admin.stat2Value' },
      { labelKey: 'portals.items.admin.stat3Label', valueKey: 'portals.items.admin.stat3Value' },
    ],
  },
  {
    id: 'teacher',
    icon: 'book',
    accent: 'green',
    labelKey: 'portals.items.teacher.label',
    titleKey: 'portals.items.teacher.title',
    descriptionKey: 'portals.items.teacher.description',
    pointsKey: 'portals.items.teacher.points',
    cardTitleKey: 'portals.items.teacher.cardTitle',
    stats: [
      { labelKey: 'portals.items.teacher.stat1Label', valueKey: 'portals.items.teacher.stat1Value' },
      { labelKey: 'portals.items.teacher.stat2Label', valueKey: 'portals.items.teacher.stat2Value' },
      { labelKey: 'portals.items.teacher.stat3Label', valueKey: 'portals.items.teacher.stat3Value' },
    ],
  },
  {
    id: 'student',
    icon: 'graduation',
    accent: 'amber',
    labelKey: 'portals.items.student.label',
    titleKey: 'portals.items.student.title',
    descriptionKey: 'portals.items.student.description',
    pointsKey: 'portals.items.student.points',
    cardTitleKey: 'portals.items.student.cardTitle',
    stats: [
      { labelKey: 'portals.items.student.stat1Label', valueKey: 'portals.items.student.stat1Value' },
      { labelKey: 'portals.items.student.stat2Label', valueKey: 'portals.items.student.stat2Value' },
      { labelKey: 'portals.items.student.stat3Label', valueKey: 'portals.items.student.stat3Value' },
    ],
  },
  {
    id: 'parent',
    icon: 'users',
    accent: 'violet',
    labelKey: 'portals.items.parent.label',
    titleKey: 'portals.items.parent.title',
    descriptionKey: 'portals.items.parent.description',
    pointsKey: 'portals.items.parent.points',
    cardTitleKey: 'portals.items.parent.cardTitle',
    stats: [
      { labelKey: 'portals.items.parent.stat1Label', valueKey: 'portals.items.parent.stat1Value' },
      { labelKey: 'portals.items.parent.stat2Label', valueKey: 'portals.items.parent.stat2Value' },
      { labelKey: 'portals.items.parent.stat3Label', valueKey: 'portals.items.parent.stat3Value' },
    ],
  },
]
