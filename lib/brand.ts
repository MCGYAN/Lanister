/**
 * Storefront & admin logos — served from `public/images/`.
 * `SITE_LOGO_PATH` — champagne mark + ink wordmark on transparent (light header).
 * `SITE_LOGO_DARK_BG_PATH` — champagne mark + cream wordmark (dark surfaces).
 * `SITE_LOGO_LIGHT_BG_PATH` — champagne mark + ink wordmark (admin, login, invoices).
 * `SITE_INVOICE_LOGO_PATH` — official mark for invoices.
 * `SITE_INVOICE_WATERMARK_PATH` — icon-only mark for PDF watermark layers.
 */
export const SITE_LOGO_PATH = '/images/lanister-logo-ink.png' as const;
export const SITE_LOGO_DARK_BG_PATH = '/images/lanister-logo-white.png' as const;
export const SITE_LOGO_LIGHT_BG_PATH = '/images/lanister-logo-ink.png' as const;
export const SITE_INVOICE_LOGO_PATH = '/images/lanister-invoice-logo.png' as const;
export const SITE_INVOICE_WATERMARK_PATH = '/images/lanister-watermark.png' as const;
export const ADMIN_LOGO_ICON_PATH = '/images/lanister-icon.png' as const;
export const SITE_LOGO_SIZE = { width: 800, height: 240 } as const;

/**
 * Lanister & Co. palette.
 * Champagne Gold is primary. Warm Cream is complementary.
 * Burnt Orange is reserved for attention, especially the hero CTA.
 * Ink is a darkened champagne used for readable type.
 */
export const BRAND_WHITE = '#FFFFFF';
export const BRAND_PRIMARY = '#B38A4A';
export const BRAND_ACCENT = '#B38A4A';
export const BRAND_ATTENTION = '#D94F30';
export const BRAND_ICE = '#F3E5CA';
export const BRAND_SLATE = '#B38A4A';
export const BRAND_IVORY = '#F3E5CA';
export const BRAND_INK = '#2F2416';

export type AdminStatTone = 'primary' | 'accent';

export const ADMIN_STAT_ICON: Record<AdminStatTone, string> = {
  primary: 'bg-brand-primary/10 text-brand-foreground',
  accent: 'bg-brand-accent/20 text-brand-foreground',
};

export function absoluteSiteLogoUrl(siteUrl: string): string {
  const base = siteUrl.replace(/\/$/, '');
  return `${base}${SITE_LOGO_LIGHT_BG_PATH}`;
}
