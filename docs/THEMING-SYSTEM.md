# Theming System Guide

## ⚠️ CRITICAL CONTRAST RULES

**NEVER violate these rules:**

### Rule 1: Never White Text on White Background
❌ `<div className="bg-white"><p className="text-white">Text</p></div>`
✅ `<div className="bg-white"><p className="text-[var(--color-text-primary)]">Text</p></div>`

### Rule 2: Never Dark Text on Colored Backgrounds
❌ `<div className="gradient-brand"><p className="text-gray-900">Text</p></div>`
✅ `<div className="gradient-brand"><p className="text-white">Text</p></div>`

**📖 See `DESIGN-RULES.md` for complete guidelines and visual examples.**

---

## Overview

The theming system automatically switches components to "dark mode" (white backgrounds with dark text) when placed on colored or gradient backgrounds. This ensures optimal contrast and readability.

## How It Works

### 1. Theme Detection
- **Light Theme (default)**: Dark text on white backgrounds
- **Dark Theme**: White components with dark text on colored backgrounds

### 2. Color Token System

The system uses CSS custom properties that automatically swap based on the `data-theme` attribute:

```css
/* Light theme (default) */
--color-bg-primary: #FFFFFF;
--color-text-primary: #0A0A0A;

/* Dark theme (colored backgrounds) */
[data-theme="dark"] {
  --color-bg-primary: #FFFFFF;  /* Cards stay white */
  --color-text-primary: #0A0A0A; /* Text stays dark */
}
```

## Usage

### Method 1: Section Component (Recommended)

Use the `Section` component to automatically handle theming:

```tsx
import { Section } from '@/components/primitives';

// Default section (light theme)
<Section>
  <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-32">
    <h2>Content with dark text on white background</h2>
  </div>
</Section>

// Gradient section (dark theme - components auto-switch to white)
<Section variant="gradient-brand" className="relative overflow-hidden film-grain">
  <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-32">
    {/* Cards and components will automatically have white backgrounds */}
    <Card>This card will have a white background</Card>
  </div>
</Section>
```

### Available Section Variants

- `default` - Light theme (white background)
- `gradient-brand` - Orange gradient with dark theme
- `gradient-nutrition` - Green gradient with dark theme
- `gradient-sports` - Grey gradient with dark theme
- `colored` - Custom colored background with dark theme

### Method 2: ThemeProvider (Manual Control)

For more control, use the `ThemeProvider` directly:

```tsx
import { ThemeProvider } from '@/components/primitives';

<ThemeProvider theme="dark">
  <div className="bg-blue-500 p-8">
    {/* Components will use dark theme (white backgrounds) */}
    <Card>White card with dark text</Card>
  </div>
</ThemeProvider>
```

### Method 3: Direct Data Attribute

Apply theme manually via data attribute:

```tsx
<div data-theme="dark" className="gradient-brand">
  <Card>White card</Card>
</div>
```

## Examples

### Example 1: Hero Section with Gradient

```tsx
import { Section, Button, ScrollReveal } from '@/components/primitives';

<Section variant="gradient-brand" className="text-white relative overflow-hidden film-grain">
  <div className="absolute inset-0 hero-gradient-brand" />

  <div className="relative z-10 max-w-7xl mx-auto px-[var(--space-gutter)] py-40">
    <ScrollReveal>
      <h1 className="type-hero text-white mb-6">
        Transform Your Body
      </h1>
      <p className="text-xl text-white/90 mb-12">
        Join our community today
      </p>

      {/* Button will have white background automatically */}
      <Button variant="secondary" size="xl">
        Get Started
      </Button>
    </ScrollReveal>
  </div>
</Section>
```

### Example 2: Pricing Section on Colored Background

```tsx
<Section variant="gradient-nutrition" className="py-32">
  <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
    <h2 className="type-headline text-white text-center mb-16">
      Choose Your Plan
    </h2>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {plans.map((plan) => (
        {/* Cards automatically have white background in dark theme */}
        <Card key={plan.id} variant="floating">
          <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-4">
            {plan.name}
          </h3>
          <p className="text-[var(--color-text-secondary)]">
            {plan.description}
          </p>
          <Button variant="primary" fullWidth>
            Select Plan
          </Button>
        </Card>
      ))}
    </div>
  </div>
</Section>
```

