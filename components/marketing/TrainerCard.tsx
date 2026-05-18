'use client';

import { Trainer } from '@/data/types';
import Card from '../primitives/Card';
import Badge from '../primitives/Badge';

export interface TrainerCardProps extends Trainer {
  className?: string;
}

const TrainerCard = ({
  name,
  photo,
  role,
  bio,
  quote,
  countryOfOrigin,
  languages,
  specialties,
  className = '',
}: TrainerCardProps) => {
  return (
    <Card variant="bezel" className={`group h-full ${className}`}>
      {/* Trainer Photo */}
      <div className="relative overflow-hidden rounded-[var(--radius-lg)] mb-4 aspect-[3/4]">
        {photo && (
          <img
            src={photo}
            alt={name}
            className="w-full h-full object-cover transition-transform duration-[var(--dur-slow)] group-hover:scale-105"
          />
        )}
        {!photo && (
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-text-secondary)] to-[var(--color-text-tertiary)] flex items-center justify-center text-white">
            <span className="text-6xl font-display font-semibold">{name.charAt(0)}</span>
          </div>
        )}
      </div>

      {/* Name and Role */}
      <div className="mb-3">
        <h3 className="text-[var(--text-2xl)] font-display text-[var(--color-text-primary)] mb-1">
          {name}
        </h3>
        <p className="text-[var(--text-base)] text-[var(--color-brand-primary)] font-semibold">
          {role}
        </p>
      </div>

      {/* Badges */}
      <div className="flex gap-2 flex-wrap mb-4">
        {countryOfOrigin && (
          <Badge variant="country-flag" flag={countryOfOrigin} size="sm">
            {countryOfOrigin}
          </Badge>
        )}
        {languages.length > 1 && (
          <Badge variant="language" size="sm">
            Bilingual
          </Badge>
        )}
      </div>

      {/* Quote */}
      {quote && (
        <blockquote className="text-[var(--text-base)] text-[var(--color-text-primary)] italic mb-4 border-l-4 border-[var(--color-brand-primary)] pl-4">
          &ldquo;{quote}&rdquo;
        </blockquote>
      )}

      {/* Bio */}
      <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)] mb-4 line-clamp-3">
        {bio}
      </p>

      {/* Specialties */}
      {specialties && specialties.length > 0 && (
        <div className="mt-auto pt-4 border-t border-[var(--color-text-secondary)]/20">
          <p className="text-[var(--text-xs)] text-[var(--color-text-secondary)] font-semibold mb-2">
            SPECIALTIES
          </p>
          <div className="flex gap-2 flex-wrap">
            {specialties.slice(0, 3).map((specialty, index) => (
              <span
                key={index}
                className="text-[var(--text-xs)] text-[var(--color-text-primary)] bg-[var(--color-bg-primary)] px-2 py-1 rounded-sm"
              >
                {specialty}
              </span>
            ))}
          </div>
        </div>
      )}
    </Card>
  );
};

TrainerCard.displayName = 'TrainerCard';

export default TrainerCard;
