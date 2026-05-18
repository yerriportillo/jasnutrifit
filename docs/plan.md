# Build Plan — JAS Nutri-Fit Website

This plan turns the eight case study docs into an actionable build sequence. It commits to a single aesthetic direction, picks a stack, defines the design tokens precisely enough that two developers could implement them consistently, and orders the work by user value rather than by page count.

## At a glance

- **Aesthetic direction:** *Editorial Neighborhood Gym* — magazine-grade typography meets raw, saturated gym energy. Italic emphasis as the dominant brand voice device. Asymmetric, image-led layouts. Hot orange + deep black + authentic community photography. No corporate polish, no stock imagery, no generic gradient backgrounds.
- **Stack:** Next.js 15 (App Router) · Tailwind CSS v4 · Motion (Framer) · next-intl for i18n · Sanity (CMS) · Vercel
- **Phasing:** 5 phases over an estimated 6–8 weeks of build, with the conversion-critical pages (Home, Sign Up, Contact) shipping first
- **Bilingual:** First-class English and Spanish, surfaced from the persistent top bar — *not* a separate Spanish microsite
- **North star metric:** Instagram → signup conversion rate (this is the problem stated in `01-project-overview.md`)

---

## 1. Aesthetic Direction

> The current Figma comps already lean editorial — italic words inside bold sans-serif headlines, large image blocks, orange-on-white accents. The build *extends* that voice with more typographic personality, more deliberate asymmetry, and atmospheric backgrounds that feel like the gym, not like a SaaS landing page.

### Commitments

1. **Type-led pages.** Headlines do the work. Photos support, never dominate every section.
2. **Italic is the brand's exclamation point.** Every page has at least one phrase where one or two italicized words carry the emotional weight (`We're a *Community*`, `Real *journeys*`). This pattern is locked in and used systematically.
3. **Asymmetric grids.** No three-column-feature-card section without a reason. Sections break the grid intentionally — image bleeds, offset cards, diagonal flow.
4. **Texture, not gradients.** Subtle film grain overlay on hero sections. Flag-wall photography as full-bleed dividers. Orange used at saturation, not in transparent washes.
5. **Motion that earns attention.** Page-load reveal with staggered entrance. Marquee-style flag wall on idle. Hover states on trainer cards that lift and reveal a country-of-origin badge. No scroll-jacking, no parallax for parallax's sake.

### What we *don't* do

- No Inter, Roboto, Arial, or system fonts
- No purple/blue gradients (the dominant AI cliché)
- No round-everything border-radius treatment
- No stock photography of any kind (per research finding #2)
- No "Lorem ipsum" placeholder content in shipped code — bilingual copy ships from CMS

---

## 2. Technology Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15** (App Router) | SSR for SEO on marketing pages, route groups make the bilingual structure clean, server actions handle the contact form |
| Styling | **Tailwind CSS v4** + CSS custom properties | Tokens live in CSS vars, Tailwind utilities for layout. v4 is faster and lets us define theme tokens in CSS directly |
| Type | **Fraunces** (display + italic emphasis) + **Archivo** (body + UI) | Fraunces has a variable italic axis with serious character — perfect for the brand's italic-emphasis voice. Archivo (variable) handles body, UI, and high-energy condensed headlines |
| Motion | **Motion** (framer-motion successor) | Page transitions, stagger reveals, layout animations |
| i18n | **next-intl** | Translates routes (`/training` ↔ `/entrenamiento`), works with App Router, lets us toggle on a single URL |
| Forms | **React Hook Form + Zod** | Type-safe validation, accessible error states |
| CMS | **Sanity** | Marketing team needs to edit trainers, jobs, reviews, prices without a deploy. Studio runs at `/studio` |
| Images | **Next/Image** + **Sanity asset pipeline** | AVIF/WebP, responsive sizes, no client work needed |
| Email/notifications | **Resend** | Contact form notifications |
| Analytics | **Vercel Analytics + PostHog** | PostHog for the Instagram → signup funnel measurement |
| Hosting | **Vercel** | Edge runtime for i18n routing, preview deploys per PR |

### Folder structure

```
/app
  /[locale]                    # 'en' | 'es'
    /(marketing)
      /page.tsx                # Home
      /training/page.tsx
      /nutrition/page.tsx
      /about/page.tsx
      /careers/page.tsx
      /contact/page.tsx
    /(conversion)
      /signup/page.tsx
      /login/page.tsx
    /(member)                  # Phase 4
      /dashboard/page.tsx
      /schedule/page.tsx
      /agenda/page.tsx
  /api
    /contact/route.ts
    /lead/route.ts             # WhatsApp/SMS lead handoff
