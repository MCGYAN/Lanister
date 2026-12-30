/**
 * Storefront helpers (UI only).
 * Maps product categories to hybrid import behaviour: vehicles / gadgets / equipment.
 */

export type ImportProductMode = 'vehicles' | 'gadgets' | 'equipment' | 'default';

const VEHICLE_KEYS = /vehicle|car|auto|truck|suv|van|motor/i;
const GADGET_KEYS = /gadget|electronic|phone|laptop|tablet|camera|audio|appliance|tv|home\s*tech/i;
const EQUIPMENT_KEYS = /equipment|machinery|industrial|tool|heavy|generator|compressor|forklift/i;

export function getImportProductMode(categoryName?: string | null, categorySlug?: string | null): ImportProductMode {
  const hay = `${categoryName || ''} ${categorySlug || ''}`.toLowerCase();
  if (VEHICLE_KEYS.test(hay)) return 'vehicles';
  if (EQUIPMENT_KEYS.test(hay)) return 'equipment';
  if (GADGET_KEYS.test(hay)) return 'gadgets';
  return 'default';
}

export function getDefaultPhoneCountryCode(): string {
  return (process.env.NEXT_PUBLIC_DEFAULT_PHONE_COUNTRY_CODE || '233').replace(/\D/g, '') || '233';
}

/** Published company contacts from the Lanister & Co. flyer. */
export const DEFAULT_CONTACT_PHONE = '+233 508 433 782';
export const DEFAULT_CONTACT_PHONE_ALT = '+233 552 740 897';
export const DEFAULT_CONTACT_WHATSAPP = '+233 508 433 782';
export const DEFAULT_CONTACT_EMAIL = 'kelvinlanister333@gmail.com';
export const DEFAULT_CONTACT_ADDRESS = 'Based in China. Serving Ghana, Nigeria & Africa.';
export const DEFAULT_SOCIAL_HANDLE = '@thelanister_official';
export const DEFAULT_SOCIAL_INSTAGRAM = 'https://www.instagram.com/thelanister_official/';
export const DEFAULT_SOCIAL_TIKTOK = 'https://www.tiktok.com/@thelanister_official';
export const DEFAULT_SOCIAL_FACEBOOK = 'https://www.facebook.com/thelanister_official';
export const CONTACT_PHONES = [DEFAULT_CONTACT_PHONE, DEFAULT_CONTACT_PHONE_ALT] as const;

export function isPlaceholderContact(value?: string | null): boolean {
  const v = value?.trim().toLowerCase() || '';
  if (!v) return true;
  return (
    v.includes('example.com') ||
    v.includes('yourdomain') ||
    v === 'email@email.com' ||
    v.replace(/\D/g, '') === '0000000000' ||
    v.includes('your_city')
  );
}

export function resolveContactPhone(cmsValue?: string | null): string {
  const cms = cmsValue?.trim();
  return (
    (!isPlaceholderContact(cms) ? cms : '') ||
    process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ||
    DEFAULT_CONTACT_PHONE
  );
}

export function resolveContactWhatsApp(cmsValue?: string | null): string {
  const cms = cmsValue?.trim();
  return (
    (!isPlaceholderContact(cms) ? cms : '') ||
    process.env.NEXT_PUBLIC_CONTACT_WHATSAPP?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ||
    DEFAULT_CONTACT_WHATSAPP
  );
}

export function resolveContactEmail(cmsValue?: string | null): string {
  const cms = cmsValue?.trim();
  return (
    (!isPlaceholderContact(cms) ? cms : '') ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    DEFAULT_CONTACT_EMAIL
  );
}

/** Build WhatsApp link from raw number in CMS (supports local leading 0). */
export function buildWhatsAppHref(raw: string | undefined | null): string {
  if (!raw?.trim()) return '';
  const cc = getDefaultPhoneCountryCode();
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits === '0000000000' || digits.endsWith('0000000000')) return '';
  const intl = digits.startsWith('0') ? `${cc}${digits.slice(1)}` : digits;
  return `https://wa.me/${intl}`;
}

export function buildTelHref(raw: string | undefined | null): string {
  if (!raw?.trim()) return '';
  const cc = getDefaultPhoneCountryCode();
  const t = raw.replace(/\s/g, '');
  if (t.startsWith('+')) return `tel:${t}`;
  if (t.startsWith('0')) return `tel:+${cc}${t.slice(1)}`;
  const digits = t.replace(/\D/g, '');
  if (digits.length >= 10) return `tel:+${digits}`;
  return `tel:${t}`;
}

export const STORE_SEO_KEYWORDS = [
  'Lanister & Co.',
  'Your Sourcing Partner in China',
  'China sourcing Ghana',
  'China sourcing Nigeria',
  'China sourcing Africa',
  'buy from China Ghana',
  'buy from China Nigeria',
  'import from China to Ghana',
  'product sourcing China',
  'China to Ghana shipping',
  'China importer Ghana',
];
