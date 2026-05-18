'use client';

import { ReactNode } from 'react';
import Button from '../primitives/Button';

export type HeroVariant = 'photo-overlay' | 'split' | 'type-led';

export interface HeroProps {
  variant?: HeroVariant;
  headline: string;
  subheadline?: string;
  description?: string;
  primaryCTA?: {
    text: string;
    href: string;
  };
  secondaryCTA?: {
    text: string;
    href: string;
  };
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
}

const Hero = ({
  variant = 'type-led',
  headline,
  subheadline,
  description,
  primaryCTA,
  secondaryCTA,
  image,
  imageAlt = '',
  children,
}: HeroProps) => {
  // Photo Overlay Variant
  if (variant === 'photo-overlay' && image) {
    return (
      <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-text-primary)]/80 to-[var(--color-text-primary)]/40" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)] text-white">
          <div className="max-w-2xl">
            {subheadline && (
              <p className="text-[var(--text-lg)] text-white/90 mb-4">
                {subheadline}
              </p>
            )}
            <h1 className="text-[var(--text-7xl)] font-display mb-6">
              {headline}
            </h1>
            {description && (
              <p className="text-[var(--text-xl)] text-white/90 mb-8">
                {description}
              </p>
            )}
            <div className="flex gap-4 flex-wrap">
              {primaryCTA && (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => (window.location.href = primaryCTA.href)}
                >
                  {primaryCTA.text}
                </Button>
              )}
              {secondaryCTA && (
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => (window.location.href = secondaryCTA.href)}
                >
                  {secondaryCTA.text}
                </Button>
              )}
            </div>
            {children}
          </div>
        </div>
      </section>
    );
  }

  // Split Variant
  if (variant === 'split') {
    return (
      <section className="bg-[var(--color-bg-primary)]">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Content Side */}
            <div className="flex items-center px-[var(--space-gutter)] py-[var(--space-section)]">
              <div className="max-w-xl">
                {subheadline && (
                  <p className="text-[var(--text-lg)] text-[var(--color-brand-primary)] mb-4">
                    {subheadline}
                  </p>
                )}
                <h1 className="text-[var(--text-6xl)] font-display text-[var(--color-text-primary)] mb-6">
                  {headline}
                </h1>
                {description && (
                  <p className="text-[var(--text-lg)] text-[var(--color-text-secondary)] mb-8">
                    {description}
                  </p>
                )}
                <div className="flex gap-4 flex-wrap">
                  {primaryCTA && (
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => (window.location.href = primaryCTA.href)}
                    >
                      {primaryCTA.text}
                    </Button>
                  )}
                  {secondaryCTA && (
                    <Button
                      variant="ghost"
                      size="lg"
                      onClick={() => (window.location.href = secondaryCTA.href)}
                    >
                      {secondaryCTA.text}
                    </Button>
                  )}
                </div>
                {children}
              </div>
            </div>

            {/* Image Side */}
            {image && (
              <div className="relative min-h-[500px] lg:min-h-[600px]">
                <img
                  src={image}
                  alt={imageAlt}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // Type-Led Variant (Default)
  return (
    <section className="bg-[var(--color-bg-primary)]">
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
        <div className="max-w-4xl">
          {subheadline && (
            <p className="text-[var(--text-lg)] text-[var(--color-brand-primary)] mb-4">
              {subheadline}
            </p>
          )}
          <h1 className="text-[var(--text-7xl)] font-display text-[var(--color-text-primary)] mb-6">
            {headline}
          </h1>
          {description && (
            <p className="text-[var(--text-2xl)] text-[var(--color-text-secondary)] mb-8">
              {description}
            </p>
          )}
          {(primaryCTA || secondaryCTA) && (
            <div className="flex gap-4 flex-wrap">
              {primaryCTA && (
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => (window.location.href = primaryCTA.href)}
                >
                  {primaryCTA.text}
                </Button>
              )}
              {secondaryCTA && (
                <Button
                  variant="ghost"
                  size="lg"
                  onClick={() => (window.location.href = secondaryCTA.href)}
                >
                  {secondaryCTA.text}
                </Button>
              )}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  );
};

Hero.displayName = 'Hero';

export default Hero;
