# Theming System - Quick Start

## ⚠️ CRITICAL RULES

**Never break these rules:**

1. ❌ **NEVER white text on white background** → Always use dark text on light backgrounds
2. ❌ **NEVER black/dark text on colored backgrounds** → Always use white text on gradients/colors

**See `DESIGN-RULES.md` for complete guidelines.**

---

## 🎯 What It Does

Automatically switches components to "dark mode" (white backgrounds with dark text) when placed on colored or gradient backgrounds. This ensures perfect contrast and readability without manual styling.

## 🚀 Quick Start

### 1. Import the Section component

```tsx
import { Section, Card, Button } from '@/components/primitives';
```

### 2. Wrap your content

```tsx
// On white background - components use dark text
<Section className="bg-white py-32">
  <Card>Dark text on white card</Card>
</Section>

// On gradient background - components automatically switch to white cards
<Section variant="gradient-brand" className="py-32">
  <h2 className="text-white">White text for section title</h2>
  <Card>Dark text on white card (automatic)</Card>
</Section>
```

## 📦 What Was Built

### 1. Theme Context (`contexts/ThemeContext.tsx`)
- React context for theme state
- `useTheme()` hook for accessing theme
- `ThemeProvider` component for wrapping content

### 2. Section Component (`components/primitives/Section.tsx`)
- Smart wrapper that auto-detects background color
- Automatically applies correct theme
- Variants: `default`, `gradient-brand`, `gradient-nutrition`, `gradient-sports`, `colored`

### 3. CSS Theme Variables (`app/globals.css`)
- `[data-theme="dark"]` selector
- Semantic color tokens that swap automatically
- Background, text, border, and shadow variables

### 4. Documentation
- `THEMING-SYSTEM.md` - Complete guide
- `THEMING-EXAMPLES.tsx` - Copy-paste examples
- This README - Quick reference

## 🎨 Available Variants

```tsx
<Section variant="default">            {/* Light theme */}
<Section variant="gradient-brand">     {/* Orange gradient + dark theme */}
<Section variant="gradient-nutrition"> {/* Green gradient + dark theme */}
<Section variant="gradient-sports">    {/* Grey gradient + dark theme */}
<Section variant="colored">            {/* Custom color + dark theme */}
```

## 💡 Key Concept

**Light Theme (default):**
- White/light backgrounds
- Dark text
- Standard for most content

**Dark Theme (on colored backgrounds):**
- White cards/components
- Dark text on white cards
- White text for section headers
- Automatic on gradient/colored sections

## 🔑 Semantic Color Tokens

Always use these for automatic theme adaptation:

```css
/* Backgrounds */
var(--color-bg-primary)      /* Main background */
var(--color-bg-card)          /* Card backgrounds */

/* Text */
var(--color-text-primary)     /* Main text */
var(--color-text-secondary)   /* Secondary text */

/* Borders */
var(--color-border-subtle)    /* Subtle borders */
```

## 📝 Common Patterns

### Pattern 1: Hero Section with Gradient

```tsx
<Section variant="gradient-brand" className="py-40 relative overflow-hidden">
  <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
    <h1 className="text-white type-hero mb-6">Hero Title</h1>
    <Button variant="secondary" size="xl">
      White Button (automatic)
    </Button>
  </div>
</Section>
```

### Pattern 2: Pricing Cards on Colored Background

```tsx
<Section variant="gradient-nutrition" className="py-32">
  <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
    <h2 className="text-white text-center mb-12">Pricing</h2>

    <div className="grid grid-cols-3 gap-8">
      {/* Cards automatically have white backgrounds */}
      <Card variant="floating">
        <h3 className="text-[var(--color-text-primary)]">Basic</h3>
        <p className="text-[var(--color-text-secondary)]">$99/mo</p>
      </Card>
    </div>
  </div>
</Section>
```

### Pattern 3: Regular Content Section

```tsx
<Section className="bg-white py-32">
  <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
    <h2 className="text-[var(--color-text-primary)]">Features</h2>
    <Card>Normal card styling</Card>
  </div>
</Section>
```

## ⚙️ How It Works

1. **Section component** detects if it has a gradient/colored variant
2. If yes, wraps content in `<ThemeProvider theme="dark">`
3. This adds `data-theme="dark"` attribute to the wrapper
4. CSS automatically swaps color tokens:
   - `--color-bg-card` → White
   - `--color-text-primary` → Dark
   - Borders, shadows adjust accordingly

## 🎯 Best Practices

✅ **DO:**
- Use `Section` component for all content sections
- Use semantic color tokens (`var(--color-text-primary)`)
- Use `text-white` for section titles on gradients
- Use `variant` prop to specify background type

❌ **DON'T:**
- Hardcode colors (`text-gray-900`)
- Skip the Section wrapper on gradient backgrounds
- Mix data-theme attributes manually
- Override semantic tokens with fixed colors

## 🔧 Troubleshooting

### Components not switching to white backgrounds?
→ Use `Section` component with proper `variant`

### Text not readable on colored backgrounds?
→ Use `text-white` className for section headers

### Cards not getting proper styling?
→ Ensure you're using semantic color tokens like `text-[var(--color-text-primary)]`

## 📚 Full Documentation

- See `THEMING-SYSTEM.md` for complete guide
- See `THEMING-EXAMPLES.tsx` for copy-paste examples
- Use existing pages as reference (home, training, nutrition pages already use gradients)

## 🚀 Next Steps

1. Review `THEMING-SYSTEM.md` for detailed documentation
2. Check `THEMING-EXAMPLES.tsx` for practical examples
3. Start using `<Section variant="...">` in your pages
4. Replace hardcoded colors with semantic tokens
