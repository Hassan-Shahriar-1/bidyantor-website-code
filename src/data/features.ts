export type FeatureCategory = 'all' | 'academic' | 'finance' | 'communication' | 'administration'

export type AccentTone = 'blue' | 'green' | 'cyan' | 'amber' | 'violet'

export type IconName =
  | 'users'
  | 'fingerprint'
  | 'wallet'
  | 'graduation'
  | 'clipboard'
  | 'calendar'
  | 'message'
  | 'chart'
  | 'briefcase'
  | 'badge'
  | 'book'
  | 'globe'
  | 'shield'
  | 'check'
  | 'arrowRight'
  | 'phone'
  | 'mail'
  | 'whatsapp'
  | 'menu'
  | 'close'
  | 'search'
  | 'chevronDown'
  | 'pause'
  | 'play'
  | 'clock'
  | 'mapPin'

export interface FeatureItem {
  id: string
  category: Exclude<FeatureCategory, 'all'>
  icon: IconName
  accent: AccentTone
  titleKey: string
  descriptionKey: string
  featuredOnHome?: boolean
}

export interface ShowcaseItem {
  id: 'attendance' | 'fees' | 'exams' | 'admission'
  icon: IconName
  accent: AccentTone
  progressPercent: number
  tabKey: string
  badgeKey: string
  titleKey: string
  descriptionKey: string
  bulletsKey: string
  previewHeaderKey: string
  metricLabelKey: string
  metricValueKey: string
  rows: Array<{
    nameKey: string
    metaKey: string
    statusKey: string
    tone: 'green' | 'blue' | 'amber'
  }>
}

export const FEATURE_CATEGORIES: Array<{ id: FeatureCategory; labelKey: string }> = [
  { id: 'all', labelKey: 'featuresPage.categories.all' },
  { id: 'academic', labelKey: 'featuresPage.categories.academic' },
  { id: 'finance', labelKey: 'featuresPage.categories.finance' },
  { id: 'communication', labelKey: 'featuresPage.categories.communication' },
  { id: 'administration', labelKey: 'featuresPage.categories.administration' },
]

