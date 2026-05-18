'use client';

import Script from 'next/script';

interface StructuredDataProps {
  type?: 'organization' | 'local-business' | 'webpage';
}

export default function StructuredData({ type = 'local-business' }: StructuredDataProps) {
  const baseUrl = 'https://jas-nutrifit.vercel.app';

  const organizationData = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'JAS Nutri-Fit',
    url: baseUrl,
    logo: `${baseUrl}/og-image.svg`,
    description: 'Bilingual fitness community offering training, nutrition guidance, and personalized coaching in Lynn, Massachusetts.',
    foundingDate: '2010',
    sameAs: [
      // Add social media URLs when available
      // 'https://www.facebook.com/jasnutrifit',
      // 'https://www.instagram.com/jasnutrifit',
    ],
  };

  const localBusinessData = {
    '@context': 'https://schema.org',
    '@type': 'HealthAndBeautyBusiness',
    '@id': baseUrl,
    name: 'JAS Nutri-Fit',
    image: `${baseUrl}/og-image.svg`,
    url: baseUrl,
    telephone: '+1-234-567-890', // Update with actual phone number
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '541 Chestnut Street',
      addressLocality: 'Lynn',
      addressRegion: 'MA',
      postalCode: '01904',
      addressCountry: 'US',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 42.4663169,
      longitude: -70.9802828,
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '05:00',
        closes: '22:00',
      },
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Saturday', 'Sunday'],
        opens: '07:00',
        closes: '20:00',
      },
    ],
    servesCuisine: 'Nutrition Guidance',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Fitness Services',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Personal Training',
            description: 'One-on-one bilingual personal training sessions',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Group Classes',
            description: 'Group fitness classes in English and Spanish',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Nutrition Coaching',
            description: 'Personalized nutrition plans and coaching',
          },
        },
      ],
    },
    amenityFeature: [
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Bilingual Services',
        value: true,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Personal Training',
        value: true,
      },
      {
        '@type': 'LocationFeatureSpecification',
        name: 'Nutrition Coaching',
        value: true,
      },
    ],
  };

  const webpageData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'JAS Nutri-Fit - Community Gym in Lynn, MA',
    description: 'Real journeys. Real feedback. Real results. Bilingual fitness community offering training, nutrition guidance, and personalized coaching.',
    url: baseUrl,
    inLanguage: ['en', 'es'],
    isPartOf: {
      '@type': 'WebSite',
      name: 'JAS Nutri-Fit',
      url: baseUrl,
    },
  };

  let structuredData;
  if (type === 'organization') {
    structuredData = organizationData;
  } else if (type === 'local-business') {
    structuredData = localBusinessData;
  } else {
    structuredData = webpageData;
  }

  return (
    <Script
      id={`structured-data-${type}`}
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData),
      }}
    />
  );
}
