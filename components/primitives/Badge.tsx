export type BadgeVariant = 'country-flag' | 'language' | 'role';
export type BadgeSize = 'sm' | 'md' | 'lg';

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
  className?: string;
  flag?: string; // Country ISO code for flag emoji (e.g., 'DO', 'MX', 'PR')
  ariaLabel?: string;
}

// Helper to convert country code to flag emoji
const getFlagEmoji = (countryCode: string): string => {
  if (!countryCode || countryCode.length !== 2) return '';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
};

const Badge = ({
  variant = 'role',
  size = 'md',
  children,
  className = '',
  flag,
  ariaLabel,
}: BadgeProps) => {
  const baseStyles = `
    inline-flex items-center gap-2
    font-sans font-medium
    rounded-full
    transition-all duration-[var(--dur-fast)]
    whitespace-nowrap
  `;

  const variantStyles: Record<BadgeVariant, string> = {
    'country-flag': `
      bg-[var(--color-text-secondary)]/10
      text-[var(--color-text-primary)]
      border border-[var(--color-text-secondary)]/20
    `,
    language: `
      bg-[var(--color-brand-primary)]
      text-white
      font-semibold
    `,
    role: `
      bg-[var(--color-text-secondary)]
      text-white
    `,
  };

  const sizeStyles: Record<BadgeSize, string> = {
    sm: 'px-2 py-0.5 text-[var(--text-xs)]',
    md: 'px-3 py-1 text-[var(--text-sm)]',
    lg: 'px-4 py-1.5 text-[var(--text-base)]',
  };

  const flagEmoji = flag ? getFlagEmoji(flag) : null;

  return (
    <span
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      aria-label={ariaLabel}
      role="status"
    >
      {flagEmoji && <span aria-hidden="true">{flagEmoji}</span>}
      {children}
    </span>
  );
};

Badge.displayName = 'Badge';

export default Badge;
