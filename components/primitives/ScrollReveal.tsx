'use client';

import { useEffect, useRef, ReactNode } from 'react';

export interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  threshold?: number;
}

/**
 * ScrollReveal - Premium scroll entry animations
 * Uses IntersectionObserver (never scroll event listeners) for performance
 * Elements fade up from translate-y-16 blur-md opacity-0 over 900ms
 */
const ScrollReveal = ({
  children,
  delay = 0,
  className = '',
  threshold = 0.1,
}: ScrollRevealProps) => {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // Check reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      element.style.opacity = '1';
      element.style.transform = 'none';
      element.style.filter = 'none';
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Stagger animation with delay
            setTimeout(() => {
              entry.target.classList.add('animate-fade-up-blur');
              entry.target.classList.remove('opacity-0', 'translate-y-16', 'blur-md');
            }, delay);

            // Unobserve after animation triggers (one-time effect)
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold,
        rootMargin: '0px 0px -50px 0px', // Trigger slightly before element enters viewport
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [delay, threshold]);

  return (
    <div
      ref={elementRef}
      className={`opacity-0 translate-y-16 blur-md ${className}`}
      style={{
        transitionProperty: 'opacity, transform, filter',
        transitionDuration: 'var(--dur-entrance)',
        transitionTimingFunction: 'var(--ease-premium)',
      }}
    >
      {children}
    </div>
  );
};

ScrollReveal.displayName = 'ScrollReveal';

export default ScrollReveal;
