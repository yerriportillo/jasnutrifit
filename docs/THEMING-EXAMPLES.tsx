/**
 * THEMING SYSTEM - PRACTICAL EXAMPLES
 *
 * This file shows real-world examples of using the theming system.
 * Copy these patterns into your pages.
 */

import { Section, Button, Card, ScrollReveal } from '@/components/primitives';

// ============================================
// EXAMPLE 1: Pricing Cards on Gradient Background
// ============================================

export function PricingSection() {
  const plans = [
    {
      name: 'Basic',
      price: '$99',
      features: ['Unlimited group classes', 'Gym access', 'Bilingual support'],
    },
    {
      name: 'Pro',
      price: '$199',
      features: ['Everything in Basic', 'Personal training', 'Nutrition plan'],
      highlighted: true,
    },
    {
      name: 'Elite',
      price: '$349',
      features: ['Everything in Pro', 'Weekly coaching', '24/7 support'],
    },
  ];

  return (
    // Section with gradient-brand automatically enables dark theme
    // Cards inside will have WHITE backgrounds with DARK text
    <Section variant="gradient-brand" className="py-32">
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
        {/* Section title uses white text */}
        <h2 className="type-headline text-white text-center mb-16">
          Choose Your Plan
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan) => (
            // Cards automatically get WHITE background
            // Text inside uses semantic tokens (dark text)
            <Card key={plan.name} variant="floating">
              {plan.highlighted && (
                <div className="bg-[var(--color-brand-primary)] text-white px-4 py-1 rounded-full text-sm font-semibold mb-4 inline-block">
                  Most Popular
                </div>
              )}

              {/* Uses semantic color token - automatically dark */}
              <h3 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
                {plan.name}
              </h3>

              <div className="text-5xl font-bold text-[var(--color-brand-primary)] mb-6">
                {plan.price}
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-[var(--color-text-secondary)]"
                  >
                    <svg className="w-5 h-5 text-[var(--color-brand-primary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <Button variant="primary" fullWidth>
                Get Started
              </Button>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ============================================
// EXAMPLE 2: Testimonial Section with Quote
// ============================================

export function TestimonialSection() {
  return (
    // Gradient nutrition background with dark theme
    <Section variant="gradient-nutrition" className="py-32 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-[var(--space-gutter)] text-center">
        {/* Quote icon in white */}
        <svg className="w-16 h-16 mx-auto mb-8 text-white/20" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
        </svg>

        {/* Main quote in white */}
        <blockquote className="mb-8">
          <p className="text-3xl font-display leading-relaxed text-white mb-6">
            JAS Nutri-Fit changed my life. The bilingual support made all the difference.
          </p>
          <footer className="text-lg text-white/80">
            <cite className="not-italic font-semibold">Maria Rodriguez</cite>
            <span className="mx-2">•</span>
            <span>Member since 2023</span>
          </footer>
        </blockquote>
      </div>
    </Section>
  );
}

// ============================================
// EXAMPLE 3: Mixed Content - Stats on Gradient
// ============================================

export function StatsSection() {
  const stats = [
    { value: '500+', label: 'Active Members' },
    { value: '15+', label: 'Years Experience' },
    { value: '95%', label: 'Success Rate' },
    { value: '100%', label: 'Bilingual Support' },
  ];

  return (
    <Section variant="gradient-brand" className="py-24">
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            // Cards automatically have WHITE backgrounds
            <Card key={index} variant="floating" className="text-center">
              {/* Text uses semantic tokens = dark text */}
              <div className="text-5xl font-display font-bold text-[var(--color-brand-primary)] mb-2">
                {stat.value}
              </div>
              <div className="text-base text-[var(--color-text-secondary)] font-medium">
                {stat.label}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ============================================
// EXAMPLE 4: CTA Section with Button
// ============================================

export function CTASection() {
  return (
    <Section variant="gradient-sports" className="py-32">
      <div className="max-w-4xl mx-auto px-[var(--space-gutter)] text-center">
        {/* White text on gradient */}
        <h2 className="type-headline text-white mb-6">
          Ready to Transform Your Life?
        </h2>

        <p className="text-xl text-white/90 mb-12 max-w-2xl mx-auto">
          Join our community and start your fitness journey today.
        </p>

        <div className="flex gap-4 justify-center flex-wrap">
          {/* Primary button keeps brand colors */}
          <Button variant="primary" size="xl">
            Get Started
          </Button>

          {/* Secondary button with white background */}
          <Button variant="secondary" size="xl" className="bg-white">
            Learn More
          </Button>
        </div>
      </div>
    </Section>
  );
}

// ============================================
// EXAMPLE 5: Feature Grid on Colored Background
// ============================================

export function FeaturesSection() {
  const features = [
    {
      title: 'Bilingual Support',
      description: 'Communicate in English or Spanish with our certified trainers.',
    },
    {
      title: 'Custom Programs',
      description: 'Personalized training and nutrition plans for your goals.',
    },
    {
      title: 'Community Focus',
      description: "You're not just a member, you're family.",
    },
    {
      title: '24/7 Access',
      description: 'Train on your schedule with round-the-clock gym access.',
    },
  ];

  return (
    // Colored background enables dark theme automatically
    <Section variant="colored" className="bg-blue-600 py-32">
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
        <h2 className="type-headline text-white text-center mb-16">
          Why Choose Us
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature) => (
            // Cards get white backgrounds automatically
            <Card key={feature.title} variant="floating">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">
                {feature.title}
              </h3>
              <p className="text-[var(--color-text-secondary)]">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ============================================
// EXAMPLE 6: Scroll Reveal with Theme
// ============================================

export function AnimatedSection() {
  return (
    <Section variant="gradient-brand" className="py-32">
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
        {/* ScrollReveal works inside themed sections */}
        <ScrollReveal>
          <h2 className="type-headline text-white text-center mb-12">
            Our Approach
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              // Cards automatically styled for dark theme
              <Card key={i} variant="floating">
                <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">
                  Step {i}
                </h3>
                <p className="text-[var(--color-text-secondary)]">
                  Description for step {i}
                </p>
              </Card>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}

// ============================================
// EXAMPLE 7: Light Section (Default)
// ============================================

export function LightSection() {
  return (
    // Default variant = light theme (no prefix needed)
    <Section className="bg-[var(--color-bg-primary)] py-32">
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
        {/* Dark text on white background */}
        <h2 className="type-headline text-[var(--color-text-primary)] mb-12">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {['Service 1', 'Service 2', 'Service 3'].map((service) => (
            <Card key={service} variant="floating">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)] mb-3">
                {service}
              </h3>
              <p className="text-[var(--color-text-secondary)]">
                Service description goes here.
              </p>
            </Card>
          ))}
        </div>
      </div>
    </Section>
  );
}

// ============================================
// EXAMPLE 8: Complex Layout with Mixed Themes
// ============================================

export function ComplexPage() {
  return (
    <>
      {/* Light section */}
      <Section className="bg-white py-32">
        <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
          <h2 className="type-headline text-[var(--color-text-primary)]">
            Light Section
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            This section has dark text on white background.
          </p>
        </div>
      </Section>

      {/* Gradient section with cards */}
      <Section variant="gradient-brand" className="py-32">
        <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
          <h2 className="type-headline text-white text-center mb-12">
            Gradient Section
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* These cards are WHITE with DARK text automatically */}
            <Card variant="floating">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                Card 1
              </h3>
              <p className="text-[var(--color-text-secondary)]">
                Dark text on white card.
              </p>
            </Card>

            <Card variant="floating">
              <h3 className="text-xl font-bold text-[var(--color-text-primary)]">
                Card 2
              </h3>
              <p className="text-[var(--color-text-secondary)]">
                Also dark text on white card.
              </p>
            </Card>
          </div>
        </div>
      </Section>

      {/* Back to light section */}
      <Section className="bg-[var(--color-bg-secondary)] py-32">
        <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
          <h2 className="type-headline text-[var(--color-text-primary)]">
            Another Light Section
          </h2>
          <p className="text-[var(--color-text-secondary)]">
            Normal dark text on light background.
          </p>
        </div>
      </Section>
    </>
  );
}
