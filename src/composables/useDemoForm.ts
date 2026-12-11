import { computed, reactive, ref } from 'vue'
import { buildWhatsappUrl } from '@/data/contact'

export interface DemoFormValues {
  institutionName: string
  contactName: string
  phone: string
  email: string
  institutionType: string
  studentCount: string
  preferredPlan: string
  message: string
}

export type DemoFormErrors = Partial<Record<keyof DemoFormValues, string>>
export type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PHONE_PATTERN = /^[+\d][\d\s-]{7,17}$/

export function useDemoForm(initialPlan = 'growth') {
  const form = reactive<DemoFormValues>({
    institutionName: '',
    contactName: '',
    phone: '',
    email: '',
    institutionType: 'school',
    studentCount: '300to1200',
    preferredPlan: ['starter', 'growth', 'enterprise', 'unsure'].includes(initialPlan)
      ? initialPlan
      : 'growth',
    message: '',
  })

  const errors = ref<DemoFormErrors>({})
  const status = ref<SubmissionStatus>('idle')

  function validate(): boolean {
    const nextErrors: DemoFormErrors = {}

    if (!form.institutionName.trim()) {
      nextErrors.institutionName = 'contact.form.errors.institutionRequired'
    }
    if (!form.contactName.trim()) {
      nextErrors.contactName = 'contact.form.errors.nameRequired'
    }
    if (!PHONE_PATTERN.test(form.phone.trim())) {
      nextErrors.phone = 'contact.form.errors.phoneRequired'
    }
    if (form.email.trim() && !EMAIL_PATTERN.test(form.email.trim())) {
      nextErrors.email = 'contact.form.errors.emailInvalid'
    }

    errors.value = nextErrors
    return Object.keys(nextErrors).length === 0
  }

  const whatsappSummaryUrl = computed(() => {
    const lines = [
      'Hello Bidyantor Team, I would like to book a free demo.',
      form.institutionName ? `Institution: ${form.institutionName.trim()}` : '',
      form.contactName ? `Name: ${form.contactName.trim()}` : '',
      form.phone ? `Phone: ${form.phone.trim()}` : '',
      `Type: ${form.institutionType}`,
      `Students: ${form.studentCount}`,
      `Plan: ${form.preferredPlan}`,
      form.message ? `Notes: ${form.message.trim()}` : '',
    ].filter(Boolean)

    return buildWhatsappUrl(lines.join('\n'))
  })

  async function submit(): Promise<boolean> {
    if (status.value === 'submitting') return false
    if (!validate()) return false

    status.value = 'submitting'
    const endpoint = import.meta.env.VITE_DEMO_FORM_ENDPOINT as string | undefined

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({ ...form }),
        })
        if (!res.ok) {
          throw new Error(`Submission failed with status ${res.status}`)
        }
      } else {
        // Static-site mode: confirm immediately without requiring a custom backend
        await new Promise((resolve) => setTimeout(resolve, 250))
      }
      status.value = 'success'
      return true
    } catch {
      status.value = 'error'
      return false
    }
  }

  function resetForm() {
    form.institutionName = ''
    form.contactName = ''
    form.phone = ''
    form.email = ''
    form.message = ''
    errors.value = {}
    status.value = 'idle'
  }

  return {
    form,
    errors,
    status,
    whatsappSummaryUrl,
    validate,
    submit,
    resetForm,
  }
}
