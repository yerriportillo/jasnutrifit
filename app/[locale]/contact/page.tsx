import Header from '@/components/sections/Header';
import Footer from '@/components/sections/Footer';
import Hero from '@/components/marketing/Hero';
import InfoCluster from '@/components/marketing/InfoCluster';
import ContactForm from '@/components/marketing/ContactForm';
import FAQAccordion from '@/components/marketing/FAQAccordion';
import { Section } from '@/components/primitives';
import { faqs } from '@/data';

export default function ContactPage() {
  // Filter FAQs by locale (using 'en' for this example)
  const englishFAQs = faqs.filter((faq) => faq.locale === 'en');

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)] flex flex-col">
      <Header />

      {/* Spacer for floating header */}
      <div className="h-24" />

      <main className="flex-1">
        {/* Hero Section */}
        <Hero
          variant="type-led"
          headline="Get In Touch"
          subheadline="Contact Us"
          description="Have questions? Want to schedule a visit? We'd love to hear from you. Reach out via phone, email, or WhatsApp - whatever works best for you."
        />

        {/* Info Cluster */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
            <InfoCluster />
          </div>
        </section>

        {/* Map Section */}
        <section className="bg-[var(--color-bg-secondary)] py-16">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
            <div className="mb-8 text-center">
              <h2 className="text-[var(--text-3xl)] font-display font-bold text-[var(--color-text-primary)] mb-3">
                Visit Our Gym
              </h2>
              <p className="text-[var(--text-lg)] text-[var(--color-text-secondary)]">
                We're located in Lynn, Massachusetts. Come check out our facilities.
              </p>
            </div>
            <div className="rounded-[var(--radius-bezel-outer)] overflow-hidden shadow-[var(--shadow-ambient-lg)] border border-black/[0.06]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d47158.35179346524!2d-70.98028284863282!3d42.46631697910679!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89e3111c964f09a7%3A0x6a05c36ab982e13c!2sLynn%2C%20MA!5e0!3m2!1sen!2sus!4v1234567890123"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="JAS Nutri-Fit Location"
              />
            </div>
          </div>
        </section>

        {/* What to Bring Section */}
        <section className="bg-[var(--color-bg-primary)] py-24">
          <div className="max-w-7xl mx-auto px-[var(--space-gutter)]">
            <div className="mb-16 text-center">
              <h2 className="text-[var(--text-3xl)] font-display font-bold text-[var(--color-text-primary)] mb-3">
                What to Bring
              </h2>
              <p className="text-[var(--text-lg)] text-[var(--color-text-secondary)]">
                Come prepared for your first visit with these essentials
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                {
                  icon: (
                    <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  ),
                  label: 'Valid ID',
                  description: 'Photo identification',
                },
                {
                  icon: (
                    <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  label: 'Water Bottle',
                  description: 'Stay hydrated',
                },
                {
                  icon: (
                    <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                  ),
                  label: 'Towel',
                  description: 'For comfort',
                },
                {
                  icon: (
                    <svg className="w-12 h-12" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" viewBox="0 0 24 24" stroke="currentColor">
                      <path d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  label: 'Positive Attitude',
                  description: "You're ready!",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="text-center"
                >
                  <div className="flex justify-center mb-4 text-[var(--color-brand-primary)]">
                    {item.icon}
                  </div>
                  <h3 className="text-[var(--text-lg)] font-semibold text-[var(--color-text-primary)] mb-2">
                    {item.label}
                  </h3>
                  <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Form */}
        <ContactForm
          title="Send Us A Message"
          description="Fill out the form below and we'll get back to you as soon as possible."
        />

        {/* FAQ Section */}
        <FAQAccordion
          faqs={englishFAQs}
          title="Frequently Asked Questions"
          description="Find answers to common questions about our gym, programs, and membership options."
        />

        {/* WhatsApp CTA Section */}
        <Section variant="colored" className="bg-[var(--color-brand-primary)]">
          <div className="max-w-3xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)] text-center">
            <h2 className="text-[var(--text-5xl)] font-display mb-6 text-white">
              Prefer WhatsApp?
            </h2>
            <p className="text-[var(--text-xl)] mb-8 text-white/90">
              We know many of our members prefer WhatsApp for quick communication. Message us directly and we'll respond right away.
            </p>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 font-sans font-semibold rounded-sm px-8 py-4 text-[var(--text-base)] bg-white text-[var(--color-brand-primary)] hover:translate-y-[-4px] hover:shadow-[0_4px_16px_rgba(255,255,255,0.4)] transition-all duration-[var(--dur-base)] ease-[var(--ease-out-expo)]"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Chat on WhatsApp
            </a>
          </div>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
