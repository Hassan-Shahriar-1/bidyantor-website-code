export const CONTACT_CONFIG = {
  whatsappDigits: '8801700000000',
  phoneHref: 'tel:+8801700000000',
  email: 'hello@bidyantor.com',
  emailHref: 'mailto:hello@bidyantor.com',
} as const

export function buildWhatsappUrl(message?: string): string {
  const base = `https://wa.me/${CONTACT_CONFIG.whatsappDigits}`
  if (!message) {
    return base
  }
  return `${base}?text=${encodeURIComponent(message)}`
}

export const INSTITUTION_TYPE_OPTIONS = [
  { value: 'school', labelKey: 'contact.form.institutionTypes.school' },
  { value: 'college', labelKey: 'contact.form.institutionTypes.college' },
  { value: 'kindergarten', labelKey: 'contact.form.institutionTypes.kindergarten' },
  { value: 'madrasa', labelKey: 'contact.form.institutionTypes.madrasa' },
  { value: 'coaching', labelKey: 'contact.form.institutionTypes.coaching' },
] as const

export const STUDENT_RANGE_OPTIONS = [
  { value: 'under300', labelKey: 'contact.form.studentRanges.under300' },
  { value: '300to1200', labelKey: 'contact.form.studentRanges.300to1200' },
  { value: 'over1200', labelKey: 'contact.form.studentRanges.over1200' },
] as const

export const PLAN_SELECT_OPTIONS = [
  { value: 'starter', labelKey: 'contact.form.planOptions.starter' },
  { value: 'growth', labelKey: 'contact.form.planOptions.growth' },
  { value: 'enterprise', labelKey: 'contact.form.planOptions.enterprise' },
  { value: 'unsure', labelKey: 'contact.form.planOptions.unsure' },
] as const
