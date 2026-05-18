import { Job } from '@/data/types';
import Card from '../primitives/Card';
import Badge from '../primitives/Badge';
import Button from '../primitives/Button';

export interface JobCardProps extends Job {
  className?: string;
}

const JobCard = ({
  title,
  department,
  type,
  description,
  location,
  postedDate,
  className = '',
}: JobCardProps) => {
  const departmentColors: Record<string, string> = {
    training: 'bg-[var(--color-brand-primary)]',
    nutrition: 'bg-[var(--color-success)]',
    operations: 'bg-[var(--color-text-secondary)]',
    management: 'bg-[var(--color-text-primary)]',
  };

  return (
    <Card variant="elevated" className={`flex flex-col ${className}`}>
      {/* Department Badge */}
      <div className="flex items-start justify-between mb-4">
        <Badge variant="role" size="md" className={departmentColors[department]}>
          {department.charAt(0).toUpperCase() + department.slice(1)}
        </Badge>
        <span className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
          {type
            .split('-')
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join('-')}
        </span>
      </div>

      {/* Job Title */}
      <h3 className="text-[var(--text-2xl)] font-display text-[var(--color-text-primary)] mb-3">
        {title}
      </h3>

      {/* Location */}
      <p className="text-[var(--text-base)] text-[var(--color-text-secondary)] mb-4 flex items-center gap-2">
        <svg
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
        {location}
      </p>

      {/* Description */}
      <p className="text-[var(--text-base)] text-[var(--color-text-primary)] mb-6 line-clamp-3 flex-1">
        {description}
      </p>

      {/* Footer */}
      <div className="mt-auto pt-4 border-t border-[var(--color-text-secondary)]/20 flex items-center justify-between">
        <span className="text-[var(--text-sm)] text-[var(--color-text-secondary)]">
          Posted{' '}
          {new Date(postedDate).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
          })}
        </span>
        <Button variant="ghost" size="sm">
          View Details
        </Button>
      </div>
    </Card>
  );
};

JobCard.displayName = 'JobCard';

export default JobCard;
