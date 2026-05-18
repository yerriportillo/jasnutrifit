import { Trainer } from '@/data/types';
import TrainerCard from './TrainerCard';

export interface TrainerGridProps {
  trainers: Trainer[];
  title?: string;
  description?: string;
  className?: string;
}

const TrainerGrid = ({
  trainers,
  title = 'Meet The Trainers',
  description,
  className = '',
}: TrainerGridProps) => {
  if (trainers.length === 0) {
    return null;
  }

  return (
    <section className={`bg-[var(--color-bg-primary)] ${className}`}>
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

        {/* Grid - Z-Axis Cascade */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {trainers.map((trainer, index) => {
            // Z-Axis cascade pattern: alternating rotations and layering
            const rotations = ['rotate-[0.5deg]', 'rotate-[-1deg]', 'rotate-[1deg]'];
            const zIndexes = ['z-10', 'z-20', 'z-30'];
            const rotation = rotations[index % rotations.length];
            const zIndex = zIndexes[index % zIndexes.length];

            return (
              <div
                key={trainer.id}
                className={`${rotation} ${zIndex} transition-transform duration-[var(--dur-slow)] hover:rotate-0 hover:scale-[1.02] hover:z-40`}
              >
                <TrainerCard {...trainer} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

TrainerGrid.displayName = 'TrainerGrid';

export default TrainerGrid;
