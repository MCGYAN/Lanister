import { DEFAULT_CONTACT_PHONE, DEFAULT_CONTACT_WHATSAPP } from '@/lib/store-config';

function toIntlDigits(value: string) {
  const digits = value.replace(/\D/g, '');
  if (digits.startsWith('0')) return `233${digits.slice(1)}`;
  return digits;
}

const WHATSAPP_NUMBER = toIntlDigits(DEFAULT_CONTACT_WHATSAPP);
const GHANA_PHONE = DEFAULT_CONTACT_PHONE;
const PREFILLED_MESSAGE = 'Hi Lanister & Co., I need help sourcing a product from China.';

const normalizedPhone = (value: string) => value.replace(/[^\d+]/g, '');
const normalizedDigits = (value: string) => value.replace(/\D/g, '');

export const leadConfig = {
  whatsappNumber: WHATSAPP_NUMBER,
  ghanaPhone: GHANA_PHONE,
  prefilledMessage: PREFILLED_MESSAGE,
  whatsappUrl(message = PREFILLED_MESSAGE) {
    return `https://wa.me/${normalizedDigits(WHATSAPP_NUMBER)}?text=${encodeURIComponent(message)}`;
  },
  telUrl(phone = GHANA_PHONE) {
    return `tel:${normalizedPhone(phone)}`;
  },
};
