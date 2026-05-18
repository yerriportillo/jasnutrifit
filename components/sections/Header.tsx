'use client';

import { useState } from 'react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import Link from '../primitives/Link';
import Button from '../primitives/Button';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Training', href: '/training' },
  { name: 'Nutrition', href: '/nutrition' },
  { name: 'About', href: '/about' },
  { name: 'Careers', href: '/careers' },
  { name: 'Contact', href: '/contact' },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const currentLocale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const toggleLanguage = () => {
    const newLocale = currentLocale === 'en' ? 'es' : 'en';

    // Remove current locale from pathname if it exists
    const pathnameWithoutLocale = pathname.replace(/^\/(en|es)/, '') || '/';

    // Build new path with new locale
    const newPath = newLocale === 'en'
      ? pathnameWithoutLocale  // English doesn't need prefix with 'as-needed'
      : `/${newLocale}${pathnameWithoutLocale}`;

    router.push(newPath);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 pt-6 px-4">
      {/* Floating Glass Pill Navigation - Accessibility: Increased opacity for better text contrast */}
      <div className="max-w-6xl mx-auto glass-strong rounded-full shadow-[var(--shadow-ambient-lg)]">
        <div className="flex items-center justify-between h-16 px-6">
          {/* Logo */}
          <Link href="/" variant="inline" className="no-underline flex-shrink-0">
            <span className="text-xl font-display font-bold text-[var(--color-text-primary)]">
              JAS Nutri-Fit
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 flex-1 justify-center" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                variant="inline"
                className="text-[var(--text-sm)] no-underline text-[var(--color-text-primary)] hover:text-[var(--color-brand-primary)] font-medium transition-colors duration-[var(--dur-base)]"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            <button
              onClick={toggleLanguage}
              className="text-[var(--text-sm)] px-3 py-1.5 rounded-full text-[var(--color-text-secondary)] hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-bg-secondary)] transition-all duration-[var(--dur-base)] font-medium"
              aria-label="Toggle language"
            >
              {currentLocale === 'en' ? 'ES' : 'EN'}
            </button>
            <Button variant="primary" size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-[var(--color-text-primary)] hover:text-[var(--color-brand-primary)] transition-colors duration-[var(--dur-base)]"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {isMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Navigation - Floating Dropdown */}
        {isMenuOpen && (
          <nav
            className="lg:hidden mt-4 p-4 bg-[var(--color-bg-primary)]/95 backdrop-blur-xl rounded-3xl border border-black/[0.06] shadow-[var(--shadow-ambient)]"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-3">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  variant="inline"
                  className="text-[var(--text-base)] no-underline text-[var(--color-text-primary)] hover:text-[var(--color-brand-primary)] py-2 px-3 rounded-xl hover:bg-[var(--color-bg-secondary)] transition-all duration-[var(--dur-base)]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-3 mt-3 border-t border-[var(--color-text-secondary)]/10">
                <button
                  onClick={toggleLanguage}
                  className="text-[var(--text-sm)] py-2 px-3 rounded-xl text-[var(--color-text-secondary)] hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-bg-secondary)] transition-all duration-[var(--dur-base)] text-left font-medium"
                  aria-label="Toggle language"
                >
                  Language: {currentLocale === 'en' ? 'English' : 'Español'}
                </button>
                <Button variant="primary" size="md" fullWidth>
                  Get Started
                </Button>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

Header.displayName = 'Header';

export default Header;
