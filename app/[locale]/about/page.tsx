import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import Hero from '@/components/marketing/Hero';
import TrainerGrid from '@/components/marketing/TrainerGrid';
import { Section } from '@/components/primitives';
import { trainers } from '@/data';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <Header />

      {/* Spacer for floating header */}
      <div className="h-24" />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          variant="type-led"
          headline="We're a Community built on movement"
          subheadline="About JAS Nutri-Fit"
          description="More than a gym - a bilingual community where you belong. We celebrate our members' cultures and help them achieve their fitness goals with authentic support."
        />

        {/* Our Story Section */}
        <section className="bg-white">
          <div className="max-w-4xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
            <h2 className="text-[var(--text-4xl)] font-display text-[var(--color-text-primary)] mb-6">
              Our Story
            </h2>
            <div className="space-y-4 text-[var(--text-lg)] text-[var(--color-text-secondary)]">
              <p>
                JAS Nutri-Fit started with a simple vision: create a gym where everyone feels welcome, regardless of their language or background. Located in the heart of Lynn, MA, we've built a vibrant, bilingual community that celebrates diversity while pursuing shared fitness goals.
              </p>
              <p>
                Our trainers speak both English and Spanish fluently, and we understand the cultural nuances that make each member's journey unique. From culturally-competent nutrition planning to workout programs that honor your goals and heritage, we're here to support you every step of the way.
              </p>
              <p>
                Whether you're a beginner taking your first steps toward fitness or an experienced athlete looking for a supportive community, JAS Nutri-Fit is your home for transformation.
              </p>
            </div>
          </div>
        </section>

        {/* Mission Section with Split Image */}
        <section className="bg-[var(--color-bg-secondary)] py-32">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              {/* Image */}
              <div className="relative h-[600px] rounded-[var(--radius-bezel-outer)] overflow-hidden shadow-[var(--shadow-ambient-xl)]">
                <img
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&h=600&fit=crop"
                  alt="JAS Nutri-Fit community training"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
              </div>

              {/* Mission Text */}
              <div>
                <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                  Our <em className="italic">Mission</em>
                </h2>

                <div className="space-y-6 text-[var(--text-lg)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  <p>
                    At JAS Nutri-Fit, we believe fitness should be accessible to everyone, regardless of language or cultural background. Our mission is to create a welcoming space where diversity is celebrated and every member receives the support they need to succeed.
                  </p>
                  <p>
                    We combine evidence-based training methodologies with culturally-competent coaching to deliver results that last. Whether you're working one-on-one with a trainer or sweating it out in a group class, you'll find genuine community and expert guidance in both English and Spanish.
                  </p>
                  <p>
                    Through personalized nutrition, structured training programs, and unwavering support, we empower our members to transform their lives—one workout, one meal, one goal at a time.
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-6 mt-12">
                  <div className="bg-[var(--color-bg-primary)] rounded-[var(--radius-lg)] p-6 border border-black/[0.04] shadow-[var(--shadow-ambient)]">
                    <div className="text-[var(--text-3xl)] font-display font-bold text-[var(--color-brand-primary)] mb-2">
                      15+
                    </div>
                    <div className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                      Years Serving Lynn
                    </div>
                  </div>
                  <div className="bg-[var(--color-bg-primary)] rounded-[var(--radius-lg)] p-6 border border-black/[0.04] shadow-[var(--shadow-ambient)]">
                    <div className="text-[var(--text-3xl)] font-display font-bold text-[var(--color-brand-primary)] mb-2">
                      500+
                    </div>
                    <div className="text-[var(--text-base)] text-[var(--color-text-secondary)]">
                      Community Members
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trainers Section */}
        <TrainerGrid
          trainers={trainers}
          title="Meet The Trainers"
          description="Our certified, bilingual trainers are passionate about helping you achieve your goals while honoring your culture and background."
        />

        {/* Values Section */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
            <h2 className="text-[var(--text-4xl)] font-display text-[var(--color-text-primary)] mb-12 text-center">
              Our Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Community */}
              <div className="bg-[var(--color-bg-secondary)] rounded-[var(--radius-bezel-outer)] p-8 border border-black/[0.04] shadow-[var(--shadow-ambient)]">
                <h3 className="text-[var(--text-2xl)] font-display font-bold text-[var(--color-text-primary)] mb-4">
                  Community First
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  We're more than a gym - we're a family. Our members support each other, celebrate victories together, and grow stronger as a community.
                </p>
              </div>

              {/* Cultural Intelligence */}
              <div className="bg-[var(--color-bg-secondary)] rounded-[var(--radius-bezel-outer)] p-8 border border-black/[0.04] shadow-[var(--shadow-ambient)]">
                <h3 className="text-[var(--text-2xl)] font-display font-bold text-[var(--color-text-primary)] mb-4">
                  Cultural Respect
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  Your culture is celebrated here. From bilingual instruction to culturally-competent nutrition, we honor who you are.
                </p>
              </div>

              {/* Results */}
              <div className="bg-[var(--color-bg-secondary)] rounded-[var(--radius-bezel-outer)] p-8 border border-black/[0.04] shadow-[var(--shadow-ambient)]">
                <h3 className="text-[var(--text-2xl)] font-display font-bold text-[var(--color-text-primary)] mb-4">
                  Real Results
                </h3>
                <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                  We're committed to helping you achieve lasting transformation through evidence-based training and personalized support.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <Section variant="colored" className="bg-[var(--color-brand-primary)]">
          <div className="max-w-3xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)] text-center">
            <h2 className="text-[var(--text-5xl)] font-display mb-6 text-white">
              Join Our Community
            </h2>
            <p className="text-[var(--text-xl)] mb-8 text-white/90">
              Experience the difference of a gym that truly celebrates diversity and supports your unique journey.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-sm px-8 py-4 text-[var(--text-base)] bg-white text-[var(--color-brand-primary)] hover:translate-y-[-4px] hover:shadow-[0_4px_16px_rgba(255,255,255,0.4)] transition-all duration-[var(--dur-base)] ease-[var(--ease-out-expo)]"
            >
              Get Started Today
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
