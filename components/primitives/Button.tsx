'use client';

import { ButtonHTMLAttributes, forwardRef } from 'react';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'outline';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      className = '',
      children,
      disabled = false,
      ...props
    },
    ref
  ) => {
    // Premium rounded-full pill base
    const baseStyles = `
      inline-flex items-center justify-center
      font-sans font-semibold
      rounded-full
      motion-premium
      will-change-transform
      focus:outline-none focus:ring-2 focus:ring-offset-4
      disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    `;

    const variantStyles = {
      primary: `
        bg-[var(--color-brand-primary)]
        text-[var(--color-text-inverse)]
        shadow-[var(--shadow-ambient)]
        hover:bg-[var(--color-brand-deep)]
        hover:-translate-y-1
        hover:shadow-[var(--shadow-ambient-lg)]
        hover:scale-[1.02]
        focus:ring-[var(--color-brand-primary)]/20
        active:scale-[0.98]
        active:translate-y-0
      `,
      secondary: `
        bg-[var(--color-text-primary)]
        text-[var(--color-text-inverse)]
        shadow-[var(--shadow-ambient)]
        hover:bg-[var(--color-text-secondary)]
        hover:-translate-y-1
        hover:shadow-[var(--shadow-ambient-lg)]
        hover:scale-[1.02]
        focus:ring-[var(--color-text-primary)]/20
        active:scale-[0.98]
        active:translate-y-0
      `,
      outline: `
        bg-transparent
        text-[var(--color-text-primary)]
        border-2 border-[var(--color-text-primary)]/10
        hover:border-[var(--color-brand-primary)]
        hover:text-[var(--color-brand-primary)]
        hover:bg-[var(--color-brand-primary)]/5
        focus:ring-[var(--color-brand-primary)]/20
        active:scale-[0.98]
      `,
      ghost: `
        bg-transparent
        text-[var(--color-text-primary)]
        hover:text-[var(--color-brand-primary)]
        hover:bg-[var(--color-brand-primary)]/5
        focus:ring-[var(--color-brand-primary)]/20
      `,
    };

    const sizeStyles = {
      sm: 'px-5 py-2 text-[var(--text-sm)]',
      md: 'px-6 py-3 text-[var(--text-base)]',
      lg: 'px-8 py-4 text-[var(--text-lg)]',
      xl: 'px-10 py-5 text-[var(--text-xl)]',
    };

    const widthStyle = fullWidth ? 'w-full' : '';

    return (
      <button
        ref={ref}
        disabled={disabled}
        className={`
          ${baseStyles}
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${widthStyle}
          ${className}
        `}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