/components
  /primitives                  # Button, Input, Card, Badge
  /sections                    # Hero, TrainerGrid, PricingTiers, FlagDivider
  /marketing                   # Page-composed sections
/lib
  /i18n.ts
  /sanity.ts
/messages
  /en.json
  /es.json
/sanity                        # Schema definitions
```

---

## 3. Design Tokens

These ship as CSS custom properties on `:root` (in `app/globals.css`) and are exposed as Tailwind theme tokens via `@theme` in v4.

### Color

```css
:root {
  /* Brand */
  --jnf-orange-50:  #FFF1E8;
  --jnf-orange-100: #FFD9BD;
  --jnf-orange-300: #FF9759;
  --jnf-orange-500: #E55A1F;   /* PRIMARY — matches Figma comps */
  --jnf-orange-600: #C84B17;
  --jnf-orange-800: #7A2E0E;

  /* Neutrals */
  --jnf-ink:        #0F0F0F;   /* Headings, text on light */
  --jnf-graphite:   #4A4A4A;   /* "JAS" in logo, secondary text */
  --jnf-stone:      #8A8A8A;
  --jnf-paper:      #FAFAF7;   /* Page background — warmer than pure white */
  --jnf-bone:       #F1EFEA;
  --jnf-white:      #FFFFFF;

  /* Semantic */
  --jnf-success:    #2F7D3B;
  --jnf-warning:    #E5A11F;
  --jnf-error:      #C8341F;

  /* Surface */
  --jnf-surface-floor: #E55A1F;  /* The gym floor orange */
  --jnf-surface-dark:  #0F0F0F;
}
```

### Typography

```css
:root {
  --font-display: 'Fraunces', 'Times New Roman', serif;
  --font-body:    'Archivo', system-ui, sans-serif;

  /* Type scale — modular, 1.25 ratio at desktop */
  --text-xs:   0.75rem;   /* 12 */
  --text-sm:   0.875rem;  /* 14 */
  --text-base: 1rem;      /* 16 */
  --text-lg:   1.125rem;  /* 18 */
  --text-xl:   1.375rem;  /* 22 */
  --text-2xl:  1.75rem;   /* 28 */
  --text-3xl:  2.25rem;   /* 36 */
  --text-4xl:  3rem;      /* 48 */
  --text-5xl:  4rem;      /* 64 */
  --text-6xl:  5.5rem;    /* 88 — hero only */

  /* Tracking */
  --tracking-tight: -0.02em;
  --tracking-wide:  0.08em;
}
```

**Pairing rule:** Sans display (Archivo Black, variable weight 900) for the *neutral* part of a headline + Fraunces italic variable for the *emphasized word*. This is the brand's voice device made systematic.

Example: `<h1>We're a <em>Community</em> built on movement.</h1>`
- `h1` → `font-family: var(--font-body); font-weight: 900;`
- `em` inside `h1` → `font-family: var(--font-display); font-style: italic; font-weight: 500;`

### Spacing scale

Tailwind defaults are fine; we add three brand-specific values for editorial breathing room:

```css
:root {
  --space-section: clamp(4rem, 8vw, 8rem);   /* between major sections */
  --space-gutter:  clamp(1rem, 4vw, 2.5rem); /* edge padding */
  --space-stack:   1.25rem;                   /* between vertically stacked text */
}
```

### Shadow & elevation

```css
:root {
  --shadow-sm:  0 1px 2px 0 rgb(15 15 15 / 0.06);
  --shadow-md:  0 4px 16px -2px rgb(15 15 15 / 0.08);
  --shadow-lg:  0 24px 48px -12px rgb(15 15 15 / 0.18);
  --shadow-orange-glow: 0 8px 32px -8px rgb(229 90 31 / 0.45);  /* CTA hover */
}
```

### Motion

```css
:root {
  --ease-out-expo:    cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-back: cubic-bezier(0.68, -0.55, 0.265, 1.55);
  --dur-fast:   180ms;
  --dur-base:   320ms;
  --dur-slow:   640ms;
  --dur-reveal: 900ms;  /* page-load staggered reveal */
}
```

---

## 4. Routes

