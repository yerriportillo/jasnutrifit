'use client';

import { ReactNode } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';

type SectionVariant = 'default' | 'gradient-brand' | 'gradient-nutrition' | 'gradient-sports' | 'colored';

interface SectionProps {
  children: ReactNode;
  variant?: SectionVariant;
  className?: string;
  id?: string;
}

const Section = ({
  children,
  variant = 'default',
  className = '',
  id
}: SectionProps) => {
  // Determine if this section should use dark theme
  // Dark theme = white cards/components on colored backgrounds
  const isDarkTheme = variant !== 'default';

  const variantClasses: Record<SectionVariant, string> = {
    default: '',
    'gradient-brand': 'gradient-brand text-white',
    'gradient-nutrition': 'gradient-nutrition text-white',
    'gradient-sports': 'gradient-sports text-white',
    colored: 'text-white',
  };

  return (
    <section
      id={id}
      className={`${variantClasses[variant]} ${className}`}
    >
      <ThemeProvider theme={isDarkTheme ? 'dark' : 'light'}>
        {children}
      </ThemeProvider>
    </section>
  );
};

Section.displayName = 'Section';

export default Section;
