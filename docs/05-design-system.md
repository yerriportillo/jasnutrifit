# 05 — Design System

The visual system is intentionally hot, energetic, and unmistakably *physical* — it borrows directly from the gym's interior (saturated orange flooring, flag wall, raw equipment) rather than the cool blue-and-white palette of corporate fitness chains. That choice is itself a research-driven decision: it differentiates the brand from Orange Theory and other generic competitors and reinforces the "authentic neighborhood gym" trust signal that emerged from user interviews.

---

## Brand

**Logo:** `JAS NUTRI-FIT` with tagline `HEALTH FIRST`

- "JAS" — slate gray, condensed sans-serif
- "NUTRI-FIT" — vivid orange, bold condensed sans-serif
- Tagline "HEALTH FIRST" — small caps, gray

A simplified mark (a stylized lifter silhouette inside a square) is used as the favicon and app icon.

## Color Palette

| Role | Color | Approximate hex | Where it's used |
|---|---|---|---|
| Primary brand | Vivid orange | `~#E55A1F` | Headers, CTAs, accents, logo |
| Secondary brand | Slate gray | `~#4A4A4A` | Logo wordmark "JAS", body text contrast |
| Foreground / text | Near-black | `~#1A1A1A` | Body copy, headings on light backgrounds |
| Background — light | White / off-white | `#FFFFFF` / `~#F8F8F8` | Page background |
| Background — emphasis | Orange | `~#E55A1F` | Top bar, footer, highlight blocks |
| Background — dark | Black / near-black | `~#0F0F0F` | Sign-up buttons, banner overlays |
| Accent — highlight on dark | White | `#FFFFFF` | Text on orange or black blocks |
| Card backgrounds | Light gray | `~#E8E8E8` | Pricing card placeholder fills |

> Color values are visual approximations from the comps — the source-of-truth tokens live in the Figma file.

## Typography

- **Display / Hero headings:** Large bold sans-serif (e.g., `Inter`, `Manrope`, or similar), often paired with an *italic* word for emphasis — e.g., *"We're a **Community** built on movement"*, *"Everyday **Nutrition**. Made Easy."*, *"Real **journeys**. Stronger Together."*
- **Section headings:** Medium-weight italic sans-serif, often underlined with a short colored bar
- **Body copy:** Regular weight sans-serif, generous line height for readability in both English and Spanish (Spanish copy runs ~15–20% longer than English on average)
- **Microcopy / labels:** All caps, tracked-out for navigation and tabs

### Typographic patterns

- Mixed-weight headlines where one or two key words are italicized to create visual rhythm — this is a consistent brand voice device.
- Phrase-pair structure on hero sections: bold statement → softer subhead.
- Spanish copy and English copy use the same type family and weights — no second-class typography for the Spanish version.

## Iconography

Custom square icon system in orange with white silhouettes. Each icon is enclosed in a rounded square, used consistently across pages:

| Icon | Meaning |
|---|---|
| Stick figure with raised arms | Training / community |
| Family / group | Programs |
| Person at desk | Careers |
| Heart with EKG line | Nutrition / health |
| Speech bubble pair | Reviews / customer chat |
| Clock | Hours / scheduling |
| Map pin | Location |
| Map | Directions |
| Phone receiver | Call us |
| Envelope | Message us |

The icons are deliberately bold and silhouette-based — they render at small sizes (mobile nav) and stay legible without color dependency.

## Imagery System

Three categories of imagery, used in defined patterns:

1. **Action photography** — members training, often mid-rep. Strong use of the orange gym floor as a recurring visual anchor.
2. **Portrait photography** — trainers and team in posed shots inside the gym (against the flag wall or equipment). Each trainer headshot gets a name + role + quote treatment.
3. **The flag wall** — a horizontal banner of national flags from members' countries of origin. This recurs as section dividers, banner overlays, and full-bleed background blocks. It functions as the brand's primary visual shorthand for "this is a multicultural gym."

Stock photography is deliberately absent — a direct response to the research finding that users have an "allergic reaction" to corporate-polish stock imagery.

## Layout Patterns

### Page chrome

- **Top bar (orange)** — Language selector ("English") on the left, search field centered
- **Main header (white)** — Logo on the left, primary nav (Training, Nutrition, About, Careers, Contact) plus "Log in" and "Sign up" CTAs on the right
- **Footer (orange)** — Multi-column link grid (Training, Nutrition, About, Careers, Contact, Account) plus the brand mark and social icons (Instagram, Facebook, YouTube, LinkedIn)

### Section structures

- **Hero block** — Full-width image with overlaid headline and CTA
- **Two-column intro** — Image + text card pair
- **Card grid** — 3 or 4 equal-width cards for trainers, jobs, programs, pricing tiers
- **Pricing card** — Card with header (price), bulleted list, primary CTA button
- **CTA banner** — Orange or photo-overlaid block with single bold headline and one button
- **Info cluster** — 3-up grid for Hours / Location / Contact with icon + content card

### CTA hierarchy

| Level | Treatment | Where it appears |
|---|---|---|
| Primary | Solid orange button, white text | Hero, signup, "Apply Today" |
| Secondary | Solid black button, white text | Inline "Explore" or "Learn more" |
| Tertiary | Text link with arrow `→` | Section sub-CTAs ("All Training →", "More Details →") |

## Components

| Component | Purpose | Variants |
|---|---|---|
| Header / Top bar | Global navigation | Logged-out, logged-in |
| Footer | Site map + social | Single |
| Trainer card | Image + name + role + quote | Default, with badge |
| Job card | Title + experience + description + Apply CTA | Default |
| Pricing card | Tier title + price + bullet list + CTA | 3-month, 5-month, 12-month, session, per, week, month, book |
| Program tile | Image + program name + short description + "Learn more" | Group, Personal, Sports, Kids, Five Week |
| Review card | Quote + stars + member name + date | Default |
| FAQ row | Question + expand chevron | Collapsed, expanded |
| Info card | Icon + heading + content | Location, Hours, Call, Message |
| Form input | Underline-style text input | Default, with eye toggle (password) |

## Accessibility considerations

- High-contrast orange-on-white and white-on-orange combinations — checked against WCAG AA for the body text use cases
- Icon + label pairing throughout (icons never carry meaning alone)
- Language toggle in the persistent top bar, not buried
- Form labels float above inputs rather than relying on placeholder-only patterns

## Voice and Tone

Bilingual, but never "translated-feeling." Phrases like *"Real journeys. Real feedback. Real results."* lead with energy; supporting copy is warm and concrete. Calls to action are short and active: *Apply Today*, *Get Directions*, *Send Us a Message*, *Explore Our Gym Space*.
