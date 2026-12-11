<script setup lang="ts">
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'
import AppButton from '@/components/common/AppButton.vue'
import AppIcon from '@/components/common/AppIcon.vue'
import BaseModal from '@/components/common/BaseModal.vue'
import { useDemoForm } from '@/composables/useDemoForm'
import {
  INSTITUTION_TYPE_OPTIONS,
  PLAN_SELECT_OPTIONS,
  STUDENT_RANGE_OPTIONS,
} from '@/data/contact'

const props = withDefaults(
  defineProps<{
    initialPlan?: string
  }>(),
  {
    initialPlan: 'growth',
  },
)

const { t } = useI18n()
const { form, errors, status, whatsappSummaryUrl, submit, resetForm } = useDemoForm(
  props.initialPlan,
)
const showSuccessModal = ref(false)

async function handleSubmit() {
  const ok = await submit()
  if (ok) {
    showSuccessModal.value = true
  }
}

function handleStartOver() {
  showSuccessModal.value = false
  resetForm()
}
</script>

<template>
  <div class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
    <h2 class="text-xl font-bold text-brand-navy sm:text-2xl">
      {{ t('contact.form.title') }}
    </h2>
    <p class="mt-1.5 text-sm text-slate-600">
      {{ t('contact.form.subtitle') }}
    </p>

    <div
      v-if="status === 'error'"
      role="alert"
      class="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      {{ t('contact.form.errorBanner') }}
    </div>

    <div
      v-if="status === 'success'"
      aria-live="polite"
      class="mt-5 rounded-xl border border-brand-green/30 bg-brand-green-soft p-5"
    >
      <div class="flex items-start gap-3">
        <span
          class="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-green text-white"
        >
          <AppIcon name="check" :size="16" />
        </span>
        <div>
          <h3 class="text-base font-bold text-brand-navy">
            {{ t('contact.form.successTitle') }}
          </h3>
          <p class="mt-1 text-sm text-slate-700">
            {{
              t('contact.form.successBody', {
                name: form.contactName,
                institution: form.institutionName,
              })
            }}
          </p>
          <div class="mt-4 flex flex-wrap gap-3">
            <AppButton :href="whatsappSummaryUrl" target="_blank" variant="primary" size="sm">
              <AppIcon name="whatsapp" :size="16" />
              {{ t('contact.form.successWhatsappCta') }}
            </AppButton>
            <AppButton variant="outline" size="sm" @click="handleStartOver">
              {{ t('contact.form.submitAnother') }}
            </AppButton>
          </div>
        </div>
      </div>
    </div>

    <form v-else class="mt-6 space-y-5" novalidate @submit.prevent="handleSubmit">
      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="demo-institution" class="block text-sm font-semibold text-brand-navy">
            {{ t('contact.form.institutionName') }}
            <span class="text-red-600" :aria-label="t('common.required')">*</span>
          </label>
          <input
            id="demo-institution"
            v-model="form.institutionName"
            type="text"
            required
            :placeholder="t('contact.form.institutionPlaceholder')"
            :aria-invalid="Boolean(errors.institutionName)"
            :aria-describedby="errors.institutionName ? 'error-institution' : undefined"
            class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            :class="errors.institutionName ? 'border-red-400 bg-red-50/40' : 'border-slate-300'"
          />
          <p v-if="errors.institutionName" id="error-institution" class="mt-1 text-xs text-red-600">
            {{ t(errors.institutionName) }}
          </p>
        </div>

        <div>
          <label for="demo-name" class="block text-sm font-semibold text-brand-navy">
            {{ t('contact.form.contactName') }}
            <span class="text-red-600" :aria-label="t('common.required')">*</span>
          </label>
          <input
            id="demo-name"
            v-model="form.contactName"
            type="text"
            required
            :placeholder="t('contact.form.contactPlaceholder')"
            :aria-invalid="Boolean(errors.contactName)"
            :aria-describedby="errors.contactName ? 'error-name' : undefined"
            class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            :class="errors.contactName ? 'border-red-400 bg-red-50/40' : 'border-slate-300'"
          />
          <p v-if="errors.contactName" id="error-name" class="mt-1 text-xs text-red-600">
            {{ t(errors.contactName) }}
          </p>
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-2">
        <div>
          <label for="demo-phone" class="block text-sm font-semibold text-brand-navy">
            {{ t('contact.form.phone') }}
            <span class="text-red-600" :aria-label="t('common.required')">*</span>
          </label>
          <input
            id="demo-phone"
            v-model="form.phone"
            type="tel"
            required
            :placeholder="t('contact.form.phonePlaceholder')"
            :aria-invalid="Boolean(errors.phone)"
            :aria-describedby="errors.phone ? 'error-phone' : undefined"
            class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            :class="errors.phone ? 'border-red-400 bg-red-50/40' : 'border-slate-300'"
          />
          <p v-if="errors.phone" id="error-phone" class="mt-1 text-xs text-red-600">
            {{ t(errors.phone) }}
          </p>
        </div>

        <div>
          <label for="demo-email" class="block text-sm font-semibold text-brand-navy">
            {{ t('contact.form.email') }}
          </label>
          <input
            id="demo-email"
            v-model="form.email"
            type="email"
            :placeholder="t('contact.form.emailPlaceholder')"
            :aria-invalid="Boolean(errors.email)"
            :aria-describedby="errors.email ? 'error-email' : undefined"
            class="mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
            :class="errors.email ? 'border-red-400 bg-red-50/40' : 'border-slate-300'"
          />
          <p v-if="errors.email" id="error-email" class="mt-1 text-xs text-red-600">
            {{ t(errors.email) }}
          </p>
        </div>
      </div>

      <div class="grid gap-5 sm:grid-cols-3">
        <div>
          <label for="demo-type" class="block text-sm font-semibold text-brand-navy">
            {{ t('contact.form.institutionType') }}
          </label>
          <select
            id="demo-type"
            v-model="form.institutionType"
            class="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
          >
            <option
              v-for="opt in INSTITUTION_TYPE_OPTIONS"
              :key="opt.value"
              :value="opt.value"
            >
              {{ t(opt.labelKey) }}
            </option>
          </select>
        </div>

        <div>
          <label for="demo-students" class="block text-sm font-semibold text-brand-navy">
            {{ t('contact.form.studentCount') }}
          </label>
          <select
            id="demo-students"
            v-model="form.studentCount"
            class="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
          >
            <option
              v-for="opt in STUDENT_RANGE_OPTIONS"
              :key="opt.value"
              :value="opt.value"
            >
              {{ t(opt.labelKey) }}
            </option>
          </select>
        </div>

        <div>
          <label for="demo-plan" class="block text-sm font-semibold text-brand-navy">
            {{ t('contact.form.preferredPlan') }}
          </label>
          <select
            id="demo-plan"
            v-model="form.preferredPlan"
            class="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
          >
            <option v-for="opt in PLAN_SELECT_OPTIONS" :key="opt.value" :value="opt.value">
              {{ t(opt.labelKey) }}
            </option>
          </select>
        </div>
      </div>

      <div>
        <label for="demo-message" class="block text-sm font-semibold text-brand-navy">
          {{ t('contact.form.message') }}
        </label>
        <textarea
          id="demo-message"
          v-model="form.message"
          rows="3"
          :placeholder="t('contact.form.messagePlaceholder')"
          class="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/20 focus:outline-none"
        />
      </div>

      <AppButton
        type="submit"
        variant="primary"
        size="lg"
        block
        :disabled="status === 'submitting'"
      >
        {{ status === 'submitting' ? t('contact.form.submitting') : t('contact.form.submit') }}
      </AppButton>
    </form>

    <BaseModal
      :open="showSuccessModal"
      :title="t('contact.form.successTitle')"
      @close="showSuccessModal = false"
    >
      <p class="text-sm leading-relaxed text-slate-600">
        {{
          t('contact.form.successBody', {
            name: form.contactName,
            institution: form.institutionName,
          })
        }}
      </p>
      <div class="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <AppButton :href="whatsappSummaryUrl" target="_blank" variant="primary" block>
          <AppIcon name="whatsapp" :size="16" />
          {{ t('contact.form.successWhatsappCta') }}
        </AppButton>
        <AppButton variant="outline" block @click="showSuccessModal = false">
          {{ t('common.closeModal') }}
        </AppButton>
      </div>
    </BaseModal>
  </div>
</template>
