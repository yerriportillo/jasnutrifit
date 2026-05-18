import { Review } from '@/data/types';
import ReviewCard from './ReviewCard';

export interface ReviewCarouselProps {
  reviews: Review[];
  title?: string;
  description?: string;
  className?: string;
}

const ReviewCarousel = ({
  reviews,
  title = 'Client Reviews',
  description,
  className = '',
}: ReviewCarouselProps) => {
  if (reviews.length === 0) {
    return null;
  }

  return (
    <section className={`bg-white ${className}`}>
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
        {/* Header */}
        {(title || description) && (
          <div className="mb-12 max-w-3xl">
            {title && (
              <h2 className="text-[var(--text-5xl)] font-display text-[var(--color-text-primary)] mb-4">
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

        {/* Grid of Reviews - Z-Axis Cascade */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => {
            // Z-Axis cascade pattern: alternating rotations and layering
            const rotations = ['rotate-[-1deg]', 'rotate-[0.5deg]', 'rotate-[-0.5deg]'];
            const zIndexes = ['z-10', 'z-20', 'z-30'];
            const rotation = rotations[index % rotations.length];
            const zIndex = zIndexes[index % zIndexes.length];

            return (
              <div
                key={review.id}
                className={`${rotation} ${zIndex} transition-transform duration-[var(--dur-slow)] hover:rotate-0 hover:scale-[1.02] hover:z-40`}
              >
                <ReviewCard {...review} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

ReviewCarousel.displayName = 'ReviewCarousel';

export default ReviewCarousel;