export const FEATURES_CATALOG: FeatureItem[] = [
  {
    id: 'sis',
    category: 'academic',
    icon: 'users',
    accent: 'blue',
    titleKey: 'featuresPage.catalog.sis.title',
    descriptionKey: 'featuresPage.catalog.sis.description',
    featuredOnHome: true,
  },
  {
    id: 'attendance',
    category: 'academic',
    icon: 'fingerprint',
    accent: 'violet',
    titleKey: 'featuresPage.catalog.attendance.title',
    descriptionKey: 'featuresPage.catalog.attendance.description',
    featuredOnHome: true,
  },
  {
    id: 'fees',
    category: 'finance',
    icon: 'wallet',
    accent: 'green',
    titleKey: 'featuresPage.catalog.fees.title',
    descriptionKey: 'featuresPage.catalog.fees.description',
    featuredOnHome: true,
  },
  {
    id: 'exams',
    category: 'academic',
    icon: 'graduation',
    accent: 'amber',
    titleKey: 'featuresPage.catalog.exams.title',
    descriptionKey: 'featuresPage.catalog.exams.description',
    featuredOnHome: true,
  },
  {
    id: 'admission',
    category: 'administration',
    icon: 'clipboard',
    accent: 'cyan',
    titleKey: 'featuresPage.catalog.admission.title',
    descriptionKey: 'featuresPage.catalog.admission.description',
    featuredOnHome: true,
  },
  {
    id: 'sms',
    category: 'communication',
    icon: 'message',
    accent: 'blue',
    titleKey: 'featuresPage.catalog.sms.title',
    descriptionKey: 'featuresPage.catalog.sms.description',
    featuredOnHome: true,
  },
  {
    id: 'routine',
    category: 'academic',
    icon: 'calendar',
    accent: 'cyan',
    titleKey: 'featuresPage.catalog.routine.title',
    descriptionKey: 'featuresPage.catalog.routine.description',
  },
  {
    id: 'accounting',
    category: 'finance',
    icon: 'chart',
    accent: 'green',
    titleKey: 'featuresPage.catalog.accounting.title',
    descriptionKey: 'featuresPage.catalog.accounting.description',
  },
  {
    id: 'payroll',
    category: 'finance',
    icon: 'briefcase',
    accent: 'amber',
    titleKey: 'featuresPage.catalog.payroll.title',
    descriptionKey: 'featuresPage.catalog.payroll.description',
  },
  {
    id: 'certificates',
    category: 'administration',
    icon: 'badge',
    accent: 'violet',
    titleKey: 'featuresPage.catalog.certificates.title',
    descriptionKey: 'featuresPage.catalog.certificates.description',
  },
  {
    id: 'library',
    category: 'administration',
    icon: 'book',
    accent: 'green',
    titleKey: 'featuresPage.catalog.library.title',
    descriptionKey: 'featuresPage.catalog.library.description',
  },
  {
    id: 'website',
    category: 'communication',
    icon: 'globe',
    accent: 'blue',
    titleKey: 'featuresPage.catalog.website.title',
    descriptionKey: 'featuresPage.catalog.website.description',
  },
]

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'attendance',
    icon: 'fingerprint',
    accent: 'violet',
    progressPercent: 94,
    tabKey: 'showcase.items.attendance.tab',
    badgeKey: 'showcase.items.attendance.badge',
    titleKey: 'showcase.items.attendance.title',
    descriptionKey: 'showcase.items.attendance.description',
    bulletsKey: 'showcase.items.attendance.bullets',
    previewHeaderKey: 'showcase.items.attendance.preview.header',
    metricLabelKey: 'showcase.items.attendance.preview.metricLabel',
    metricValueKey: 'showcase.items.attendance.preview.metricValue',
    rows: [
      {
        nameKey: 'showcase.items.attendance.preview.row1Name',
        metaKey: 'showcase.items.attendance.preview.row1Meta',
        statusKey: 'showcase.items.attendance.preview.row1Status',
        tone: 'green',
      },
      {
        nameKey: 'showcase.items.attendance.preview.row2Name',
        metaKey: 'showcase.items.attendance.preview.row2Meta',
        statusKey: 'showcase.items.attendance.preview.row2Status',
        tone: 'green',
      },
      {
        nameKey: 'showcase.items.attendance.preview.row3Name',
        metaKey: 'showcase.items.attendance.preview.row3Meta',
        statusKey: 'showcase.items.attendance.preview.row3Status',
        tone: 'amber',
      },
    ],
  },
  {
    id: 'fees',
    icon: 'wallet',
    accent: 'green',
    progressPercent: 89,
    tabKey: 'showcase.items.fees.tab',
    badgeKey: 'showcase.items.fees.badge',
    titleKey: 'showcase.items.fees.title',
    descriptionKey: 'showcase.items.fees.description',
    bulletsKey: 'showcase.items.fees.bullets',
    previewHeaderKey: 'showcase.items.fees.preview.header',
    metricLabelKey: 'showcase.items.fees.preview.metricLabel',
    metricValueKey: 'showcase.items.fees.preview.metricValue',
    rows: [
      {
        nameKey: 'showcase.items.fees.preview.row1Name',
        metaKey: 'showcase.items.fees.preview.row1Meta',
        statusKey: 'showcase.items.fees.preview.row1Status',
        tone: 'green',
      },
      {
        nameKey: 'showcase.items.fees.preview.row2Name',
        metaKey: 'showcase.items.fees.preview.row2Meta',
        statusKey: 'showcase.items.fees.preview.row2Status',
        tone: 'green',
      },
      {
        nameKey: 'showcase.items.fees.preview.row3Name',
        metaKey: 'showcase.items.fees.preview.row3Meta',
        statusKey: 'showcase.items.fees.preview.row3Status',
        tone: 'amber',
      },
    ],
  },
  {
    id: 'exams',
    icon: 'graduation',
    accent: 'amber',
    progressPercent: 98,
    tabKey: 'showcase.items.exams.tab',
    badgeKey: 'showcase.items.exams.badge',
    titleKey: 'showcase.items.exams.title',
    descriptionKey: 'showcase.items.exams.description',
    bulletsKey: 'showcase.items.exams.bullets',
    previewHeaderKey: 'showcase.items.exams.preview.header',
    metricLabelKey: 'showcase.items.exams.preview.metricLabel',
    metricValueKey: 'showcase.items.exams.preview.metricValue',
    rows: [
      {
        nameKey: 'showcase.items.exams.preview.row1Name',
        metaKey: 'showcase.items.exams.preview.row1Meta',
        statusKey: 'showcase.items.exams.preview.row1Status',
        tone: 'green',
      },
      {
        nameKey: 'showcase.items.exams.preview.row2Name',
        metaKey: 'showcase.items.exams.preview.row2Meta',
        statusKey: 'showcase.items.exams.preview.row2Status',
        tone: 'blue',
      },
      {
        nameKey: 'showcase.items.exams.preview.row3Name',
        metaKey: 'showcase.items.exams.preview.row3Meta',
        statusKey: 'showcase.items.exams.preview.row3Status',
        tone: 'blue',
      },
    ],
  },
  {
    id: 'admission',
    icon: 'clipboard',
    accent: 'cyan',
    progressPercent: 82,
    tabKey: 'showcase.items.admission.tab',
    badgeKey: 'showcase.items.admission.badge',
    titleKey: 'showcase.items.admission.title',
    descriptionKey: 'showcase.items.admission.description',
    bulletsKey: 'showcase.items.admission.bullets',
    previewHeaderKey: 'showcase.items.admission.preview.header',
    metricLabelKey: 'showcase.items.admission.preview.metricLabel',
    metricValueKey: 'showcase.items.admission.preview.metricValue',
    rows: [
      {
        nameKey: 'showcase.items.admission.preview.row1Name',
        metaKey: 'showcase.items.admission.preview.row1Meta',
        statusKey: 'showcase.items.admission.preview.row1Status',
        tone: 'green',
      },
      {
        nameKey: 'showcase.items.admission.preview.row2Name',
        metaKey: 'showcase.items.admission.preview.row2Meta',
        statusKey: 'showcase.items.admission.preview.row2Status',
        tone: 'amber',
      },
      {
        nameKey: 'showcase.items.admission.preview.row3Name',
        metaKey: 'showcase.items.admission.preview.row3Meta',
        statusKey: 'showcase.items.admission.preview.row3Status',
        tone: 'blue',
      },
    ],
  },
]