| Locale-agnostic route | English | Spanish |
|---|---|---|
| `/` | `/en` | `/es` |
| Training | `/en/training` | `/es/entrenamiento` |
| Nutrition | `/en/nutrition` | `/es/nutricion` |
| About | `/en/about` | `/es/nosotros` |
| Careers | `/en/careers` | `/es/empleo` |
| Contact | `/en/contact` | `/es/contacto` |
| Sign up | `/en/signup` | `/es/registro` |
| Member dash *(Phase 4)* | `/en/dashboard` | `/es/panel` |

URLs are translated, not just content — this is part of the cultural authenticity finding. Spanish speakers see Spanish in the address bar.

---

## 5. Component System

Built bottom-up. Phase 0 ships the primitives; sections compose them.

### Primitives (built first)

| Component | Variants | Notes |
|---|---|---|
| `Button` | primary (orange), secondary (black), ghost (text + arrow) | All three have an icon slot; hover triggers a 4px lift and the orange-glow shadow |
| `Input` | text, email, phone, password, textarea | Underline style from the Figma comps, floating label, error state |
| `Card` | default, elevated, photo-overlay, pricing | Polymorphic — accepts an `as` prop |
| `Badge` | country-flag, language, role | Flags use ISO codes; render via `@formatjs/intl-displaynames` for accessibility |
| `Link` | inline, arrow, icon | Animated arrow on hover (`→` slides 4px) |
| `Icon` | size-12 / 16 / 24 / 48 | Square orange tile + white silhouette variant for the brand icon system |

### Sections (composed from primitives)

| Section | Used on |
|---|---|
| `Header` (with language toggle, search, nav) | All pages |
| `Footer` (multi-column links + social) | All pages |
| `Hero` (variants: photo-overlay, split, type-led) | All pages, varies per page |
| `FlagWallDivider` (full-bleed photo strip) | Home, Careers, Contact |
| `TrainerCard` + `TrainerGrid` | Home, About |
| `JobCard` + `JobGrid` | Careers, Home (preview) |
| `PricingTier` + `PricingRow` | Training, Nutrition, Sign Up |
| `ProgramTile` + `ProgramRow` | Training, Sign Up |
| `ReviewCard` + `ReviewCarousel` | Home |
| `InfoCluster` (location + hours + call/message) | Home, Contact |
| `FAQ` (accordion) | Contact |
| `ContactForm` + `SignupForm` | Contact, Sign Up |
| `WhatsAppFloatingButton` | All marketing pages — research finding #1 |

---

## 6. Build Phases

### Phase 0 — Foundation (Week 1)

**Goal:** ship nothing user-facing, but unblock everything else.

- [ ] Repo + Vercel project + Sanity project provisioned
- [ ] Fraunces and Archivo loaded via `next/font` (self-hosted, no FOUT)
- [ ] `globals.css` with all design tokens above
- [ ] Tailwind v4 theme config pointing at the CSS vars
- [ ] All eight primitives built with Storybook for review
- [ ] Header + Footer shipped, language toggle wired (even with English-only translations to start)
- [ ] Sanity schemas for: `Trainer`, `Job`, `Program`, `PricingTier`, `Review`, `FAQ`
- [ ] CI checks: TypeScript, ESLint, Lighthouse on PRs

**Definition of done:** A developer can build any page on the design system without writing new primitives.

### Phase 1 — Marketing pages (Weeks 2–3)

**Goal:** ship the four pages that close the Instagram → consideration → conversion gap identified in the user journey.

Order matters — Home first (highest traffic), Contact second (lowest friction lead), About third (trust signal), Careers last (recruitment is secondary to member conversion).

- [ ] **Home** — hero, 3-up training, nutrition card, gym section, info cluster, reviews, careers preview, flag wall, partner logos
  - Page-load reveal: hero italic word fades + slides in 200ms after the rest
  - Trainer cards lift on hover and reveal language badge
