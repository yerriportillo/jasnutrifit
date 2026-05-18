import { Program } from '@/data/types';
import ProgramCard from './ProgramCard';

export interface ProgramGridProps {
  programs: Program[];
  title?: string;
  description?: string;
  category?: 'group' | 'personal' | 'sports' | 'nutrition';
  className?: string;
}

const ProgramGrid = ({
  programs,
  title = 'Our Programs',
  description,
  category,
  className = '',
}: ProgramGridProps) => {
  const filteredPrograms = programs.filter((program) => {
    const matchesCategory = category ? program.category === category : true;
    return program.isActive && matchesCategory;
  });

  if (filteredPrograms.length === 0) {
    return null;
  }

  return (
    <section className={`bg-[var(--color-bg-secondary)] ${className}`}>
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-32">
        {/* Header */}
        {(title || description) && (
          <div className="mb-16 max-w-3xl">
            {title && (
              <h2 className="type-headline text-[var(--color-text-primary)] mb-6">
                {title}
              </h2>
            )}

            {description && (
              <p className="text-[var(--text-xl)] text-[var(--color-text-secondary)] leading-[var(--leading-relaxed)]">
                {description}
              </p>
            )}
          </div>
        )}

        {/* Simple 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {filteredPrograms.map((program, index) => {
            const staggerDelay = index * 50;

            return (
              <div
                key={program.id}
                className="group"
                style={{ animationDelay: `${staggerDelay}ms` }}
              >
                <ProgramCard {...program} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

ProgramGrid.displayName = 'ProgramGrid';

export default ProgramGrid;
