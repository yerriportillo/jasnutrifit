import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import Hero from '@/components/marketing/Hero';
import JobGrid from '@/components/marketing/JobGrid';
import { Section } from '@/components/primitives';
import { jobs } from '@/data';

export default function CareersPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <Header />

      {/* Spacer for floating header */}
      <div className="h-24" />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          variant="type-led"
          headline="Join The Team"
          subheadline="Careers at JAS Nutri-Fit"
          description="Help us build a community where fitness and culture come together. We're looking for passionate, bilingual professionals who want to make a difference."
        />

        {/* Why Work Here Section */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
            <h2 className="text-[var(--text-4xl)] font-display text-[var(--color-text-primary)] mb-12 text-center">
              Why Work at JAS Nutri-Fit?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Bilingual Environment */}
              <div>
                <div className="w-12 h-12 bg-[var(--color-brand-primary)] rounded-sm mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">🗣️</span>
                </div>
                <h3 className="text-[var(--text-xl)] font-display text-[var(--color-text-primary)] mb-2">
                  Bilingual Environment
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  Use your language skills daily to serve our diverse community.
                </p>
              </div>

              {/* Growth Opportunities */}
              <div>
                <div className="w-12 h-12 bg-[var(--color-brand-primary)] rounded-sm mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">📈</span>
                </div>
                <h3 className="text-[var(--text-xl)] font-display text-[var(--color-text-primary)] mb-2">
                  Growth Opportunities
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  Continuing education support and career advancement paths.
                </p>
              </div>

              {/* Community Impact */}
              <div>
                <div className="w-12 h-12 bg-[var(--color-brand-primary)] rounded-sm mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">❤️</span>
                </div>
                <h3 className="text-[var(--text-xl)] font-display text-[var(--color-text-primary)] mb-2">
                  Community Impact
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  Make a real difference in people's lives every day.
                </p>
              </div>

              {/* Great Benefits */}
              <div>
                <div className="w-12 h-12 bg-[var(--color-brand-primary)] rounded-sm mb-4 flex items-center justify-center">
                  <span className="text-white text-2xl">✨</span>
                </div>
                <h3 className="text-[var(--text-xl)] font-display text-[var(--color-text-primary)] mb-2">
                  Great Benefits
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  Competitive pay, free membership, and flexible scheduling.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Open Positions */}
        <JobGrid
          jobs={jobs}
          title="Open Positions"
          description="Explore our current job openings and find the perfect role for you."
        />

        {/* What We Look For Section */}
        <section className="bg-white">
          <div className="max-w-4xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
            <h2 className="text-[var(--text-4xl)] font-display text-[var(--color-text-primary)] mb-6">
              What We're Looking For
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-[var(--text-2xl)] font-display text-[var(--color-text-primary)] mb-3">
                  Bilingual Fluency
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  All positions require fluency in both English and Spanish. This is essential to serving our diverse community effectively.
                </p>
              </div>

              <div>
                <h3 className="text-[var(--text-2xl)] font-display text-[var(--color-text-primary)] mb-3">
                  Cultural Competency
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  Understanding and respecting cultural differences is core to our mission. We value team members who bring cultural intelligence to their work.
                </p>
              </div>

              <div>
                <h3 className="text-[var(--text-2xl)] font-display text-[var(--color-text-primary)] mb-3">
                  Passion for Fitness
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  Whether you're a trainer, nutritionist, or front desk associate, we want people who are genuinely excited about helping others achieve their fitness goals.
                </p>
              </div>

              <div>
                <h3 className="text-[var(--text-2xl)] font-display text-[var(--color-text-primary)] mb-3">
                  Team Player Mentality
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                  We succeed together. We're looking for collaborative team members who lift each other up and support our community.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <Section variant="colored" className="bg-[var(--color-brand-primary)]">
          <div className="max-w-3xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)] text-center">
            <h2 className="text-[var(--text-5xl)] font-display mb-6 text-white">
              Don't See The Right Fit?
            </h2>
            <p className="text-[var(--text-xl)] mb-8 text-white/90">
              We're always looking for talented, passionate people to join our team. Send us your resume and let us know how you'd like to contribute.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-sm px-8 py-4 text-[var(--text-base)] bg-white text-[var(--color-brand-primary)] hover:translate-y-[-4px] hover:shadow-[0_4px_16px_rgba(255,255,255,0.4)] transition-all duration-[var(--dur-base)] ease-[var(--ease-out-expo)]"
            >
              Get In Touch
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
