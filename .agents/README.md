# Bidyantor — School Management SaaS Website Agent Team

This folder contains the Antigravity agent set for building and maintaining the **Bidyantor** static informational & marketing website for our **School Management SaaS** platform in **Vue 3** (forward-compatible with Vue 3.5+ / Vue 4 Composition API conventions).

## Product Positioning & Design References

- **Product:** **Bidyantor** — an all-in-one cloud-based School Management SaaS for schools, colleges, kindergartens, madrasas, and coaching institutes (with strong Bangladesh market readiness).
- **Primary Visual & Structural Benchmark:** `https://www.eskooly.com/` — clean, modern corporate SaaS aesthetic, generous whitespace, crisp rounded cards, clear role-portal previews, scannable module grids, transparent pricing tiers, and direct calls to action.
- **Local Market Feature Benchmarks:** `https://school360.com.bd/`, `https://edufy.com.bd/`, `https://schoolmanagementbd.com/` — highlight capabilities valued by Bangladeshi institutions: online admission, digital fee collection (bKash, Nagad, Rocket, SSLCommerz), biometric/RFID attendance with automated SMS alerts, NCTB/board-aligned exam & result tabulation, digital notice board & class diary, staff payroll, and dedicated Admin/Teacher/Student/Parent portals & mobile access.
- **Design Tone & Restrained Motion Policy:**
  - Keep the overall website **simple, fast, clean, and uncluttered** — no heavy parallax, constant bouncing elements, or distracting scroll-jacking.
  - Reserve **subtle, purposeful animations** specifically for **feature showcases and interactive product previews** (e.g., animated feature preview tabs, smooth module step transitions, gentle card hover lift, light fade-in reveals on feature highlights) and strictly honor `prefers-reduced-motion`.

## Brand Identity & Color System (Derived from `src/assets/bidyantor-logo.png`)

- **Logo Asset:** `src/assets/bidyantor-logo.png` (rendered via reusable `BrandLogo.vue` with localized `alt` text and home navigation link).
- **Color Palette (Tailwind theme tokens):**
  - **Brand Navy (Headings, Wordmark, Footer, High-Contrast Text):** `#06204E`
  - **Primary SaaS Blue (Primary CTAs, Active Nav, Links, Highlights):** `#0070D0` (Hover: `#005BB0`, Soft Tint: `#EAF4FF`, Border Tint: `#C8E0F8`)
  - **Brand Leaf Green (Success, Feature Checkmarks, Growth Accents):** `#3AB500` for icons/badges/fills; use WCAG AA accessible `#238200` when rendered as text on white backgrounds
  - **Logo Module Accents (use sparingly for feature icon badges only to keep the UI clean):**
    - Sky Cyan: `#00A4F8` (Analytics & Reports)
    - Warm Amber: `#F5B000` (Academics & Results — use `#9A6700` for text on white)
    - Soft Violet: `#9646CF` (Attendance & Portals)
    - Fresh Green: `#3AB500` (Admissions, Library & Growth)
  - **Clean Neutrals:**
    - Page Canvas: `#FFFFFF`
    - Soft Section Surface: `#F7FAFC` / `#F1F5F9`
    - Borders & Dividers: `#E2E8F0`
    - Primary Body Text: `#0F172A`
    - Secondary Body Text: `#475569`
- **Typography:**
  - English (`en`): Clean modern sans-serif (e.g., `Plus Jakarta Sans` for headings, `Inter` for body)
  - Bangla (`bn`): Clean Bangla webfont (e.g., `Hind Siliguri` or `Noto Sans Bengali`) with generous line-height (`1.6–1.75`) so vowel signs and conjuncts (`juktakkhor`) never clip.

## Target Architecture & Standards

Every agent in this team enforces these mandatory rules:

1. **Static Informational SaaS Website Scope (No Live Admin / ERP Backend)**
   - Built strictly as a static, fast, SEO-friendly **SaaS informational & marketing website** for school principals, administrators, owners, and decision-makers evaluating Bidyantor.
   - **Out of scope / Forbidden:** Live school ERP admin panels, student/teacher login dashboards, backend CRUD APIs, database persistence, or payment gateway checkout flows.
   - Demo & contact inquiries work cleanly on a static deployment (client-side validated form with configurable static form endpoint/EmailJS/Formspree + direct WhatsApp, phone, and email CTAs).

