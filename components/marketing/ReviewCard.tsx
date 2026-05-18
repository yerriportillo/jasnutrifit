'use client';

import { Review } from '@/data/types';
import Card from '../primitives/Card';
import Badge from '../primitives/Badge';

export interface ReviewCardProps extends Review {
  className?: string;
}

const ReviewCard = ({
  author,
  authorPhoto,
  rating,
  content,
  date,
  isVerified,
  className = '',
}: ReviewCardProps) => {
  const stars = Array.from({ length: 5 }, (_, i) => i < rating);

  return (
    <Card variant="elevated" className={`h-full ${className}`}>
      {/* Rating Stars */}
      <div className="flex gap-1 mb-4">
        {stars.map((filled, index) => (
          <svg
            key={index}
            className="w-5 h-5"
            fill={filled ? 'var(--color-brand-primary)' : 'none'}
            stroke={filled ? 'var(--color-brand-primary)' : 'var(--color-text-secondary)'}
            strokeWidth="1"
            viewBox="0 0 24 24"
          >
            <path d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
          </svg>
        ))}
      </div>

      {/* Review Content */}
      <p className="text-[var(--text-base)] text-[var(--color-text-primary)] mb-6">
        {content}
      </p>

      {/* Author Info */}
      <div className="flex items-center gap-3 mt-auto pt-4 border-t border-[var(--color-text-secondary)]/20">
        {authorPhoto && (
          <img
            src={authorPhoto}
            alt={author}
            className="w-12 h-12 rounded-full object-cover"
          />
        )}
        {!authorPhoto && (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-brand-primary)] to-[var(--color-brand-primary-hover)] flex items-center justify-center text-white font-display font-semibold text-lg">
            {author.charAt(0)}
          </div>
        )}
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-[var(--text-base)] font-semibold text-[var(--color-text-primary)]">
              {author}
            </p>
            {isVerified && (
              <Badge variant="role" size="sm">
                Verified Member
              </Badge>
            )}
          </div>
          <p className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
            {new Date(date).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </div>
    </Card>
  );
};

ReviewCard.displayName = 'ReviewCard';

export default ReviewCard;
