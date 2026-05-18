import NextLink from 'next/link';
import { AnchorHTMLAttributes, ReactNode } from 'react';

export type LinkVariant = 'inline' | 'arrow' | 'icon';

export interface LinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
  variant?: LinkVariant;
  children: ReactNode;
  external?: boolean;
  icon?: ReactNode;
}

const Link = ({
  href,
  variant = 'inline',
  children,
  className = '',
  external = false,
  icon,
  ...props
}: LinkProps) => {
  const baseStyles = `
    font-sans
    transition-all duration-[var(--dur-base)] ease-[var(--ease-out-expo)]
    focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-primary)] focus:ring-offset-4
    rounded-sm
  `;

  const variantStyles: Record<LinkVariant, string> = {
    inline: `
      text-[var(--color-brand-primary)]
      underline decoration-2 underline-offset-4
      decoration-[var(--color-brand-primary)]/40
      hover:text-[var(--color-brand-primary-hover)]
      hover:decoration-[var(--color-brand-primary)]
      hover:underline-offset-2
    `,
    arrow: `
      inline-flex items-center gap-2
      text-[var(--color-text-primary)]
      font-semibold
      hover:text-[var(--color-brand-primary-hover)]
      group
    `,
    icon: `
      inline-flex items-center gap-2
      text-[var(--color-text-primary)]
      hover:text-[var(--color-brand-primary-hover)]
      hover:gap-3
    `,
  };

  const content = (
    <>
      {icon && variant === 'icon' && <span className="flex-shrink-0">{icon}</span>}
      <span>{children}</span>
      {variant === 'arrow' && (
        <span
          className="inline-block transition-transform duration-[var(--dur-base)] group-hover:translate-x-1"
          aria-hidden="true"
        >
          →
        </span>
      )}
    </>
  );

  const combinedClassName = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        className={combinedClassName}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {content}
      </a>
    );
  }

  return (
    <NextLink href={href} className={combinedClassName} {...props}>
      {content}
    </NextLink>
  );
};

Link.displayName = 'Link';

export default Link;
