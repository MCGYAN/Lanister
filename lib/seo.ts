/**
 * Central SEO config for Lanister & Co.
 * Brand SEO always wins over CMS display settings.
 * Override URL/name only via NEXT_PUBLIC_APP_URL and NEXT_PUBLIC_SITE_NAME.
 */

import { STORE_SEO_KEYWORDS } from './store-config';
import { absoluteSiteLogoUrl, SITE_LOGO_LIGHT_BG_PATH } from './brand';

/** Valid absolute URL for metadataBase / sitemap. */
function resolveSiteUrl(raw: string | undefined): string {
  const fallback = 'https://yourdomain.com';
  const trimmed = raw?.trim();
  if (!trimmed) return fallback;
  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const u = new URL(withProtocol);
    if (/localhost|127\.0\.0\.1/i.test(u.hostname)) return fallback;
    return u.origin;
  } catch {
    return fallback;
  }
}

const SITE_URL = resolveSiteUrl(process.env.NEXT_PUBLIC_APP_URL);
const SITE_NAME = (process.env.NEXT_PUBLIC_SITE_NAME || 'Lanister & Co.').trim() || 'Lanister & Co.';

const TAGLINE = 'Your Sourcing Partner in China.';
const TAGLINE_LONG =
  'Lanister & Co. connects individuals and businesses in Ghana and Nigeria with Chinese manufacturers and suppliers, helping you source quality products at competitive prices.';

const DEFAULT_DESCRIPTION =
  'Reliable product sourcing from China for Africa. Lanister & Co. helps individuals and businesses in Ghana and Nigeria source products from Chinese manufacturers and suppliers.';

export const SEO = {
  siteUrl: SITE_URL,
  siteName: SITE_NAME,
  siteNameFull: SITE_NAME,
  brandName: SITE_NAME,
  tagline: TAGLINE,
  taglineLong: TAGLINE_LONG,

  defaultTitle: `${SITE_NAME} | Source Smarter. Buy With Confidence.`,
  defaultDescription: DEFAULT_DESCRIPTION,

  keywords: [
    ...STORE_SEO_KEYWORDS,
    SITE_NAME,
    'China sourcing Ghana',
    'China sourcing Africa',
    'import from China to Ghana',
    'product sourcing China',
    'supplier search China',
  ],

  aiSummary: {
    whatWeAre:
      'Lanister & Co. is a China-to-Africa sourcing partner based in China. We connect individuals and businesses in Ghana and Nigeria with Chinese manufacturers and suppliers.',
    services: [
      'Source products from Chinese manufacturers and suppliers',
      'Find and verify options based on product, budget, and requirements',
      'Connect buyers with manufacturers for communication and negotiation',
      'Browse listed products or request a product that is not in the shop',
    ],
    whoFor:
      'Individuals and businesses in Ghana, Nigeria, and across Africa who want to buy products from China with less confusion and stress.',
    locations: 'Based in China. Serving Ghana, Nigeria and Africa.',
    differentiators: [
      'A sourcing partner, not only an online shop',
      'Clear next steps for buying listed products or requesting a product',
      'Simple English and a focus on confidence before purchase',
    ],
  },

  defaultOgImagePath: `${SITE_URL}/og/flyer.jpg`,
  ogImages: {
    default: '/og/flyer.jpg',
    twitter: '/og/twitter.jpg',
    square: '/og/square.jpg',
    buyRmb: '/og/buy-rmb.jpg',
    dynamic: '/opengraph-image',
  },
  logoUrl: absoluteSiteLogoUrl(SITE_URL),
  logoLightBgPath: SITE_LOGO_LIGHT_BG_PATH,

  locale: 'en_GH',
  language: 'en',

  contact: {
    phone: '+233 508 433 782',
    whatsapp: '+233 508 433 782',
    email: 'kelvinlanister333@gmail.com',
    country: 'CN',
    areaServed: 'Ghana, Nigeria and Africa',
  },

  social: {
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || 'https://www.facebook.com/thelanister_official',
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || 'https://www.instagram.com/thelanister_official/',
    twitter: process.env.NEXT_PUBLIC_SOCIAL_TWITTER || '',
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || '',
    tiktok: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || 'https://www.tiktok.com/@thelanister_official',
  },

  pages: {
    home: {
      title: 'Source Smarter. Buy With Confidence.',
      description: DEFAULT_DESCRIPTION,
    },
    shop: {
      title: 'Shop products',
      description:
        'Discover products that could help your business grow. View details, then inquire or order with a clear next step.',
    },
    categories: {
      title: 'Shop by category',
      description: 'Browse product groups, then open an item to see details and inquire.',
    },
    about: {
      title: 'About Lanister & Co.',
      description:
        'Lanister & Co. helps people and businesses access products from China without sourcing alone.',
    },
    contact: {
      title: 'Contact us',
      description:
        'Contact Lanister & Co. on WhatsApp at +233 508 433 782 or +233 552 740 897, or email kelvinlanister333@gmail.com.',
    },
    'request-sourcing': {
      title: 'Request a product',
      description:
        "Can't find what you're looking for? Tell us what you need. We'll help you explore your sourcing options.",
    },
    'how-it-works': {
      title: 'How it works',
      description:
        'Tell us your product needs, we find and verify options, connect you with manufacturers, and you place your order.',
    },
    exchange: {
      title: 'Buy RMB with Ghana Cedis',
      description:
        'Pay Ghana Cedis and get RMB for China suppliers. Lock today’s buy rate, get a bill, and pay safely.',
    },
    blog: {
      title: 'Tips and updates',
      description: 'Simple notes on sourcing, buying, and bringing products home from China.',
    },
    faqs: {
      title: 'Common questions',
      description:
        'Answers about sourcing, orders, payments, shipping, and how Lanister & Co. can help.',
    },
    help: {
      title: 'Help center',
      description: 'Get help with sourcing requests, orders, tracking, and payments.',
    },
    privacy: {
      title: 'Privacy policy',
      description: `How ${SITE_NAME} collects, uses, and protects your personal information.`,
    },
    terms: {
      title: 'Terms of service',
      description: `Terms and conditions for using ${SITE_NAME} and our sourcing services.`,
    },
    shipping: {
      title: 'Shipping and delivery',
      description:
        'How orders move from China toward Ghana. Clearing, pickup or delivery, and status you can follow.',
    },
    returns: {
      title: 'Returns and refunds',
      description: `How returns and refunds work for ${SITE_NAME} orders.`,
    },
    'order-tracking': {
      title: 'Track your order',
      description: 'Track your order from payment, through shipping, to Ghana.',
    },
    cart: {
      title: 'Your basket',
      description: 'Your shopping basket.',
    },
    wishlist: {
      title: 'Saved items',
      description: 'Products you saved.',
    },
    account: {
      title: 'My account',
      description: 'Your account, orders, and profile.',
    },
  } as Record<string, { title: string; description: string }>,
};

export type SEOConfig = typeof SEO;
export type SEOPageKey = keyof typeof SEO.pages;
