import { ElementType, ComponentPropsWithoutRef } from 'react';

export type CardVariant = 'default' | 'elevated' | 'bezel' | 'floating' | 'photo-overlay' | 'pricing';

type PolymorphicProps<E extends ElementType> = {
  as?: E;
  variant?: CardVariant;
  children: React.ReactNode;
  className?: string;
} & ComponentPropsWithoutRef<E>;

export type CardProps<E extends ElementType = 'div'> = PolymorphicProps<E>;

function Card<E extends ElementType = 'div'>({
  as,
  variant = 'bezel',
  children,
  className = '',
  ...props
}: PolymorphicProps<E>) {
  const Component = as || 'div';

  // Premium motion - GPU optimized
  const baseMotion = `
    motion-premium
    will-change-transform
  `;

  const variantStyles: Record<CardVariant, string> = {
    // Double-Bezel Architecture - Primary Card Style
    bezel: `
      bg-[var(--color-bg-secondary)]
      border border-black/[0.04]
      rounded-[var(--radius-bezel-outer)]
      p-6
      shadow-[var(--shadow-ambient)]
    `,

    // Floating Components - Soft Structuralism
    floating: `
      bg-[var(--color-bg-primary)]
      rounded-[var(--radius-lg)]
      p-6
      shadow-[var(--shadow-ambient-lg)]
      hover:shadow-[var(--shadow-ambient-xl)]
      hover:-translate-y-2
      hover:scale-[1.01]
    `,

    // Elevated with Diffused Shadow
    elevated: `
      bg-[var(--color-bg-elevated)]
      rounded-[var(--radius-lg)]
      p-6
      shadow-[var(--shadow-ambient)]
      border border-black/[0.02]
      hover:-translate-y-2
      hover:shadow-[var(--shadow-ambient-lg)]
    `,

    // Simple Default
    default: `
      bg-[var(--color-bg-primary)]
      rounded-[var(--radius-lg)]
      p-6
      border border-black/[0.04]
      shadow-[var(--shadow-ambient-sm)]
    `,

    // Photo Overlay
    'photo-overlay': `
      relative
      overflow-hidden
      rounded-[var(--radius-lg)]
      min-h-[320px]
    `,

    // Premium Pricing Card
    pricing: `
      bg-[var(--color-bg-primary)]
      border-2 border-[var(--color-brand-primary)]
      rounded-[var(--radius-bezel-outer)]
      p-8
      shadow-[var(--shadow-ambient-lg)]
      hover:-translate-y-2
      hover:shadow-[var(--shadow-ambient-xl)]
      hover:border-[var(--color-brand-accent)]
    `,
  };

  return (
    <Component
      className={`${baseMotion} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}

Card.displayName = 'Card';

export default Card;
