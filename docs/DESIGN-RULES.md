# Design System Rules

## Critical Contrast Rules

### Rule 1: Never White Text on White Background
❌ **NEVER DO THIS:**
```tsx
<div className="bg-white">
  <p className="text-white">Text</p>  {/* INVISIBLE */}
</div>
```

✅ **CORRECT:**
```tsx
<div className="bg-white">
  <p className="text-[var(--color-text-primary)]">Text</p>  {/* Dark text on white */}
</div>
```

### Rule 2: Never Black/Dark Text on Colored Backgrounds
❌ **NEVER DO THIS:**
```tsx
<div className="bg-[var(--color-brand-primary)]">  {/* Orange background */}
  <p className="text-[var(--color-text-primary)]">Text</p>  {/* Dark text - BAD CONTRAST */}
</div>
```

✅ **CORRECT:**
```tsx
<div className="bg-[var(--color-brand-primary)]">  {/* Orange background */}
  <p className="text-white">Text</p>  {/* White text - GOOD CONTRAST */}
</div>
```

## Theming Pattern Reference

### Pattern 1: Light Sections (White/Light Backgrounds)
```tsx
<Section className="bg-white py-32">
  <h2 className="text-[var(--color-text-primary)]">Dark text</h2>
  <p className="text-[var(--color-text-secondary)]">Dark text</p>

  <Card>
    {/* Cards use semantic tokens - automatically dark text */}
    <p className="text-[var(--color-text-primary)]">Dark text on white card</p>
  </Card>
</Section>
```

**Rules:**
- ✅ Background: White or light (`bg-white`, `bg-[var(--color-bg-primary)]`)
- ✅ Section text: Dark (`text-[var(--color-text-primary)]`)
- ✅ Card backgrounds: White/light
- ✅ Card text: Dark semantic tokens

### Pattern 2: Gradient/Colored Sections
```tsx
<Section variant="gradient-brand" className="py-32">
  {/* Section-level content uses WHITE text */}
  <h2 className="text-white">Section title</h2>
  <p className="text-white/90">Section description</p>

  {/* Cards automatically get WHITE backgrounds with DARK text */}
  <Card>
    <h3 className="text-[var(--color-text-primary)]">Card title (dark)</h3>
    <p className="text-[var(--color-text-secondary)]">Card text (dark)</p>
  </Card>
</Section>
```

**Rules:**
- ✅ Background: Gradient or solid color (`gradient-brand`, `bg-blue-600`)
- ✅ Section text: White (`text-white`)
- ✅ Card backgrounds: White (automatic via theming system)
- ✅ Card text: Dark semantic tokens (automatic via theming system)

## Quick Reference Matrix

| Background Type | Section Text Color | Card Background | Card Text Color |
|----------------|-------------------|-----------------|-----------------|
| White/Light | Dark | White/Light | Dark |
| Gradient/Color | **White** | **White** | **Dark** |

## Common Mistakes to Avoid

### ❌ Mistake 1: Dark text on gradient sections
```tsx
<Section variant="gradient-brand">
  <h2 className="text-[var(--color-text-primary)]">BAD - invisible!</h2>
</Section>
```

### ✅ Fix: Use white text
```tsx
<Section variant="gradient-brand">
  <h2 className="text-white">GOOD - visible!</h2>
</Section>
```

### ❌ Mistake 2: White text on white sections
```tsx
<Section className="bg-white">
  <h2 className="text-white">BAD - invisible!</h2>
</Section>
```

### ✅ Fix: Use dark text
```tsx
<Section className="bg-white">
  <h2 className="text-[var(--color-text-primary)]">GOOD - visible!</h2>
</Section>
```

### ❌ Mistake 3: Manually styling cards on colored backgrounds
```tsx
<Section variant="gradient-brand">
  <Card className="bg-transparent text-white">
    BAD - hard to read, no contrast
  </Card>
</Section>
```

### ✅ Fix: Let the theming system handle it
```tsx
<Section variant="gradient-brand">
  <Card>
    {/* Automatically gets white background */}
    <p className="text-[var(--color-text-primary)]">GOOD - white card, dark text</p>
  </Card>
</Section>
```

## Enforcement Checklist

Before merging any PR, verify:

- [ ] No white text on white/light backgrounds
- [ ] No dark text on colored/gradient backgrounds
- [ ] Section headers on gradients use `text-white`
- [ ] Cards use semantic color tokens (`var(--color-text-primary)`)
- [ ] Gradient sections use `<Section variant="...">` component
- [ ] Light sections use semantic tokens for text

## Visual Examples

### ✅ CORRECT: Light Section
```
┌─────────────────────────────────────┐
│ WHITE BACKGROUND                    │
│                                     │
│ ████ DARK TEXT (readable)           │
│                                     │
│ ┌─────────────────────────────┐   │
│ │ WHITE CARD                  │   │
│ │ ████ DARK TEXT (readable)   │   │
│ └─────────────────────────────┘   │
└─────────────────────────────────────┘
```

### ✅ CORRECT: Gradient Section
```
┌─────────────────────────────────────┐
│ 🟧 ORANGE GRADIENT BACKGROUND       │
│                                     │
│ ░░░░ WHITE TEXT (readable)          │
│                                     │
│ ┌─────────────────────────────┐   │
│ │ WHITE CARD                  │   │
│ │ ████ DARK TEXT (readable)   │   │
│ └─────────────────────────────┘   │
└─────────────────────────────────────┘
```

### ❌ WRONG: Dark text on gradient
```
┌─────────────────────────────────────┐
│ 🟧 ORANGE GRADIENT BACKGROUND       │
│                                     │
│ ████ DARK TEXT (INVISIBLE!)         │
│                                     │
└─────────────────────────────────────┘
```

### ❌ WRONG: White text on white
```
┌─────────────────────────────────────┐
│ WHITE BACKGROUND                    │
│                                     │
│ ░░░░ WHITE TEXT (INVISIBLE!)        │
│                                     │
└─────────────────────────────────────┘
```

## Accessibility

These rules ensure WCAG AA compliance for text contrast:
- Dark text on white: ~21:1 contrast ratio ✅
- White text on brand orange: ~4.5:1+ contrast ratio ✅
- Dark text on orange: ~2:1 contrast ratio ❌ (fails WCAG)
- White text on white: 1:1 contrast ratio ❌ (invisible)

## Summary

**Golden Rule:**
> Match the background. Light background = dark text. Dark/colored background = white text. Always use white cards on colored backgrounds.
