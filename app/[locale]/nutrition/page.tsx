'use client';

import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import { Button, ScrollReveal, Section } from '@/components/primitives';
import ProgramGrid from '@/components/marketing/ProgramGrid';
import { programs } from '@/data';

export default function NutritionPage() {
  const nutritionPrograms = programs.filter((p) => p.category === 'nutrition');

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <Header />

      {/* Spacer for floating header */}
      <div className="h-24" />

      <main className="flex-1">
        {/* Hero Section - Film Grain */}
        <Section variant="gradient-nutrition" className="relative overflow-hidden film-grain">
          {/* Gradient overlay */}
          <div className="absolute inset-0 hero-gradient-nutrition" />

          <div className="relative z-10 max-w-7xl mx-auto px-[var(--space-gutter)] py-40 min-h-[70vh] flex items-center">
            <div className="max-w-4xl">
              {/* Massive Headline */}
              <h1 className="type-hero text-white mb-6">
                Fuel Your <em className="italic">Performance</em>
              </h1>

              <p className="text-[var(--text-xl)] leading-[var(--leading-relaxed)] text-white/90 max-w-2xl mb-12">
                Personalized nutrition plans that complement your training, respect your culture, and fit your lifestyle. Work with bilingual nutritionists who understand your journey.
              </p>

              {/* Premium CTAs */}
              <div className="flex gap-4 flex-wrap">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => (window.location.href = '/contact')}
                  className="bg-white text-[var(--color-nutrition-primary)] hover:bg-white/90"
                >
                  Get Started
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  View Services
                </Button>
              </div>
            </div>

            {/* Abstract Visual Elements */}
            <div className="absolute top-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-20 w-64 h-64 bg-[var(--color-nutrition-accent)]/20 rounded-full blur-2xl" />
          </div>
        </Section>

        {/* Nutrition Philosophy */}
        <ScrollReveal>
          <section className="bg-[var(--color-bg-primary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                    Nutrition That <em className="italic">Works</em> For You
                  </h2>

                  <div className="space-y-6 text-[var(--text-lg)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                    <p>
                      We don't believe in one-size-fits-all diet plans. Our bilingual nutritionists create personalized programs that honor your cultural food preferences while optimizing performance and health.
                    </p>
                    <p>
                      From meal planning to macro coaching, we provide the guidance and accountability you need to build sustainable eating habits that support your fitness goals.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  {[
                    { label: 'Custom Meal Plans', description: 'Tailored to your goals' },
                    { label: 'Macro Tracking', description: 'Optimize your intake' },
                    { label: 'Cultural Foods', description: 'Honor your heritage' },
                    { label: 'App Support', description: 'Track on the go' },
                  ].map((feature, index) => (
                    <div
                      key={index}
                      className="bg-[var(--color-bg-secondary)] rounded-[var(--radius-lg)] p-6 border border-black/[0.04] shadow-[var(--shadow-ambient)]"
                    >
                      <div className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)] mb-1">
                        {feature.label}
                      </div>
                      <div className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
                        {feature.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* What We Offer */}
        <ScrollReveal delay={100}>
          <section className="bg-[var(--color-bg-secondary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="mb-16 max-w-3xl">
                <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                  Comprehensive Nutrition Support
                </h2>

                <p className="text-[var(--text-xl)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  From initial assessment to ongoing coaching, we provide everything you need to succeed.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    title: 'Nutritional Assessment',
                    description: 'Comprehensive evaluation of your current diet, habits, and metabolic health to establish baseline metrics.',
                    features: ['Body composition analysis', 'Metabolic testing', 'Dietary history review', 'Goal setting session'],
                  },
                  {
                    title: 'Custom Meal Planning',
                    description: 'Personalized meal plans designed around your preferences, schedule, and nutritional requirements.',
                    features: ['Weekly meal plans', 'Recipe collections', 'Grocery shopping lists', 'Prep time optimization'],
                  },
                  {
                    title: 'Ongoing Coaching',
                    description: 'Regular check-ins and adjustments to ensure continuous progress toward your health and fitness goals.',
                    features: ['Bi-weekly consultations', 'Progress tracking', 'Plan adjustments', '24/7 message support'],
                  },
                ].map((service, index) => (
                  <div
                    key={index}
                    className="bg-[var(--color-bg-primary)] rounded-[var(--radius-bezel-outer)] p-8 border border-black/[0.04] shadow-[var(--shadow-ambient)] hover:shadow-[var(--shadow-ambient-lg)] transition-shadow duration-[var(--dur-slow)]"
                  >
                    <h3 className="text-[var(--text-2xl)] font-display font-bold text-[var(--color-text-primary)] mb-4">
                      {service.title}
                    </h3>
                    <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] mb-6 leading-[var(--leading-relaxed)]">
                      {service.description}
                    </p>
                    <ul className="space-y-3 list-disc list-inside">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Customized Meal Plans Section */}
        <ScrollReveal delay={125}>
          <section className="bg-[var(--color-bg-primary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="mb-16 max-w-3xl mx-auto text-center">
                <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                  Customized Meal Plans
                </h2>
                <p className="text-[var(--text-xl)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  Get personalized nutrition guidance tailored to your goals, preferences, and cultural food traditions.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    name: 'Essential',
                    price: '$149',
                    period: '/month',
                    description: 'Perfect for those starting their nutrition journey',
                    features: [
                      'Initial nutrition assessment',
                      'Custom weekly meal plans',
                      'Macro & calorie targets',
                      'Recipe collections',
                      'Grocery shopping lists',
                      'Monthly progress check-ins',
                    ],
                    highlighted: false,
                  },
                  {
                    name: 'Complete',
                    price: '$249',
                    period: '/month',
                    description: 'Comprehensive nutrition coaching and support',
                    features: [
                      'Everything in Essential',
                      'Bi-weekly coaching calls',
                      'Meal prep guidance',
                      'Restaurant dining strategies',
                      'Cultural food adaptations',
                      'Body composition tracking',
                      'Mobile app access',
                    ],
                    highlighted: true,
                  },
                  {
                    name: 'Performance',
                    price: '$399',
                    period: '/month',
                    description: 'Elite-level nutrition for serious athletes',
                    features: [
                      'Everything in Complete',
                      'Weekly coaching sessions',
                      'Advanced metabolic testing',
                      'Supplement protocols',
                      'Competition prep planning',
                      'Real-time plan adjustments',
                      '24/7 message support',
                      'Integration with training plan',
                    ],
                    highlighted: false,
                  },
                ].map((plan, index) => (
                  <div
                    key={index}
                    className={`relative bg-[var(--color-bg-secondary)] rounded-[var(--radius-bezel-outer)] p-8 border transition-all duration-[var(--dur-slow)] ${
                      plan.highlighted
                        ? 'border-[var(--color-nutrition-primary)] shadow-[var(--shadow-ambient-lg)] scale-105'
                        : 'border-black/[0.04] shadow-[var(--shadow-ambient)] hover:shadow-[var(--shadow-ambient-lg)]'
                    }`}
                  >
                    {plan.highlighted && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[var(--color-nutrition-primary)] text-white px-4 py-1 rounded-full text-[var(--text-sm)] font-semibold">
                        Best Value
                      </div>
                    )}

                    <div className="mb-6">
                      <h3 className="text-[var(--text-2xl)] font-display font-bold text-[var(--color-text-primary)] mb-2">
                        {plan.name}
                      </h3>
                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-[var(--text-5xl)] font-display font-bold text-[var(--color-nutrition-primary)]">
                          {plan.price}
                        </span>
                        <span className="text-[var(--text-lg)] text-[var(--color-text-secondary)]">
                          {plan.period}
                        </span>
                      </div>
                      <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                        {plan.description}
                      </p>
                    </div>

                    <ul className="space-y-3 mb-8">
                      {plan.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-[var(--text-sm)] text-[var(--color-text-secondary)]"
                        >
                          <svg
                            className="w-5 h-5 text-[var(--color-nutrition-primary)] flex-shrink-0 mt-0.5"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      variant={plan.highlighted ? 'primary' : 'outline'}
                      size="md"
                      fullWidth
                      onClick={() => (window.location.href = '/contact')}
                      className={plan.highlighted ? 'bg-[var(--color-nutrition-primary)] hover:bg-[var(--color-nutrition-deep)]' : ''}
                    >
                      Get Started
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Nutrition Programs Grid */}
        {nutritionPrograms.length > 0 && (
          <ScrollReveal delay={150}>
            <div id="programs">
              <ProgramGrid
                programs={nutritionPrograms}
                title="Nutrition Programs"
                description="Flexible options to fit your needs and budget."
              />
            </div>
          </ScrollReveal>
        )}

        {/* Real Journeys, Stronger Together - Image-Heavy Section */}
        <ScrollReveal delay={175}>
          <section className="bg-[var(--color-bg-primary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="mb-16 max-w-3xl mx-auto text-center">
                <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                  Real Journeys, <em className="italic">Stronger Together</em>
                </h2>
                <p className="text-[var(--text-xl)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  See how our members are transforming their relationship with food and fitness—one meal at a time.
                </p>
              </div>

              {/* Image Grid with Overlay Stories */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <div className="relative h-96 rounded-[var(--radius-bezel-outer)] overflow-hidden shadow-[var(--shadow-ambient-lg)] group">
                  <img
                    src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&h=600&fit=crop"
                    alt="Healthy meal prep"
                    className="w-full h-full object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h3 className="text-[var(--text-2xl)] font-display font-bold mb-3">
                      Cultural Foods, Optimized
                    </h3>
                    <p className="text-[var(--text-base)] text-white/90 leading-[var(--leading-relaxed)]">
                      "My nutritionist helped me enjoy my favorite traditional dishes while hitting my macros. I never thought I could eat the foods I love and still lose weight."
                    </p>
                    <p className="mt-3 text-[var(--text-sm)] text-white/70">
                      - Carlos M., Lost 35 lbs
                    </p>
                  </div>
                </div>

                <div className="relative h-96 rounded-[var(--radius-bezel-outer)] overflow-hidden shadow-[var(--shadow-ambient-lg)] group">
                  <img
                    src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=600&fit=crop"
                    alt="Fresh ingredients"
                    className="w-full h-full object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <h3 className="text-[var(--text-2xl)] font-display font-bold mb-3">
                      Sustainable Habits
                    </h3>
                    <p className="text-[var(--text-base)] text-white/90 leading-[var(--leading-relaxed)]">
                      "The meal plans are realistic and fit my busy schedule. Finally, a nutrition program I can stick to long-term."
                    </p>
                    <p className="mt-3 text-[var(--text-sm)] text-white/70">
                      - Jessica R., Member since 2022
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { value: '1,000+', label: 'Meal Plans Created' },
                  { value: '95%', label: 'Client Satisfaction' },
                  { value: '24/7', label: 'Support Available' },
                  { value: '100%', label: 'Bilingual Service' },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="text-center bg-[var(--color-bg-secondary)] rounded-[var(--radius-lg)] p-6 border border-black/[0.04] shadow-[var(--shadow-ambient)]"
                  >
                    <div className="text-[var(--text-3xl)] font-display font-bold text-[var(--color-nutrition-primary)] mb-2">
                      {stat.value}
                    </div>
                    <div className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Premium CTA Section */}
        <ScrollReveal delay={200}>
          <Section variant="gradient-nutrition" className="relative overflow-hidden film-grain">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 hero-gradient-nutrition" />

            <div className="relative z-10 max-w-4xl mx-auto px-[var(--space-gutter)] py-32 text-center">
              <h2 className="type-headline mb-6">
                Ready to Transform Your Nutrition?
              </h2>

              <p className="text-[var(--text-xl)] mb-12 text-white/90 max-w-2xl mx-auto leading-[var(--leading-relaxed)]">
                Book a free consultation with our bilingual nutrition team to discuss your goals and create your personalized plan.
              </p>

              <div className="flex gap-4 justify-center flex-wrap">
                <Button
                  variant="secondary"
                  size="xl"
                  onClick={() => (window.location.href = '/contact')}
                  className="bg-white text-[var(--color-nutrition-primary)] hover:bg-white/90"
                >
                  Book Consultation
                </Button>

                <Button
                  variant="outline"
                  size="xl"
                  onClick={() => (window.location.href = '/training')}
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  View Training
                </Button>
              </div>
            </div>
          </Section>
        </ScrollReveal>
      </main>

      <Footer />
    </div>
  );
}
