'use client';

import { Section, Card, Button, ScrollReveal } from '@/components/primitives';
import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';

export default function ThemeTestPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <Header />
      <div className="h-24" />

      <main className="flex-1">
        {/* Test 1: Light Section */}
        <Section className="bg-white py-24">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
            <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-8">
              Light Section Test (White Background)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card variant="floating">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Floating Card
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  This card should have subtle background with dark text.
                </p>
                <Button variant="primary" fullWidth>Primary Button</Button>
              </Card>

              <Card variant="bezel">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Bezel Card
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  Secondary background with dark text.
                </p>
                <Button variant="secondary" fullWidth>Secondary Button</Button>
              </Card>

              <Card variant="default">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Default Card
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  Standard card with dark text.
                </p>
                <Button variant="outline" fullWidth>Outline Button</Button>
              </Card>
            </div>

            <div className="flex gap-4 flex-wrap">
              <Button variant="primary" size="lg">Primary Large</Button>
              <Button variant="secondary" size="lg">Secondary Large</Button>
              <Button variant="outline" size="lg">Outline Large</Button>
              <Button variant="ghost" size="lg">Ghost Large</Button>
            </div>
          </div>
        </Section>

        {/* Test 2: Gradient Brand Section */}
        <Section variant="gradient-brand" className="py-24 relative overflow-hidden">
          <div className="absolute inset-0 hero-gradient-brand" />

          <div className="relative z-10 max-w-7xl mx-auto px-[var(--space-gutter)]">
            <h2 className="text-3xl font-bold text-white mb-4">
              Gradient Brand Section Test (Orange)
            </h2>
            <p className="text-white/90 mb-12 text-lg">
              Cards should have WHITE backgrounds with DARK text for optimal contrast
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card variant="floating">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Floating Card
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  White card with dark text on gradient background.
                </p>
                <Button variant="primary" fullWidth>Primary Button</Button>
              </Card>

              <Card variant="bezel">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Bezel Card
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  Should still have white background.
                </p>
                <Button variant="secondary" fullWidth>Secondary Button</Button>
              </Card>

              <Card variant="default">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Default Card
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  White background, dark text, good contrast.
                </p>
                <Button variant="outline" fullWidth>Outline Button</Button>
              </Card>
            </div>

            <div className="flex gap-4 flex-wrap">
              <Button variant="primary" size="lg">Primary Large</Button>
              <Button variant="secondary" size="lg" className="bg-white text-[var(--color-brand-primary)]">
                White Secondary
              </Button>
              <Button variant="outline" size="lg" className="border-white text-white hover:bg-white/10">
                White Outline
              </Button>
            </div>
          </div>
        </Section>

        {/* Test 3: Gradient Nutrition Section */}
        <Section variant="gradient-nutrition" className="py-24">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
            <h2 className="text-3xl font-bold text-white mb-4">
              Gradient Nutrition Section Test (Green)
            </h2>
            <p className="text-white/90 mb-12 text-lg">
              Testing green gradient with white cards
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card variant="floating">
                <div className="text-5xl font-bold text-[var(--color-nutrition-primary)] mb-2">
                  $149
                </div>
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Essential Plan
                </h3>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                    <svg className="w-5 h-5 text-[var(--color-nutrition-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Custom meal plans
                  </li>
                  <li className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                    <svg className="w-5 h-5 text-[var(--color-nutrition-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Macro tracking
                  </li>
                </ul>
                <Button variant="primary" fullWidth>Select Plan</Button>
              </Card>

              <Card variant="floating" className="border-2 border-[var(--color-nutrition-primary)]">
                <div className="text-5xl font-bold text-[var(--color-nutrition-primary)] mb-2">
                  $249
                </div>
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Complete Plan
                </h3>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                    <svg className="w-5 h-5 text-[var(--color-nutrition-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Everything in Essential
                  </li>
                  <li className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                    <svg className="w-5 h-5 text-[var(--color-nutrition-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Bi-weekly coaching
                  </li>
                </ul>
                <Button variant="primary" fullWidth className="bg-[var(--color-nutrition-primary)]">
                  Select Plan
                </Button>
              </Card>

              <Card variant="floating">
                <div className="text-5xl font-bold text-[var(--color-nutrition-primary)] mb-2">
                  $399
                </div>
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Performance Plan
                </h3>
                <ul className="space-y-2 mb-6">
                  <li className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                    <svg className="w-5 h-5 text-[var(--color-nutrition-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Everything in Complete
                  </li>
                  <li className="flex items-center gap-2 text-[var(--color-text-secondary)]">
                    <svg className="w-5 h-5 text-[var(--color-nutrition-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Weekly coaching
                  </li>
                </ul>
                <Button variant="primary" fullWidth>Select Plan</Button>
              </Card>
            </div>
          </div>
        </Section>

        {/* Test 4: Gradient Sports Section */}
        <Section variant="gradient-sports" className="py-24">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
            <h2 className="text-3xl font-bold text-white mb-4">
              Gradient Sports Section Test (Grey)
            </h2>
            <p className="text-white/90 mb-12 text-lg">
              Testing grey gradient with white cards
            </p>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { value: '500+', label: 'Members' },
                { value: '15+', label: 'Years' },
                { value: '95%', label: 'Success Rate' },
                { value: '24/7', label: 'Support' },
              ].map((stat) => (
                <Card key={stat.label} variant="floating" className="text-center">
                  <div className="text-4xl font-bold text-[var(--color-brand-primary)] mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-[var(--color-text-secondary)]">
                    {stat.label}
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Test 5: Custom Colored Section */}
        <Section variant="colored" className="bg-blue-600 py-24">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
            <h2 className="text-3xl font-bold text-white mb-4">
              Custom Colored Section Test (Blue)
            </h2>
            <p className="text-white/90 mb-12 text-lg">
              Testing custom blue background with dark theme
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card variant="floating">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Feature One
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  White card with dark text on custom blue background.
                </p>
                <Button variant="primary" fullWidth>Learn More</Button>
              </Card>

              <Card variant="floating">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                  Feature Two
                </h3>
                <p className="text-[var(--color-text-secondary)] mb-6">
                  Another white card ensuring consistent styling.
                </p>
                <Button variant="primary" fullWidth>Learn More</Button>
              </Card>
            </div>
          </div>
        </Section>

        {/* Test 6: Secondary Background */}
        <Section className="bg-[var(--color-bg-secondary)] py-24">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
            <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-8">
              Secondary Background Test
            </h2>
            <p className="text-[var(--color-text-secondary)] mb-12 text-lg">
              Light grey background with dark text (light theme)
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {['Service 1', 'Service 2', 'Service 3'].map((service) => (
                <Card key={service} variant="floating">
                  <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
                    {service}
                  </h3>
                  <p className="text-[var(--color-text-secondary)] mb-6">
                    Description for {service} with proper contrast.
                  </p>
                  <Button variant="outline" fullWidth>Learn More</Button>
                </Card>
              ))}
            </div>
          </div>
        </Section>

        {/* Summary Section */}
        <Section className="bg-white py-24 border-t-2 border-[var(--color-brand-primary)]">
          <div className="max-w-4xl mx-auto px-[var(--space-gutter)] text-center">
            <h2 className="text-3xl font-bold text-[var(--color-text-primary)] mb-6">
              Theming System Verification
            </h2>
            <div className="space-y-4 text-left">
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <strong>Light sections:</strong> Dark text on white/light backgrounds ✓
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <strong>Gradient sections:</strong> White cards with dark text on colored backgrounds ✓
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <strong>Buttons:</strong> Proper styling across all themes ✓
                </div>
              </div>
              <div className="flex items-start gap-3">
                <svg className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <div>
                  <strong>Semantic tokens:</strong> All components use theme-aware colors ✓
                </div>
              </div>
            </div>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
