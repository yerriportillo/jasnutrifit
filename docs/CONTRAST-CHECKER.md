# Contrast Rules Checker Script

Automated linting tool to enforce design system contrast rules across all TypeScript/TSX files.

## Purpose

Prevents the two critical design violations:
1. ❌ White text on white backgrounds (invisible text)
2. ❌ Dark text on colored/gradient backgrounds (poor contrast)

## Usage

### Check for violations (without modifying files)
```bash
npm run check:contrast
```

### Auto-fix violations
```bash
npm run fix:contrast
```

## What It Checks

### 1. Plain Section Tags with Colored Backgrounds
**Violation:**
```tsx
<section className="bg-[var(--color-brand-primary)] text-white">
  {/* Should use Section component */}
</section>
```

**Fix:**
```tsx
<Section variant="colored" className="bg-[var(--color-brand-primary)]">
  <h2 className="text-white">Title</h2>
  {/* Content */}
</Section>
```

**Auto-fixable:** No (requires manual conversion to Section component)

---

### 2. Dark Text on Gradient Sections
**Violation:**
```tsx
<Section variant="gradient-brand">
  <h2 className="text-[var(--color-text-primary)]">
    {/* Dark text on orange gradient - BAD */}
  </h2>
</Section>
```

**Fix:**
```tsx
<Section variant="gradient-brand">
  <h2 className="text-white">
    {/* White text on orange gradient - GOOD */}
  </h2>
</Section>
```

**Auto-fixable:** Yes

---

### 3. White Text on Light Backgrounds
**Violation:**
```tsx
<div className="bg-white">
  <p className="text-white">
    {/* Invisible text! */}
  </p>
</div>
```

**Fix:**
```tsx
<div className="bg-white">
  <p className="text-[var(--color-text-primary)]">
    {/* Dark text on white - readable */}
  </p>
</div>
```

**Auto-fixable:** Yes

---

## Script Output

### Success
```
🎨 Checking contrast rules...

Found 33 files to check

🔍 Contrast Rules Check Results

================================

✅ No violations found! All contrast rules are followed.
```

### Violations Found
```
🔍 Contrast Rules Check Results

================================

❌ Found 3 violation(s):


📄 app/[locale]/about/page.tsx
────────────────────────────────────────────────────────────

Line 147: PLAIN_SECTION_WITH_GRADIENT
  Message: Using <section> tag with gradient. Should use <Section variant="..."> component.
  Element: <section>
  Current: bg-[var(--color-brand-primary)] text-white
  Fix:     Manual fix required


💡 Run with --fix to automatically fix violations
```

## Violation Types

| Type | Description | Auto-fixable |
|------|-------------|--------------|
| `PLAIN_SECTION_WITH_GRADIENT` | Plain `<section>` tag with colored background should use `<Section>` component | No |
| `DARK_TEXT_ON_COLORED` | Dark text directly on gradient section (should be white) | Yes |
| `WHITE_TEXT_ON_LIGHT` | White text on white/light background (invisible) | Yes |

## Integration with CI/CD

Add to your pre-commit hook or CI pipeline:

```bash
# .github/workflows/ci.yml
- name: Check contrast rules
  run: npm run check:contrast
```

Or in `package.json`:
```json
{
  "scripts": {
    "precommit": "npm run check:contrast"
  }
}
```

## Detected Patterns

### Light Backgrounds
- `bg-white`
- `bg-[var(--color-bg-primary)]`
- `bg-[var(--color-bg-secondary)]`

### Colored Backgrounds
- `gradient-brand`
- `gradient-nutrition`
- `gradient-sports`
- `bg-[var(--color-brand-primary)]`
- `bg-blue-*`
- `bg-orange-*`
- `bg-green-*`
- etc.

### Dark Text
- `text-gray-*`
- `text-black`
- `text-[var(--color-text-primary)]`
- `text-[var(--color-text-secondary)]`
- `text-slate-*`

### White Text
- `text-white`

## Script Location

`scripts/check-contrast-rules.mjs`

## Limitations

1. **Manual fixes required** for converting plain `<section>` tags to `<Section>` components
2. **Approximate detection** for text inside Card components (skips checking these)
3. **String-based matching** - may miss dynamically generated classNames

## Troubleshooting

### "No violations found" but I see a contrast issue

The script may not detect:
- Inline styles
- Dynamically generated classNames
- CSS classes not in the pattern list

Add patterns to the script if needed.

### False positives

If the script flags valid code, you can:
1. Update the pattern matching in `check-contrast-rules.mjs`
2. Refactor to use the Section component (recommended)

## Examples

### Before (Violations)
```tsx
// About page
<section className="bg-[var(--color-brand-primary)] text-white">
  <h2>Join Our Community</h2>
</section>
```

### After (Fixed)
```tsx
// About page
<Section variant="colored" className="bg-[var(--color-brand-primary)]">
  <h2 className="text-white">Join Our Community</h2>
</Section>
```

## Related Documentation

- [DESIGN-RULES.md](./DESIGN-RULES.md) - Complete design rules
- [THEMING-SYSTEM.md](./THEMING-SYSTEM.md) - Theming guide
- [THEMING-EXAMPLES.tsx](./THEMING-EXAMPLES.tsx) - Code examples

## Summary

**Always run `npm run check:contrast` before committing code to ensure all contrast rules are followed.**