2. **Technical Stack**
   - **Vue 3** (`<script setup lang="ts">`, Composition API, Vue 3.5+/Vue 4-ready patterns)
   - **Vite** + **TypeScript** (strict typing for routes, component props/emits, and static content data)
   - **Tailwind CSS** (configured with Bidyantor brand tokens & responsive mobile-first utilities)
   - **Vue Router (`vue-router`)** with lazy-loaded separated page components
   - **`vue-i18n`** for full English (`en`) and Bangla (`bn`) localization

3. **Routing (`vue-router`) — Separated Page Per Route**
   - Every major route maps to its own separated page component under `src/pages/` wrapped in a shared `src/layouts/MarketingLayout.vue` (sticky responsive header with `BrandLogo`, primary nav, `EN / বাংলা` switcher, primary "Request Demo" CTA, and clean multi-column footer):
     - `/` → `HomePage.vue` (Hero + Dashboard Preview, Trust/Stats Strip, Interactive Feature Showcase with subtle animation, Role Portals Preview [Admin/Teacher/Student/Parent], Bangladesh-Ready Highlights, Pricing Preview, FAQ Preview, Final Demo CTA)
     - `/features` → `FeaturesPage.vue` (Searchable/filterable full SaaS module catalog, animated interactive feature highlights, Bangladesh integrations: bKash/Nagad, SMS, Biometric, NCTB Results)
     - `/pricing` → `PricingPage.vue` (Billing cycle toggle, Tiered SaaS Pricing Cards, Plan Comparison Matrix, Pricing FAQ, Custom School Quote CTA)
     - `/contact` → `ContactPage.vue` (Request a Free Demo / Contact form with localized validation & confirmation feedback, direct WhatsApp/Phone/Email cards, office hours)
     - `/:pathMatch(.*)*` → `NotFoundPage.vue` (Localized 404 page with navigation back to Home)

4. **Reusable Components (`src/components/common/` & `src/components/sections/`)**
   - Shared UI building blocks live in `src/components/common/` and are reused across pages rather than duplicated:
     - `BrandLogo.vue` — Bidyantor logo from `src/assets/bidyantor-logo.png` with localized alt & home link
     - `AppButton.vue` — consistent button/router-link primitive (`primary`, `secondary`, `outline`, `ghost`, sizes, loading/icon support)
     - `LanguageSwitcher.vue` — persistent `EN / বাংলা` toggle updating `vue-i18n` and `<html lang="en|bn">`
     - `SectionHeader.vue` — reusable eyebrow badge, section heading, and lead description
     - `FeatureCard.vue` — clean SaaS module card with subtle icon badge and hover lift
     - `PricingCard.vue` — reusable SaaS plan tier card (price, billing period, highlighted popular badge, feature checklist, CTA)
     - `FaqAccordion.vue` — accessible expandable FAQ list with keyboard support
     - `FilterBar.vue` — lightweight search input + category filter chips (for `/features` or FAQ browsing)
     - `CtaBanner.vue` — reusable conversion callout banner ("Book a Free Demo" / WhatsApp)
     - `BaseModal.vue` — accessible modal (e.g., demo confirmation or feature preview) with focus trap and `Esc` dismiss
   - Page-level presentational sections live in `src/components/sections/` (e.g., `HeroSection.vue`, `StatsStrip.vue`, `FeatureShowcase.vue`, `PortalPreviewTabs.vue`, `ComparisonTable.vue`, `DemoRequestForm.vue`).

5. **Bilingual Localization (`en` & `bn`) with `vue-i18n`**
   - Synchronized locale dictionaries in `src/locales/en.json` and `src/locales/bn.json` with identical key schemas.
   - **Zero hardcoded UI text** in pages, components, navigation, form labels, validation messages, button text, meta/route titles, or ARIA labels.
   - Static structural metadata (IDs, icons, accent tokens, numeric plan pricing, category slugs) lives in typed `src/data/*.ts` files referencing translation keys — never raw localized strings.
   - Switching `EN` ↔ `বাংলা` persists in `localStorage`, updates `<html lang="en|bn">`, updates `document.title`, and switches font styling cleanly without layout breakage.

### Recommended Project Structure

```text
src/
├── assets/                 # bidyantor-logo.png, clean SVGs, product preview visuals
├── router/                 # vue-router config (lazy-loaded separated pages + localized titles)
├── layouts/                # MarketingLayout.vue (responsive navbar, LanguageSwitcher, footer)
├── pages/                  # HomePage.vue, FeaturesPage.vue, PricingPage.vue, ContactPage.vue, NotFoundPage.vue
├── components/
│   ├── common/             # BrandLogo, AppButton, LanguageSwitcher, SectionHeader, FeatureCard, PricingCard, FaqAccordion, FilterBar, CtaBanner, BaseModal
│   └── sections/           # HeroSection, StatsStrip, FeatureShowcase (subtle animations), PortalPreviewTabs, ComparisonTable, DemoRequestForm
├── composables/            # useLocale.ts, useFeatureFilter.ts, useDemoForm.ts, useReducedMotion.ts
├── data/                   # Typed static config: features.ts, pricing.ts, portals.ts, faqs.ts, contact.ts
├── locales/                # index.ts (vue-i18n setup), en.json, bn.json
└── styles/                 # Tailwind entry CSS, Bidyantor theme tokens, Bangla/English font rules
```

