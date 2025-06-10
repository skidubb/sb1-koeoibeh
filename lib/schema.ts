import { SITE_CONFIG } from './constants';

export function generatePersonSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Scott', // Replace with the actual name
    jobTitle: 'Founder & Principal',
    worksFor: {
      '@type': 'Organization',
      name: SITE_CONFIG.name
    },
    description: 'Strategic consultant specializing in AI-infused growth, GTM, and product-led strategy.',
    sameAs: [
      'https://linkedin.com/in/scottcardinal', // Replace with actual social profiles
      'https://twitter.com/scottcardinal'
    ]
  };
}

export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    contactPoint: {
      '@type': 'ContactPoint',
      email: SITE_CONFIG.contactEmail,
      contactType: 'customer service'
    },
    description: SITE_CONFIG.description
  };
}

export function generateServiceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Business Consulting',
    provider: {
      '@type': 'Organization',
      name: SITE_CONFIG.name
    },
    description: 'Strategic consulting services including digital transformation, GTM strategy, and product strategy.',
    areaServed: 'Worldwide'
  };
}