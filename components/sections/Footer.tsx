import Link from '../primitives/Link';
import Icon from '../primitives/Icon';

const footerNavigation = {
  services: [
    { name: 'Group Training', href: '/training#group' },
    { name: 'Personal Training', href: '/training#personal' },
    { name: 'Sports Training', href: '/training#sports' },
    { name: 'Nutrition Guidance', href: '/nutrition' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Our Trainers', href: '/about#trainers' },
    { name: 'Careers', href: '/careers' },
    { name: 'Contact', href: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Accessibility', href: '/accessibility' },
  ],
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--color-text-primary)] text-white">
      <div className="max-w-7xl mx-auto px-[var(--space-gutter)] py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-display font-bold mb-4">
              JAS Nutri-Fit
            </h3>
            <p className="text-[var(--text-sm)] text-white/80 mb-6">
              Real journeys. Real feedback. Real <em>results</em>.
            </p>
            <div className="space-y-2 text-[var(--text-sm)]">
              <div className="flex items-start gap-2">
                <Icon name="location" size={16} className="mt-1 flex-shrink-0" />
                <span className="text-white/80">
                  541 Chestnut Street<br />
                  Lynn, MA 01904
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="phone" size={16} className="flex-shrink-0" />
                <a
                  href="tel:+1234567890"
                  className="text-white/80 hover:text-[var(--color-brand-primary)] transition-colors"
                >
                  (123) 456-7890
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Icon name="message" size={16} className="flex-shrink-0" />
                <a
                  href="mailto:info@jasnutrifit.com"
                  className="text-white/80 hover:text-[var(--color-brand-primary)] transition-colors"
                >
                  info@jasnutrifit.com
                </a>
              </div>
            </div>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-[var(--text-lg)] font-sans font-semibold mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {footerNavigation.services.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    variant="inline"
                    className="text-[var(--text-sm)] no-underline text-white/80 hover:text-[var(--color-brand-primary)]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column */}
          <div>
            <h4 className="text-[var(--text-lg)] font-sans font-semibold mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerNavigation.company.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    variant="inline"
                    className="text-[var(--text-sm)] no-underline text-white/80 hover:text-[var(--color-brand-primary)]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours & Social Column */}
          <div>
            <h4 className="text-[var(--text-lg)] font-sans font-semibold mb-4">
              Hours
            </h4>
            <div className="text-[var(--text-sm)] text-white/80 mb-6 space-y-1">
              <p>Monday - Friday: 5am - 10pm</p>
              <p>Saturday: 7am - 8pm</p>
              <p>Sunday: 8am - 6pm</p>
            </div>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/jasnutrifit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-[var(--color-brand-primary)] transition-colors"
                aria-label="Follow us on Instagram"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z"/>
                </svg>
              </a>
              <a
                href="https://tiktok.com/@jasnutrifit"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-[var(--color-brand-primary)] transition-colors"
                aria-label="Follow us on TikTok"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-[var(--text-sm)] text-white/60">
              © {currentYear} JAS Nutri-Fit. All rights reserved.
            </p>
            <div className="flex gap-6">
              {footerNavigation.legal.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  variant="inline"
                  className="text-[var(--text-sm)] no-underline text-white/60 hover:text-[var(--color-brand-primary)]"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

Footer.displayName = 'Footer';

export default Footer;
