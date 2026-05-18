'use client';

import { Program } from '@/data/types';
import Card from '../primitives/Card';
import Button from '../primitives/Button';

export interface ProgramCardProps extends Program {
  className?: string;
}

const ProgramCard = ({
  name,
  category,
  description,
  features,
  image,
  duration,
  className = '',
}: ProgramCardProps) => {
  const categoryGradients: Record<string, string> = {
    group: 'gradient-brand',
    personal: 'gradient-personal',
    sports: 'gradient-sports',
    nutrition: 'gradient-warning',
  };

  return (
    <Card variant="floating" className={`flex flex-col overflow-hidden h-full ${className}`}>
      {/* Image or Gradient Placeholder */}
      <div className="relative h-56 -mx-6 -mt-6 mb-6 overflow-hidden">
        {image && (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-[var(--dur-slow)] hover:scale-105"
          />
        )}
        <div className={`absolute inset-0 ${categoryGradients[category]} ${image ? 'opacity-0' : 'opacity-100'}`} />
      </div>

      {/* Header */}
      <div className="mb-4">
        <h3 className="text-[var(--text-2xl)] font-display text-[var(--color-text-primary)] mb-2">
          {name}
        </h3>
        {duration && (
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
            {duration}
          </p>
        )}
      </div>

      {/* Description */}
      <p className="text-[var(--text-base)] text-[var(--color-text-primary)] mb-6">
        {description}
      </p>

      {/* Features */}
      {features && features.length > 0 && (
        <div className="mb-6 flex-1">
          <ul className="space-y-2 list-disc list-inside">
            {features.slice(0, 4).map((feature, index) => (
              <li
                key={index}
                className="text-[var(--text-sm)] text-[var(--color-text-secondary)]"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* CTA */}
      <div className="mt-auto">
        <Button variant="primary" size="md" fullWidth>
          Learn More
        </Button>
      </div>
    </Card>
  );
};

ProgramCard.displayName = 'ProgramCard';

export default ProgramCard;
