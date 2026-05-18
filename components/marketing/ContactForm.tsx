'use client';

import { useState } from 'react';
import { Input, Textarea } from '../primitives/Input';
import Button from '../primitives/Button';

export interface ContactFormProps {
  title?: string;
  description?: string;
  className?: string;
}

const ContactForm = ({
  title = 'Get in Touch',
  description,
  className = '',
}: ContactFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    setIsSubmitting(false);
    setIsSubmitted(true);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({ name: '', phone: '', email: '', message: '' });
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <section className={`bg-white ${className}`}>
      <div className="max-w-2xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
        {/* Header */}
        {(title || description) && (
          <div className="mb-8">
            {title && (
              <h2 className="text-[var(--text-4xl)] font-display text-[var(--color-text-primary)] mb-4">
                {title}
              </h2>
            )}
            {description && (
              <p className="text-[var(--text-lg)] text-[var(--color-text-secondary)]">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Success Message */}
        {isSubmitted && (
          <div className="mb-6 p-6 bg-[var(--color-success)]/10 border border-[var(--color-success)] rounded-sm">
            <p className="text-[var(--color-success)] font-semibold">
              Thank you for reaching out! We'll get back to you soon.
            </p>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Your Name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <Input
            label="Phone Number"
            type="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            helperText="We prefer WhatsApp contact"
          />

          <Input
            label="Email (Optional)"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />

          <Textarea
            label="Message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            rows={6}
            required
          />

          <div className="flex gap-4 pt-4">
            <Button
              variant="primary"
              size="lg"
              type="submit"
              disabled={isSubmitting}
              fullWidth
            >
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </Button>
          </div>
        </form>

        {/* Note */}
        <p className="mt-6 text-[var(--text-sm)] text-[var(--color-text-secondary)] text-center">
          Prefer WhatsApp?{' '}
          <a
            href="https://wa.me/1234567890"
            className="text-[var(--color-brand-primary)] hover:underline"
          >
            Message us directly
          </a>
        </p>
      </div>
    </section>
  );
};

ContactForm.displayName = 'ContactForm';

export default ContactForm;
