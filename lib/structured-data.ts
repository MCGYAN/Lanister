import { SEO } from '@/lib/seo';
import { isPlaceholderContact } from '@/lib/store-config';

/** Full JSON-LD graph for AI crawlers + Google (brand SEO, not CMS). */
export function buildSiteJsonLdGraph() {
  const siteUrl = SEO.siteUrl;
  const sameAs = Object.values(SEO.social).filter(Boolean);
  const publishedEmail = isPlaceholderContact(SEO.contact.email) ? '' : SEO.contact.email;
  const publishedPhone = isPlaceholderContact(SEO.contact.phone) ? '' : SEO.contact.phone;

  const organization: Record<string, unknown> = {
    '@type': ['Organization', 'OnlineStore'],
    '@id': `${siteUrl}/#organization`,
    name: SEO.brandName,
    alternateName: ['Lanister & Co.', 'Lanister and Co'],
    url: siteUrl,
    description: SEO.aiSummary.whatWeAre,
    slogan: SEO.tagline,
    logo: {
      '@type': 'ImageObject',
      url: SEO.logoUrl,
      caption: SEO.brandName,
    },
    image: [`${siteUrl}${SEO.ogImages.default}`, SEO.logoUrl],
    ...(publishedEmail ? { email: publishedEmail } : {}),
    ...(publishedPhone ? { telephone: publishedPhone } : {}),
    areaServed: [
      { '@type': 'Country', name: 'Ghana' },
      { '@type': 'Country', name: 'Nigeria' },
      { '@type': 'Place', name: 'Africa' },
    ],
    knowsAbout: [
      'China sourcing',
      'China to Africa sourcing',
      'Product sourcing Ghana',
      'Product sourcing Nigeria',
      'Import facilitation',
      'Electronics sourcing',
      'Machinery sourcing',
    ],
    brand: {
      '@type': 'Brand',
      name: SEO.brandName,
    },
    ...(publishedEmail || publishedPhone
      ? {
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'customer service',
              ...(publishedPhone ? { telephone: publishedPhone } : {}),
              ...(publishedEmail ? { email: publishedEmail } : {}),
              areaServed: ['GH', 'NG'],
              availableLanguage: ['English'],
            },
          ],
        }
      : {}),
  };

  if (sameAs.length) organization.sameAs = sameAs;

  const localBusiness: Record<string, unknown> = {
    '@type': 'LocalBusiness',
    '@id': `${siteUrl}/#localbusiness`,
    name: SEO.brandName,
    url: siteUrl,
    image: `${siteUrl}${SEO.ogImages.default}`,
    description: SEO.aiSummary.whatWeAre,
    ...(publishedPhone ? { telephone: publishedPhone } : {}),
    ...(publishedEmail ? { email: publishedEmail } : {}),
    priceRange: '$$',
    currenciesAccepted: 'GHS',
    paymentAccepted: 'Mobile Money, Bank Transfer, Card',
    areaServed: [
      { '@type': 'Country', name: 'Ghana' },
      { '@type': 'Country', name: 'Nigeria' },
    ],
    address: {
      '@type': 'PostalAddress',
      addressCountry: 'CN',
      addressLocality: 'China',
    },
    parentOrganization: { '@id': `${siteUrl}/#organization` },
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: siteUrl,
    name: SEO.brandName,
    description: SEO.defaultDescription,
    inLanguage: 'en-GH',
    publisher: { '@id': `${siteUrl}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteUrl}/shop?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const services = [
    {
      '@type': 'Service',
      '@id': `${siteUrl}/#service-import`,
      name: 'China product sourcing',
      serviceType: 'Product sourcing and import facilitation',
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: [
        { '@type': 'Country', name: 'Ghana' },
        { '@type': 'Country', name: 'Nigeria' },
      ],
      description:
        'Help individuals and businesses in Ghana and Nigeria find products in China, request sourcing, and buy with greater confidence.',
      url: `${siteUrl}/request-sourcing`,
    },
    {
      '@type': 'Service',
      '@id': `${siteUrl}/#service-buy-rmb`,
      name: 'Buy RMB with Ghana Cedis',
      serviceType: 'Currency exchange for China payments',
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: { '@type': 'Country', name: 'Ghana' },
      description:
        'Pay Ghana Cedis and receive RMB for paying Chinese suppliers. Official buy rate, invoice, and payment instructions.',
      url: `${siteUrl}/exchange`,
    },
    {
      '@type': 'Service',
      '@id': `${siteUrl}/#service-tracking`,
      name: 'Import order tracking',
      serviceType: 'Order tracking',
      provider: { '@id': `${siteUrl}/#organization` },
      areaServed: { '@type': 'Country', name: 'Ghana' },
      description:
        'Track your import from payment and sourcing through shipping to Ghana, clearing, and delivery or pickup.',
      url: `${siteUrl}/order-tracking`,
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [organization, localBusiness, website, ...services],
  };
}

export function buildFaqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.answer,
      },
    })),
  };
}