### Example 3: Mixed Light/Dark Sections

```tsx
{/* Light section */}
<Section className="bg-[var(--color-bg-primary)] py-32">
  <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
    {/* Dark text on white background */}
    <h2 className="type-headline text-[var(--color-text-primary)]">
      Our Features
    </h2>
  </div>
</Section>

{/* Dark section */}
<Section variant="gradient-brand" className="py-32">
  <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
    {/* White text on gradient, white cards inside */}
    <h2 className="type-headline text-white">
      Special Offer
    </h2>
    <Card>
      {/* This card is white with dark text */}
      <p className="text-[var(--color-text-primary)]">Card content</p>
    </Card>
  </div>
</Section>
```

## Component Behavior in Dark Theme

When `data-theme="dark"` is applied:

### Cards
- Background: White (`#FFFFFF`)
- Text: Dark (`var(--color-text-primary)`)
- Borders: Subtle dark borders
- Shadows: Standard elevation shadows

### Buttons
- Primary buttons: Keep brand colors
- Secondary buttons: White background with brand text
- Outline buttons: Dark borders

### Text
- `var(--color-text-primary)`: Dark gray
- `var(--color-text-secondary)`: Medium gray
- `var(--color-text-inverse)`: White (for gradient sections)

## Best Practices

1. **Use Section component** for automatic theme management
2. **Use semantic color tokens** instead of hardcoded colors
3. **Test contrast** on both light and dark themes
4. **Use `text-white`** for section headers on gradient backgrounds
5. **Let cards use semantic tokens** for automatic adaptation

## Semantic Color Tokens Reference

Always use these tokens for automatic theme adaptation:

```css
/* Backgrounds */
--color-bg-primary       /* Main background */
--color-bg-secondary     /* Secondary background */
--color-bg-card          /* Card backgrounds */

/* Text */
--color-text-primary     /* Primary text */
--color-text-secondary   /* Secondary text */
--color-text-inverse     /* Inverse text (white) */

/* Borders */
--color-border-subtle    /* Subtle borders */
--color-border-light     /* Light borders */
```

## Migration Guide

### Before (Manual Theming)
```tsx
<section className="gradient-brand text-white py-32">
  <div className="bg-white rounded-lg p-8">
    <h3 className="text-gray-900">Title</h3>
  </div>
</section>
```

### After (Automatic Theming)
```tsx
<Section variant="gradient-brand" className="py-32">
  <Card>
    <h3 className="text-[var(--color-text-primary)]">Title</h3>
  </Card>
</Section>
```

## Troubleshooting

### Issue: Components not switching to white backgrounds

**Solution**: Make sure you're using the `Section` component with the appropriate variant:
```tsx
<Section variant="gradient-brand">  {/* Not just className */}
```

### Issue: Text not readable on colored backgrounds

**Solution**: Use `text-white` for main text on gradient sections:
```tsx
<Section variant="gradient-brand">
  <h2 className="text-white">Readable text</h2>
  <Card>
    {/* Card content uses semantic tokens automatically */}
    <p className="text-[var(--color-text-primary)]">Card text</p>
  </Card>
</Section>
```

### Issue: Borders not visible

**Solution**: Ensure you're using semantic border tokens:
```tsx
<div className="border border-[var(--color-border-subtle)]">
```

## Advanced: Custom Themes

You can create custom theme variants by extending the Section component:

```tsx
<Section variant="colored" className="bg-blue-600 py-32">
  {/* Components will use dark theme */}
</Section>
```

Or use ThemeProvider for complete control:

```tsx
<div className="bg-purple-500 p-8">
  <ThemeProvider theme="dark">
    {/* All child components use dark theme */}
    <Card>White card</Card>
    <Button>Button with proper contrast</Button>
  </ThemeProvider>
</div>
```
