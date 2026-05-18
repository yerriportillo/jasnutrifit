import { Job } from '@/data/types';
import JobCard from './JobCard';

export interface JobGridProps {
  jobs: Job[];
  title?: string;
  description?: string;
  className?: string;
}

const JobGrid = ({
  jobs,
  title = 'Open Positions',
  description,
  className = '',
}: JobGridProps) => {
  // Filter only active jobs
  const activeJobs = jobs.filter((job) => job.isActive);

  if (activeJobs.length === 0) {
    return (
      <section className={`bg-[var(--color-bg-primary)] ${className}`}>
        <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-[var(--space-section)]">
          <div className="text-center">
            <h2 className="text-[var(--text-4xl)] font-display text-[var(--color-text-primary)] mb-4">
              No Open Positions
            </h2>
            <p className="text-[var(--text-lg)] text-[var(--color-text-secondary)]">
              We don't have any openings right now, but check back soon!
            </p>
          </div>
        </div>
      </section>
    );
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

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeJobs.map((job) => (
            <JobCard key={job.id} {...job} />
          ))}
        </div>
      </div>
    </section>
  );
};

JobGrid.displayName = 'JobGrid';

export default JobGrid;
