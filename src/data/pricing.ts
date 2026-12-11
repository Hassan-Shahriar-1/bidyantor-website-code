export type BillingCycle = 'monthly' | 'yearly'
export type PlanId = 'starter' | 'growth' | 'enterprise'

export interface PricingPlan {
  id: PlanId
  nameKey: string
  descriptionKey: string
  studentCapKey: string
  featuresKey: string
  monthlyBdt: number | null
  yearlyMonthlyEquivalentBdt: number | null
  popular?: boolean
}

export interface ComparisonRow {
  id: string
  labelKey: string
  starter: boolean | string
  growth: boolean | string
  enterprise: boolean | string
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    nameKey: 'pricing.plans.starter.name',
    descriptionKey: 'pricing.plans.starter.description',
    studentCapKey: 'pricing.plans.starter.studentCap',
    featuresKey: 'pricing.plans.starter.features',
    monthlyBdt: 2500,
    yearlyMonthlyEquivalentBdt: 2000,
  },
  {
    id: 'growth',
    nameKey: 'pricing.plans.growth.name',
    descriptionKey: 'pricing.plans.growth.description',
    studentCapKey: 'pricing.plans.growth.studentCap',
    featuresKey: 'pricing.plans.growth.features',
    monthlyBdt: 5500,
    yearlyMonthlyEquivalentBdt: 4400,
    popular: true,
  },
  {
    id: 'enterprise',
    nameKey: 'pricing.plans.enterprise.name',
    descriptionKey: 'pricing.plans.enterprise.description',
    studentCapKey: 'pricing.plans.enterprise.studentCap',
    featuresKey: 'pricing.plans.enterprise.features',
    monthlyBdt: null,
    yearlyMonthlyEquivalentBdt: null,
  },
]

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    id: 'students',
    labelKey: 'pricing.comparison.rows.students',
    starter: 'pricing.comparison.values.starterStudents',
    growth: 'pricing.comparison.values.growthStudents',
    enterprise: 'pricing.comparison.values.enterpriseStudents',
  },
  {
    id: 'portals',
    labelKey: 'pricing.comparison.rows.portals',
    starter: true,
    growth: true,
    enterprise: true,
  },
  {
    id: 'attendance',
    labelKey: 'pricing.comparison.rows.attendance',
    starter: false,
    growth: true,
    enterprise: true,
  },
  {
    id: 'mfs',
    labelKey: 'pricing.comparison.rows.mfs',
    starter: false,
    growth: true,
    enterprise: true,
  },
  {
    id: 'nctb',
    labelKey: 'pricing.comparison.rows.nctb',
    starter: true,
    growth: true,
    enterprise: true,
  },
  {
    id: 'payroll',
    labelKey: 'pricing.comparison.rows.payroll',
    starter: false,
    growth: true,
    enterprise: true,
  },
  {
    id: 'website',
    labelKey: 'pricing.comparison.rows.website',
    starter: false,
    growth: false,
    enterprise: true,
  },
  {
    id: 'mobileApp',
    labelKey: 'pricing.comparison.rows.mobileApp',
    starter: false,
    growth: false,
    enterprise: true,
  },
  {
    id: 'support',
    labelKey: 'pricing.comparison.rows.support',
    starter: 'pricing.comparison.values.starterSupport',
    growth: 'pricing.comparison.values.growthSupport',
    enterprise: 'pricing.comparison.values.enterpriseSupport',
  },
]