- [ ] **Contact** — info cluster with bilingual microcopy ("Llame o envíe un mensaje de texto"), Get in Touch form, FAQ accordion
  - WhatsApp CTA gets primary visual weight, phone secondary, form tertiary (per research finding #1)
- [ ] **About** — community hero, gym space split block, Meet the Trainers grid with country-of-origin flag badges, Meet the Team, Manager + Leader full cards, Owner profile
- [ ] **Careers** — Join the Team hero, Open Positions 4-up over flag wall background, What we are looking for detail cards, Contact CTA banner

**Definition of done:** Marketing pages live, Lighthouse ≥ 95 on each, bilingual stubs in place for Phase 3.

### Phase 2 — Conversion flows (Week 4)

**Goal:** the actual revenue-generating pages.

- [ ] **Training** — hero, monthly pricing 3-up, program detail 3-up, banner, other programs (Kids Camp, Five Week), video block, nutrition teaser
  - Pricing is *visible above the fold*, no gated "Call for pricing" pattern (research finding #5)
- [ ] **Nutrition** — hero, customized meal plans pricing 3-up, INBody + Supplements 2-up, JAS Nutri-Fit Shop, Training teaser
- [ ] **Sign Up** — getting started hero, Create An Account form, Select a Program with Training and Nutrition tiers, Terms checkbox, Create Account CTA
  - Phone is required, email is optional — aligning with WhatsApp-first behavior
  - Form state persists in `sessionStorage` so users who scroll to compare programs don't lose data
- [ ] Server actions for `submitContact` and `submitSignup`, both triggering Resend notifications

**Definition of done:** A user can sign up end-to-end. Lighthouse ≥ 95 on conversion pages. Form submission tracked in PostHog.

### Phase 3 — Bilingual experience (Week 5)

**Goal:** Spanish is first-class, not a translated afterthought.

- [ ] All copy moved to `/messages/en.json` and `/messages/es.json`
- [ ] Translated URLs working (`/training` ↔ `/entrenamiento`)
- [ ] Language toggle in the top bar persists choice in cookies + remembers per session
- [ ] Hreflang tags + canonical URLs per locale
- [ ] Spanish translations reviewed by a native speaker, *not* machine-translated
- [ ] Trainer badges show country flag + "Speaks English & Spanish" label (research finding #2)
- [ ] Form labels, validation messages, success states all translated
- [ ] Date and time formats locale-aware (Spanish uses 24h preference in some regions; respect user setting)

**Definition of done:** A monolingual Spanish speaker can complete a signup without ever seeing English.

### Phase 4 — Member app foundation (Weeks 6–7)

**Goal:** Address the usability test findings in a logged-in dashboard. This is the web-app surface that will eventually become the mobile app.

Per `07-usability-testing.md`, the highest-priority findings drive this phase:

- [ ] **Dashboard (`/dashboard`)** — Less is more. Welcome by name (top), today's plan + class status (dominant module), secondary modules below the fold
- [ ] **Schedule (`/schedule`)** — Dual format: list + calendar grid, toggleable. Booking confirmation toast immediately, persistent status badge on the calendar event
- [ ] **Agenda (`/agenda`)** — Aggregates calendar bookings + workout results + meal plan adherence (the "cross-feature aggregation" finding)
- [ ] **Profile (`/profile`)** — accessible from a persistent nav slot (research finding: nav was missing this)
- [ ] Auth via Clerk or NextAuth — magic link + WhatsApp OTP if feasible
- [ ] Calendar persistence via Sanity or Supabase Postgres — decision needed (see open questions)

**Definition of done:** A member can log in, schedule a class, see the booking on their calendar, and check it off in Agenda.

### Phase 5 — Launch (Week 8)

- [ ] Cross-browser QA on Safari iOS, Chrome Android, desktop Safari/Chrome/Firefox
- [ ] Real device test (not just emulators) on iPhone SE (smallest viewport that matters) and a recent Android
- [ ] Accessibility audit: axe-core clean, screen reader pass on Sign Up and Contact flows
- [ ] Lighthouse: ≥ 95 across all four pillars on each page
- [ ] CMS handoff: walkthrough video for the marketing team
- [ ] Analytics dashboards live in PostHog: Instagram referral → signup conversion funnel, language toggle usage, WhatsApp CTA clicks
- [ ] DNS cutover from existing site
- [ ] Post-launch usability test (5–8 users, split 1st gen / 2nd gen) to validate the "Respeto vs. Hype" pattern hypothesis

---

## 7. Motion Principles

The skill calls for motion that *earns* attention. Three rules:

1. **One orchestrated page-load reveal per page**, not scattered micro-animations. The hero italic word arrives last, after the rest of the hero has settled — making the brand voice device the punctuation mark.
2. **Hover states must reveal information.** Trainer cards lift and show a language/country badge. Pricing cards lift and reveal included features. Ghost hover states (color shift only) are forbidden.
3. **Reduce-motion respected absolutely.** `prefers-reduced-motion: reduce` disables every transition longer than 100ms.

```tsx
// Example: hero word reveal pattern
<motion.h1
  initial="hidden"
  animate="visible"
  transition={{ staggerChildren: 0.08, delayChildren: 0.2 }}
>
  <motion.span variants={fadeUp}>We're a </motion.span>
  <motion.em
    variants={italicReveal}
    transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.45 }}
  >
    Community
  </motion.em>
  <motion.span variants={fadeUp}> built on movement.</motion.span>
</motion.h1>
```

---

## 8. Bilingual implementation notes

The single most important non-obvious detail: **Spanish is shorter on average than English in marketing copy but longer in form labels**. Hero headlines may shrink ("Tu Próximo Paso Empieza Aquí" vs. "Your Next Step Starts Here"); form labels grow ("Confirm password" vs. "Confirma la contraseña"). Layouts must handle both. Test every screen in both locales before merging.

Other locked decisions:

- Language toggle is **always visible** in the persistent top bar, never buried in footer
- A user who arrives via a Spanish URL stays in Spanish across navigation (no English fallbacks)
- The `<html lang>` attribute updates per locale (screen-reader requirement)
- The flag in the language toggle is the globe icon, not a country flag — because Spanish is shared across countries and choosing one flag would exclude others. This is from the research finding about cultural representation.

---

## 9. Accessibility

| Requirement | How |
|---|---|
| Color contrast | Orange on white passes AA for headings (large text) but borderline for body — body copy is `--jnf-ink` on `--jnf-paper`, not orange |
| Focus visible | Custom focus ring: 2px solid `--jnf-orange-500` with 4px offset, always visible (no `:focus { outline: none }`) |
| Keyboard nav | Skip-to-content link, logical tab order, no keyboard traps in modals |
| Screen readers | Icons that convey meaning have `aria-label`, decorative icons are `aria-hidden` |
| Forms | Every input has a visible label; errors are announced via `aria-live` regions |
| Motion | `prefers-reduced-motion: reduce` disables transforms and opacity transitions longer than 100ms |
| Language | `<html lang="es">` vs `<html lang="en">` per locale |

---

## 10. Performance budget

| Metric | Target |
|---|---|
| LCP | < 2.0s on 4G |
| INP | < 200ms |
| CLS | < 0.05 |
| JS bundle (route segment) | < 80kb gzipped |
| Image weight | Hero AVIF < 120kb, card thumbnails < 40kb |

Tactics: `next/image` with explicit `sizes`, fonts subset to Latin + Latin-Ext (covers Spanish accents), no client-side state libraries (React Server Components handle data), Sanity content cached at the edge.

---

## 11. Open questions and decisions needed

| Question | Owner | Default if not decided |
|---|---|---|
| Member app data store — Sanity or Supabase Postgres? | Engineering | Supabase (auth + Postgres in one), Sanity for marketing content only |
| Real WhatsApp Business API integration vs. `wa.me` deep links? | Product | Start with `wa.me` deep links (zero infra); upgrade to Business API in Phase 4+ |
| Booking system — build custom or integrate Mindbody/Mariana Tek? | Owner | Build custom on Supabase — keeps cultural localization possible |
| Payment processor for memberships? | Owner + accounting | Stripe Checkout in test mode for Phase 2; pick production processor before Phase 5 |
| Newsletter / email collection? | Marketing | Skip — WhatsApp-first lead capture per research |
| Reviews source — manual via CMS, or pull from Google Reviews? | Marketing | Manual via Sanity initially; Google sync in Phase 5 if maintenance burden is real |

---

## 12. Definition of done — site-wide

A page is done when:

1. It matches the Figma comp at 1440px, 1024px, 768px, and 375px breakpoints
2. It passes Lighthouse ≥ 95 on Performance, Accessibility, Best Practices, SEO
3. It works in both English and Spanish, with translations reviewed by a native speaker
4. It works keyboard-only and with VoiceOver / NVDA
5. It has at least one page-load reveal animation and respects `prefers-reduced-motion`
6. All content sourced from Sanity, no hardcoded strings outside of system labels
7. Forms submit successfully, error states render correctly, success states are accessible
8. Analytics events fire for the conversion-critical interactions (signup start, signup complete, WhatsApp CTA click, language toggle)

---

## Closing note

The single design decision that will make or break this build is the *commitment to italic emphasis as the brand voice*. Done well, it threads through every page and creates an unmistakable identity. Done lazily — italicizing random words, or worse, dropping it entirely — it collapses into another generic gym site. Treat it as a hard constraint, not a stylistic preference.

Everything else in this plan is debatable. That one isn't.
