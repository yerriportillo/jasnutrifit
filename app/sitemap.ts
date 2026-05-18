import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://jas-nutrifit.vercel.app';
  const lastModified = new Date();

  // Define all routes for both locales
  const routes = [
    '',
    '/about',
    '/careers',
    '/contact',
    '/nutrition',
    '/sign-up',
    '/training',
  ];

  const locales = ['en', 'es'];

  // Generate sitemap entries for all routes and locales
  const sitemapEntries: MetadataRoute.Sitemap = [];

  // Add root URLs for each locale
  sitemapEntries.push({
    url: baseUrl,
    lastModified,
    changeFrequency: 'weekly',
    priority: 1.0,
  });

  sitemapEntries.push({
    url: `${baseUrl}/es`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 1.0,
  });

  // Add all route combinations
  locales.forEach((locale) => {
    routes.forEach((route) => {
      if (route === '') return; // Skip empty route as we already added root

      const url = locale === 'en'
        ? `${baseUrl}${route}`
        : `${baseUrl}/${locale}${route}`;

      // Determine priority and change frequency based on route
      let priority = 0.8;
      let changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never' = 'weekly';

      if (route === '/about') {
        priority = 0.9;
        changeFrequency = 'monthly';
      } else if (route === '/training' || route === '/nutrition') {
        priority = 0.9;
        changeFrequency = 'weekly';
      } else if (route === '/careers') {
        priority = 0.7;
        changeFrequency = 'weekly';
      } else if (route === '/contact' || route === '/sign-up') {
        priority = 0.8;
        changeFrequency = 'monthly';
      }

      sitemapEntries.push({
        url,
        lastModified,
        changeFrequency,
        priority,
      });
    });
  });

  return sitemapEntries;
}
