'use client';

import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import { Button, ScrollReveal, Section } from '@/components/primitives';
import ProgramGrid from '@/components/marketing/ProgramGrid';
import { programs } from '@/data';

export default function TrainingPage() {
  const trainingPrograms = programs.filter(
    (p) => p.category === 'group' || p.category === 'personal' || p.category === 'sports'
  );

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <Header />

      {/* Spacer for floating header */}
      <div className="h-24" />

      <main className="flex-1">
        {/* Hero Section - Film Grain */}
        <Section variant="gradient-brand" className="relative overflow-hidden film-grain">
          {/* Gradient overlay */}
          <div className="absolute inset-0 hero-gradient-brand" />

          <div className="relative z-10 max-w-7xl mx-auto px-[var(--space-gutter)] py-40 min-h-[70vh] flex items-center">
            <div className="max-w-4xl">
              {/* Massive Headline */}
              <h1 className="type-hero text-white mb-6">
                Transform Your <em className="italic">Body</em> & Mind
              </h1>

              <p className="text-[var(--text-xl)] leading-[var(--leading-relaxed)] text-white/90 max-w-2xl mb-12">
                From group classes to personalized one-on-one sessions, our bilingual trainers create programs tailored to your goals, schedule, and fitness level.
              </p>

              {/* Premium CTAs */}
              <div className="flex gap-4 flex-wrap">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => (window.location.href = '/contact')}
                  className="bg-white text-[var(--color-brand-primary)] hover:bg-white/90"
                >
                  Start Training
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  View Programs
                </Button>
              </div>
            </div>

            {/* Abstract Visual Elements */}
            <div className="absolute top-20 right-20 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 left-20 w-64 h-64 bg-[var(--color-brand-accent)]/20 rounded-full blur-2xl" />
          </div>
        </Section>

        {/* Training Philosophy */}
        <ScrollReveal>
          <section className="bg-[var(--color-bg-primary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                  <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                    More Than Just <em className="italic">Exercise</em>
                  </h2>

                  <div className="space-y-6 text-[var(--text-lg)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                    <p>
                      At JAS Nutri-Fit, we believe fitness is a journey, not a destination. Our bilingual trainers combine proven methodologies with personalized attention to help you reach your goals.
                    </p>
                    <p>
                      Whether you're training for a sport, building strength, or improving overall wellness, we create a supportive community that celebrates your progress every step of the way.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-8">
                  {[
                    { number: '500+', label: 'Members Trained' },
                    { number: '15+', label: 'Years Experience' },
                    { number: '100%', label: 'Bilingual Support' },
                    { number: '24/7', label: 'Gym Access' },
                  ].map((stat, index) => (
                    <div
                      key={index}
                      className="bg-[var(--color-bg-secondary)] rounded-[var(--radius-lg)] p-8 border border-black/[0.04] shadow-[var(--shadow-ambient)]"
                    >
                      <div className="type-stat text-[var(--color-brand-primary)] mb-2">
                        {stat.number}
                      </div>
                      <div className="text-[var(--text-base)] text-[var(--color-text-secondary)] font-medium">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Image Gallery - Training Environment */}
        <ScrollReveal delay={125}>
          <section className="bg-[var(--color-bg-secondary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="mb-16 max-w-3xl mx-auto text-center">
                <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                  Our Training Environment
                </h2>
                <p className="text-[var(--text-xl)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  State-of-the-art equipment, welcoming spaces, and a community that motivates.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  {
                    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop',
                    alt: 'Group training session',
                    caption: 'Group Classes',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
                    alt: 'Personal training',
                    caption: 'Personal Training',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1558611848-73f7eb4001a1?w=600&h=400&fit=crop',
                    alt: 'Weight training area',
                    caption: 'Weight Training',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1623874228601-f4193c7b1818?w=600&h=400&fit=crop',
                    alt: 'Cardio equipment',
                    caption: 'Cardio Zone',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&h=400&fit=crop',
                    alt: 'Functional training space',
                    caption: 'Functional Training',
                  },
                  {
                    src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=600&h=400&fit=crop',
                    alt: 'Community atmosphere',
                    caption: 'Community Vibes',
                  },
                ].map((image, index) => (
                  <div
                    key={index}
                    className="group relative h-64 rounded-[var(--radius-bezel-outer)] overflow-hidden shadow-[var(--shadow-ambient)] hover:shadow-[var(--shadow-ambient-lg)] transition-all duration-[var(--dur-slow)]"
                  >
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[var(--dur-base)]" />
                    <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[var(--dur-base)]">
                      <p className="text-white text-[var(--text-lg)] font-semibold">
                        {image.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Training Programs Grid */}
        <ScrollReveal delay={150}>
          <div id="programs">
            <ProgramGrid
              programs={trainingPrograms}
              title="Training Programs"
              description="Choose the training style that fits your goals and lifestyle."
            />
          </div>
        </ScrollReveal>

        {/* Pricing Plans Section */}
        <ScrollReveal delay={175}>
          <section className="bg-[var(--color-bg-secondary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="mb-16 max-w-3xl mx-auto text-center">
                <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                  Flexible Pricing Plans
                </h2>
                <p className="text-[var(--text-xl)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  Choose the plan that fits your goals and budget. All plans include bilingual support.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {[
                  {
                    name: 'Basic',
                    price: '$99',
                    period: '/month',
                    description: 'Perfect for getting started with group training',
                    features: [
                      'Unlimited group classes',
                      'Access to gym facilities',
                      'Bilingual trainer support',
                      'Monthly progress check-in',
                      'Mobile app access',
                    ],
                    highlighted: false,
                  },
                  {
                    name: 'Standard',
                    price: '$199',
                    period: '/month',
                    description: 'Combine group and personal training',
                    features: [
                      'Everything in Basic',
                      '4 personal training sessions',
                      'Custom workout plan',
                      'Bi-weekly progress tracking',
                      'Nutrition consultation',
                      'Priority class booking',
                    ],
                    highlighted: true,
                  },
                  {
                    name: 'Premium',
                    price: '$349',
                    period: '/month',
                    description: 'Complete fitness transformation package',
                    features: [
                      'Everything in Standard',
                      '8 personal training sessions',
                      'Custom meal planning',
                      'Weekly check-ins',
                      'Body composition analysis',
                      'Supplement guidance',
                      '24/7 message support',
                    ],
                    highlighted: false,
                  },
                ].map((plan, index) => (
                  <div
                    key={index}
                    className={`relative bg-[var(--color-bg-primary)] rounded-[var(--radius-bezel-outer)] p-8 border transition-all duration-[var(--dur-slow)] ${
                      plan.highlighted
                        ? 'border-[var(--color-brand-primary)] shadow-[var(--shadow-ambient-lg)] scale-105'
                        : 'border-black/[0.04] shadow-[var(--shadow-ambient)] hover:shadow-[var(--shadow-ambient-lg)]'
                    }`}
                  >
                    {plan.highlighted && (
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[var(--color-brand-primary)] text-white px-4 py-1 rounded-full text-[var(--text-sm)] font-semibold">
                        Most Popular
                      </div>
                    )}

                    <div className="mb-6">
                      <h3 className="text-[var(--text-2xl)] font-display font-bold text-[var(--color-text-primary)] mb-2">
                        {plan.name}
                      </h3>
                      <div className="flex items-baseline gap-1 mb-3">
                        <span className="text-[var(--text-5xl)] font-display font-bold text-[var(--color-brand-primary)]">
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
                            className="w-5 h-5 text-[var(--color-brand-primary)] flex-shrink-0 mt-0.5"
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
                    >
                      Get Started
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Free Trial / Our Goal Section - Two Column Feature */}
        <ScrollReveal delay={190}>
          <section className="bg-[var(--color-bg-primary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Column - Our Goal */}
                <div>
                  <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                    Your Goals, <em className="italic">Our Mission</em>
                  </h2>

                  <div className="space-y-6 text-[var(--text-lg)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                    <p>
                      We're committed to helping you achieve lasting transformation through evidence-based training, personalized attention, and unwavering support from our bilingual team.
                    </p>
                    <p>
                      Whether you're building strength, losing weight, or training for competition, we create custom programs that adapt to your progress and keep you motivated every step of the way.
                    </p>
                  </div>

                  <div className="mt-8 space-y-4">
                    {[
                      'Customized workout plans',
                      'Progress tracking & adjustments',
                      'Form coaching & technique',
                      'Accountability & motivation',
                    ].map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-[var(--color-brand-primary)]/10 flex items-center justify-center flex-shrink-0">
                          <svg
                            className="w-4 h-4 text-[var(--color-brand-primary)]"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-[var(--text-base)] text-[var(--color-text-primary)]">
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Column - Free Trial Package */}
                <div className="bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-brand-deep)] text-white rounded-[var(--radius-bezel-outer)] p-12 shadow-[var(--shadow-ambient-xl)]">
                  <div className="mb-6">
                    <h3 className="text-[var(--text-3xl)] font-display font-bold mb-3">
                      Try Us Free
                    </h3>
                    <p className="text-[var(--text-lg)] text-white/90 leading-[var(--leading-relaxed)]">
                      Not sure if JAS Nutri-Fit is right for you? Start with our 3-day trial package—completely free.
                    </p>
                  </div>

                  <div className="space-y-4 mb-8">
                    {[
                      '3 group fitness classes',
                      '1 personal training session',
                      'Facility tour & orientation',
                      'Nutrition consultation',
                      'No commitment required',
                    ].map((item, index) => (
                      <div key={index} className="flex items-start gap-3">
                        <svg
                          className="w-6 h-6 flex-shrink-0 mt-0.5"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-[var(--text-base)]">{item}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant="secondary"
                    size="lg"
                    fullWidth
                    onClick={() => (window.location.href = '/contact')}
                    className="bg-white text-[var(--color-brand-primary)] hover:bg-white/90"
                  >
                    Claim Free Trial
                  </Button>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Premium CTA Section */}
        <ScrollReveal delay={200}>
          <Section variant="gradient-brand" className="relative overflow-hidden film-grain">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 hero-gradient-brand" />

            <div className="relative z-10 max-w-4xl mx-auto px-[var(--space-gutter)] py-32 text-center">
              <h2 className="type-headline mb-6">
                Let's Build Your Training Plan
              </h2>

              <p className="text-[var(--text-xl)] mb-12 text-white/90 max-w-2xl mx-auto leading-[var(--leading-relaxed)]">
                Schedule a free consultation with our bilingual trainers to discuss your goals and create a personalized training program.
              </p>

              <div className="flex gap-4 justify-center flex-wrap">
                <Button
                  variant="secondary"
                  size="xl"
                  onClick={() => (window.location.href = '/contact')}
                  className="bg-white text-[var(--color-brand-primary)] hover:bg-white/90"
                >
                  Book Consultation
                </Button>

                <Button
                  variant="outline"
                  size="xl"
                  onClick={() => (window.location.href = '/about')}
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  Meet The Trainers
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
