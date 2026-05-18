'use client';

import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import { Button, ScrollReveal, Section } from '@/components/primitives';
import ProgramGrid from '@/components/marketing/ProgramGrid';
import ReviewCarousel from '@/components/marketing/ReviewCarousel';
import StructuredData from '@/components/seo/StructuredData';
import { programs, reviews } from '@/data';

export default function Home() {
  const featuredReviews = reviews.filter((r) => r.isFeatured && r.isActive);

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <StructuredData type="local-business" />
      <Header />

      {/* Spacer for floating header */}
      <div className="h-24" />

      <main className="flex-1">
        {/* Editorial Split Hero - Massive Typography */}
        <section className="bg-[var(--color-bg-primary)] relative overflow-hidden film-grain">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-40 min-h-[85vh] flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
              {/* Left: Massive Typography */}
              <div className="space-y-8">
                {/* Massive Headline - Soft Structuralism */}
                <h1 className="type-hero text-[var(--color-text-primary)]">
                  We're a <em className="italic">Community</em> built on movement
                </h1>

                <p className="text-[var(--text-xl)] leading-[var(--leading-relaxed)] text-[var(--color-text-secondary)] max-w-xl">
                  Real journeys. Real feedback. Real results. Bilingual fitness community offering personalized training, nutrition guidance, and authentic support.
                </p>

                {/* Premium CTAs */}
                <div className="flex gap-4 flex-wrap pt-4">
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={() => (window.location.href = '/contact')}
                  >
                    Get Started
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => (window.location.href = '/training')}
                  >
                    View Programs
                  </Button>
                </div>
              </div>

              {/* Right: Hero Image */}
              <div className="hidden lg:block relative h-[600px]">
                <div className="absolute inset-0 rounded-[var(--radius-bezel-outer)] overflow-hidden shadow-[var(--shadow-ambient-xl)]">
                  <img
                    src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=600&fit=crop"
                    alt="Diverse fitness community at JAS Nutri-Fit"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-brand-primary)]/10 via-transparent to-[var(--color-brand-accent)]/5" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section - Social Proof */}
        <ScrollReveal>
          <section className="bg-[var(--color-bg-secondary)] py-24">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
                {[
                  { value: '500+', label: 'Active Members' },
                  { value: '15+', label: 'Years Experience' },
                  { value: '95%', label: 'Success Rate' },
                  { value: '100%', label: 'Bilingual Support' },
                ].map((stat, index) => (
                  <div
                    key={index}
                    className="text-center"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="text-[var(--text-5xl)] lg:text-[var(--text-6xl)] font-display font-bold text-[var(--color-brand-primary)] mb-2">
                      {stat.value}
                    </div>
                    <div className="text-[var(--text-base)] lg:text-[var(--text-lg)] text-[var(--color-text-secondary)] font-medium">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Programs Section - Scroll Reveal */}
        <ScrollReveal delay={50}>
          <ProgramGrid
            programs={programs}
            title="Our Programs"
            description="From group training to personalized nutrition, we offer programs that meet you where you are and help you reach your goals."
          />
        </ScrollReveal>

        {/* Quote/Testimonial Callout */}
        <ScrollReveal delay={100}>
          <Section variant="gradient-brand" className="py-32 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[var(--color-brand-accent)]/20 rounded-full blur-2xl" />

            <div className="relative z-10 max-w-4xl mx-auto px-[var(--space-gutter)] text-center">
              <svg className="w-16 h-16 mx-auto mb-8 text-white/20" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>

              <blockquote className="mb-8">
                <p className="text-[var(--text-2xl)] md:text-[var(--text-3xl)] font-display leading-[var(--leading-relaxed)] mb-6">
                  JAS Nutri-Fit changed my life. The bilingual support made all the difference—I could finally communicate my goals and concerns in my native language. The community here feels like family.
                </p>
                <footer className="text-[var(--text-lg)] text-white/80">
                  <cite className="not-italic font-semibold">Maria Rodriguez</cite>
                  <span className="mx-2">•</span>
                  <span>Member since 2023</span>
                </footer>
              </blockquote>
            </div>
          </Section>
        </ScrollReveal>

        {/* Reviews Section - Staggered Reveal */}
        <ScrollReveal delay={150}>
          <ReviewCarousel
            reviews={featuredReviews}
            title="What Our Members Say"
            description="Hear from real members who have transformed their lives at JAS Nutri-Fit."
          />
        </ScrollReveal>

        {/* Image + Text Feature Section - Nutrition Focus */}
        <ScrollReveal delay={175}>
          <section className="bg-[var(--color-bg-primary)] py-32">
            <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Image */}
                <div className="order-2 lg:order-1">
                  <div className="relative h-[500px] rounded-[var(--radius-bezel-outer)] overflow-hidden shadow-[var(--shadow-ambient-xl)]">
                    <img
                      src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=500&fit=crop"
                      alt="Healthy meal preparation"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>
                </div>

                {/* Text */}
                <div className="order-1 lg:order-2">
                  <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                    Nutrition Meets <em className="italic">Culture</em>
                  </h2>

                  <div className="space-y-6 text-[var(--text-lg)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                    <p>
                      We believe great nutrition doesn't mean giving up the foods you love. Our bilingual nutritionists help you build meal plans that honor your cultural traditions while optimizing your health and fitness goals.
                    </p>
                    <p>
                      From traditional recipes reimagined with healthier ingredients to macronutrient balancing that fits your lifestyle, we provide personalized guidance every step of the way.
                    </p>
                  </div>

                  <div className="mt-8">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => (window.location.href = '/nutrition')}
                    >
                      Explore Nutrition
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Premium CTA Section - Soft Structuralism */}
        <ScrollReveal delay={200}>
          <Section variant="gradient-brand" className="relative overflow-hidden film-grain">
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 hero-gradient-brand" />

            <div className="relative z-10 max-w-4xl mx-auto px-[var(--space-gutter)] py-32 text-center">
              <h2 className="type-headline mb-6">
                Ready to Start Your Journey?
              </h2>

              <p className="text-[var(--text-xl)] mb-12 text-white/90 max-w-2xl mx-auto leading-[var(--leading-relaxed)]">
                Join our bilingual community and experience fitness training that honors your culture and goals.
              </p>

              <div className="flex gap-4 justify-center flex-wrap">
                <Button
                  variant="secondary"
                  size="xl"
                  onClick={() => (window.location.href = '/contact')}
                  className="bg-white text-[var(--color-brand-primary)] hover:bg-white/90"
                >
                  Contact Us
                </Button>

                <Button
                  variant="outline"
                  size="xl"
                  onClick={() => (window.location.href = '/about')}
                  className="border-white/40 text-white hover:bg-white/10"
                >
                  Meet The Team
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