## How to Give a Feature Idea to the Agents

For any non-trivial page or section, give `frontend-orchestrator` a structured brief and let `ui-architect` produce a design doc in `plans/<feature-name>-design.md` before implementation starts.

### Preferred Input Format

```text
Build the Features & Modules page for the Bidyantor SaaS website.

Requirements:
- Dedicated route `/features` mapped to `src/pages/FeaturesPage.vue`
- Reuse `SectionHeader`, `FilterBar`, `FeatureCard`, and `CtaBanner` from `src/components/common/`
- Include an interactive `FeatureShowcase` section with subtle, reduced-motion-safe animations illustrating Attendance, Online Fees (bKash/Nagad), and Exam Results
- Allow filtering modules by category (Academic, Finance, Communication, Administration) and keyword search
- Full English (`en`) and Bangla (`bn`) localization via `vue-i18n`
- Responsive desktop and mobile layout aligned with Bidyantor brand colors

Constraints:
- Static informational SaaS website only (no live ERP dashboard or backend CRUD)
- Keep static module metadata in `src/data/features.ts` and all copy in `src/locales/en.json` & `src/locales/bn.json`
- Keep animations subtle and restricted to feature highlights; respect `prefers-reduced-motion`
- Add Vitest + Vue Test Utils tests for routing, filtering, interactive showcase, and `en`/`bn` parity

Non-goals:
- Live school login or admin dashboard
- Backend database or CMS integration
```

Then `ui-architect` creates:

- `plans/features-page-design.md`

and documents routes, reusable components, Bidyantor visual tokens, feature animation boundaries, `en`/`bn` keys, and state composables before coding begins.

## Required Design Level (`plans/<feature-name>-design.md`)

Every design doc must specify:

- **Route & Page layer (`vue-router`)**: route path, lazy-loaded separated page in `src/pages/`, localized route title key, and `MarketingLayout` composition
- **Reusable Common & Section Component layer**: exact reuse of `src/components/common/` primitives and composition of `src/components/sections/` blocks
- **Brand Visual & Motion Budget**: Bidyantor logo/palette usage, clean eSkooly-inspired visual hierarchy, and explicit scope of subtle feature-only animations + `prefers-reduced-motion` fallbacks
- **Localization layer (`en` / `bn`)**: translation key namespaces in `en.json` and `bn.json`, static data key mapping in `src/data/`, and Bangla/English layout resilience
- **Composable / Client State layer**: lightweight Vue composables (`useLocale`, filter/tab/billing-toggle state, static demo form state)
- **UX & Accessibility layer**: WCAG AA color contrast (especially green/amber accents), keyboard navigation for tabs/accordions/modals, mobile responsiveness, and localized ARIA labels

### Layer Ownership Rules

- **Pages (`src/pages/`)** own route integration, layout composition, and assembling sections
- **Common Components (`src/components/common/`)** own reusable UI primitives with zero page-specific business coupling
- **Section Components (`src/components/sections/`)** own focused marketing/informational presentation blocks (including subtle feature animations)
- **Composables (`src/composables/`)** own lightweight reactive client state (locale, filters, billing toggle, demo form validation/submission, reduced-motion)
- **Static Data (`src/data/`)** owns typed structural catalogs (feature IDs, icons, pricing numbers, portal tabs) linked to `vue-i18n` keys

## Process Flow

1. Send the page/feature brief to `frontend-orchestrator`
2. `ui-architect` creates `plans/<feature-name>-design.md`
3. `state-engineer` defines composable/data/i18n contracts and `frontend-engineer` implements the UI
4. `frontend-test-engineer` verifies routing, reusable components, `en`/`bn` parity, and interactions with Vitest
5. `accessibility-auditor` performs the final bilingual, contrast, motion, and a11y quality gate

## Team Members

- `frontend-orchestrator`
- `ui-architect`
- `frontend-engineer`
- `state-engineer`
- `frontend-test-engineer`
- `accessibility-auditor`
- `seo-agent`
