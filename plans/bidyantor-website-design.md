# Bidyantor — School Management SaaS Informational Website Design

## 1. Summary
Bidyantor is a static informational & marketing website built in **Vue 3 + TypeScript + Tailwind CSS + Vue Router + `vue-i18n` (`en` & `bn`)** for our School Management SaaS platform. Inspired by `eskooly.com`'s clean, modern SaaS layout and tailored for Bangladeshi educational institutions (schools, colleges, madrasas, kindergartens, and coaching centers), the site presents Bidyantor's modules, role-based portals, transparent pricing tiers, and demo booking flow clearly across desktop and mobile.

## 2. Route & Separated Page Mapping (`vue-router`)
All routes are lazy-loaded and wrapped inside `src/layouts/MarketingLayout.vue` (sticky header with `BrandLogo`, primary nav, `LanguageSwitcher`, "Book a Demo" CTA, mobile drawer, and dark navy footer):

| Path | Route Name | Separated Page Component | Localized Title Key |
| :--- | :--- | :--- | :--- |
| `/` | `home` | `src/pages/HomePage.vue` | `meta.titles.home` |
| `/features` | `features` | `src/pages/FeaturesPage.vue` | `meta.titles.features` |
| `/pricing` | `pricing` | `src/pages/PricingPage.vue` | `meta.titles.pricing` |
| `/contact` | `contact` | `src/pages/ContactPage.vue` | `meta.titles.contact` |
| `/:pathMatch(.*)*` | `not-found` | `src/pages/NotFoundPage.vue` | `meta.titles.notFound` |

## 3. Reusable Common & Section Component Composition
- **Common Primitives (`src/components/common/`):**
  - `AppIcon.vue` — Clean SVG icons for SaaS modules, checkmarks, social/contact actions, and navigation.
  - `BrandLogo.vue` — Renders `src/assets/bidyantor-logo.png` with localized `alt` text and router link to `/`.
  - `AppButton.vue` — Supports `primary`, `secondary`, `outline`, `ghost`, and `navy` variants with native `<button>`, `<RouterLink>`, or `<a>` rendering.
  - `LanguageSwitcher.vue` — Persistent `EN / বাংলা` toggle updating `vue-i18n`, `localStorage`, `<html lang>`, and document title.
  - `SectionHeader.vue` — Consistent eyebrow pill, heading, and subtitle alignment.
  - `FeatureCard.vue` — Rounded white card with Bidyantor module accent icon badge and subtle hover elevation.
  - `PricingCard.vue` — Plan name, badge, monthly/yearly price, feature checklist with Leaf Green check icons, and CTA linking to `/contact?plan=<id>`.
  - `FaqAccordion.vue` — Accessible button-triggered expandable FAQ items with `aria-expanded` and `aria-controls`.
  - `FilterBar.vue` — Debounced search input with clear action + keyboard-accessible category chips for `/features`.
  - `CtaBanner.vue` — Clean Brand Navy / Primary Blue callout banner driving demo requests and WhatsApp contact.
  - `BaseModal.vue` — Accessible dialog with `role="dialog"`, `aria-modal="true"`, `Esc` close, backdrop dismiss, and focus restoration.
- **Section Components (`src/components/sections/`):**
  - `HeroSection.vue` — Clean split hero with Bidyantor value proposition, dual CTAs, trust highlights, and static-data-driven Bidyantor Dashboard Preview card.
  - `StatsStrip.vue` — Four concise SaaS impact metrics on a crisp neutral band.
  - `FeatureShowcase.vue` — Interactive animated feature highlight showcase (Attendance & SMS, Digital Fees via bKash/Nagad, NCTB Exam Results, Online Admission) with manual tab switching, pause/play toggle, and subtle product UI transitions.
  - `PortalPreviewTabs.vue` — Accessible `tablist` showcasing Admin, Teacher, Student, and Parent portals (inspired by eSkooly's multi-role showcase).
  - `ComparisonTable.vue` — Responsive feature comparison matrix across pricing tiers on `/pricing`.
  - `DemoRequestForm.vue` — Client-side validated static demo booking form (pre-selecting `plan` from route query) with confirmation modal/state and direct WhatsApp, phone, and email channels.

## 4. Brand Visual System & Restrained Motion Budget
- **Palette Tokens (from `src/assets/bidyantor-logo.png`):**
  - Brand Navy `#06204E`, Primary Blue `#0070D0` (`#005BB0` hover, `#EAF4FF` tint), Leaf Green `#3AB500` (`#238200` text on white), Module Accents `#00A4F8` (`#0369A1` text), `#F5B000` (`#9A6700` text), `#9646CF` (`#7E22CE` text), Neutrals `#FFFFFF`, `#F7FAFC`, `#E2E8F0`, `#0F172A`, `#475569`.
- **Motion Budget (Simple Overall, Subtle Animations on Features Only):**
  - Hero, navigation, stats, pricing tables, contact form, and footer remain calm and static (only standard subtle hover color/shadow transitions).
  - Purposeful animations are concentrated on `FeatureShowcase.vue` (smooth Vue `<Transition>` cross-fade/slide between feature UI previews, animated progress bar/attendance pulse indicator, interactive step switching) and `PortalPreviewTabs.vue` (clean panel transition) plus subtle hover elevation on `FeatureCard.vue`.
  - All animations respect `prefers-reduced-motion: reduce` via Tailwind `motion-reduce:` utilities and `useReducedMotion()`.

## 5. Localization (`en` & `bn`) & Static Data Contracts
- `src/locales/en.json` and `src/locales/bn.json` contain 100% of user-facing strings with strict key parity.
- `src/data/*.ts` (`features.ts`, `pricing.ts`, `portals.ts`, `faqs.ts`, `contact.ts`) hold typed structural metadata referencing `vue-i18n` keys only.
- Bangla mode sets `<html lang="bn">` and switches the base font stack to `Hind Siliguri` with comfortable line-height (`1.65`) to prevent clipping of vowel signs and conjuncts (`juktakkhor`).

## 6. Composable Contracts (`src/composables/`)
- `useLocale.ts`: Manages `'en' | 'bn'`, `localStorage` persistence, `<html lang>`, and localized document titles.
- `useFeatureFilter.ts`: Reactive category & keyword filtering synced with `/features` query parameters.
- `useDemoForm.ts`: Typed validation returning `vue-i18n` error keys, submission lifecycle (`idle | submitting | success | error`), configurable static form endpoint (`VITE_DEMO_FORM_ENDPOINT`), and WhatsApp prefilled message builder.
- `useReducedMotion.ts`: Tracks `(prefers-reduced-motion: reduce)` safely in browser & test environments.

## 7. Out of Scope
- Live school ERP admin panel, authenticated student/teacher portals, backend databases, or online payment checkout gateways.
