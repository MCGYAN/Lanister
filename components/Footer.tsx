"use client";

import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import StoreLogo from '@/components/StoreLogo';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import { useBuyRmbStorefront } from '@/hooks/useBuyRmbStorefront';
import {
  CONTACT_PHONES,
  DEFAULT_CONTACT_EMAIL,
  isPlaceholderContact,
} from '@/lib/store-config';

function isBlankContact(value?: string | null) {
  if (typeof isPlaceholderContact === 'function') return isPlaceholderContact(value);
  return !value?.trim();
}

const linkClass =
  'text-brand-foreground/75 transition-colors active:text-brand-foreground max-lg:text-[13px] lg:hover:text-brand-foreground'

const mobileHeadingClass =
  'mb-2 text-[11px] font-semibold text-brand-foreground lg:mb-4 lg:text-base lg:font-bold lg:text-brand-foreground';

export default function Footer() {
  const { getSetting } = useCMS();
  const { enabled: buyRmbEnabled } = useBuyRmbStorefront();

  const siteName = getSetting('site_name') || 'Lanister & Co.';
  const siteTagline =
    getSetting('site_tagline') ||
    'Your Sourcing Partner in China.';
  const rawAddress = getSetting('contact_address') || '';
  const rawWhatsapp = getSetting('contact_whatsapp') || '';
  const rawEmail = getSetting('contact_email') || DEFAULT_CONTACT_EMAIL;
  const contactAddress = isBlankContact(rawAddress) ? '' : rawAddress;
  const contactWhatsapp = isBlankContact(rawWhatsapp) ? '' : rawWhatsapp;
  const contactEmail = isBlankContact(rawEmail) ? '' : rawEmail;
  const extraPhones = (CONTACT_PHONES || []).filter(
    (phone) => phone.replace(/\D/g, '') !== contactWhatsapp.replace(/\D/g, ''),
  );
  const socialFacebook = getSetting('social_facebook') || '';
  const socialInstagram = getSetting('social_instagram') || '';
  const socialTikTok = getSetting('social_tiktok') || '';
  const socialTwitter = getSetting('social_twitter') || '';
  const socialYoutube = getSetting('social_youtube') || '';

  const socials = [
    { link: socialInstagram, icon: <Instagram className="h-4 w-4" />, label: 'Instagram' },
    { link: socialTikTok, icon: <i className="ri-tiktok-fill text-[15px] leading-none" />, label: 'TikTok' },
    { link: socialYoutube, icon: <Youtube className="h-4 w-4" />, label: 'YouTube' },
    { link: socialTwitter, icon: <Twitter className="h-4 w-4" />, label: 'X' },
    { link: socialFacebook, icon: <Facebook className="h-4 w-4" />, label: 'Facebook' },
  ].filter((s) => s.link);

  return (
    <footer className="relative z-0 mt-8 border-t border-[#E4D3B4] text-brand-foreground lg:mt-16">
      <div className="absolute inset-0 -z-10 overflow-hidden bg-[#F3E5CA]" aria-hidden />

      <div className="store-container pb-[calc(4.75rem+env(safe-area-inset-bottom))] pt-8 lg:pb-10 lg:pt-16">
        <div className="lg:grid lg:grid-cols-4 lg:gap-12">
          {/* Brand block */}
          <div className="flex items-start justify-between gap-4 border-b border-brand-foreground/15 pb-5 lg:col-span-1 lg:block lg:border-0 lg:pb-0">
            <div className="min-w-0 flex-1 space-y-3 lg:space-y-5">
              <StoreLogo size="sm" tone="light" />
              <p className="max-w-sm text-xs leading-snug text-brand-foreground/70 lg:text-sm lg:leading-relaxed">
                {siteTagline}
              </p>
              {(contactWhatsapp || contactEmail || contactAddress) && (
                <div className="space-y-1 text-xs text-brand-foreground/75 lg:text-sm">
                  {contactWhatsapp ? <p>WhatsApp: {contactWhatsapp}</p> : null}
                  {extraPhones.map((phone) => (
                    <p key={phone}>WhatsApp: {phone}</p>
                  ))}
                  {contactEmail ? (
                    <p>
                      <a href={`mailto:${contactEmail}`} className="hover:text-brand-foreground">
                        {contactEmail}
                      </a>
                    </p>
                  ) : null}
                  {contactAddress ? <p className="line-clamp-2">{contactAddress}</p> : null}
                </div>
              )}
            </div>

            {socials.length > 0 ? (
              <div className="flex shrink-0 gap-2 lg:mt-5">
                {socials.map((social, i) => (
                  <a
                    key={i}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-8 w-8 items-center justify-center border border-brand-foreground/25 text-brand-foreground/85 active:border-brand-foreground active:text-brand-foreground lg:h-9 lg:w-9 lg:hover:border-brand-foreground lg:hover:text-brand-foreground"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Links */}
          <div className="mt-5 grid grid-cols-2 gap-x-5 gap-y-5 lg:col-span-3 lg:mt-0 lg:grid-cols-3 lg:gap-12">
            <div>
              <h4 className={mobileHeadingClass}>Shop</h4>
              <ul className="space-y-1.5 text-sm lg:space-y-3">
                <li><Link href="/shop" className={linkClass}>Shop products</Link></li>
                <li><Link href="/categories" className={linkClass}>Categories</Link></li>
                <li><Link href="/request-sourcing" className={linkClass}>Request a product</Link></li>
                <li><Link href="/what-we-source" className={linkClass}>What we source</Link></li>
                {buyRmbEnabled ? (
                  <li><Link href="/exchange" className={linkClass}>Buy RMB</Link></li>
                ) : null}
              </ul>
            </div>

            <div>
              <h4 className={mobileHeadingClass}>Support</h4>
              <ul className="space-y-1.5 text-sm lg:space-y-3">
                <li><Link href="/contact" className={linkClass}>Contact us</Link></li>
                <li><Link href="/order-tracking" className={linkClass}>Track my order</Link></li>
                {buyRmbEnabled ? (
                  <li><Link href="/exchange/lookup" className={linkClass}>Find RMB invoice</Link></li>
                ) : null}
                <li><Link href="/shipping" className={linkClass}>Shipping &amp; delivery</Link></li>
                <li><Link href="/returns" className={linkClass}>Returns</Link></li>
                <li><Link href="/faqs" className={linkClass}>FAQs</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h4 className={mobileHeadingClass}>Company</h4>
              <ul className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-sm sm:block sm:space-y-3">
                <li><Link href="/about" className={linkClass}>About Lanister &amp; Co.</Link></li>
                <li><Link href="/how-it-works" className={linkClass}>How it works</Link></li>
                <li><Link href="/blog" className={linkClass}>Blog</Link></li>
                <li><Link href="/privacy" className={linkClass}>Privacy policy</Link></li>
                <li><Link href="/terms" className={linkClass}>Terms of service</Link></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-1 border-t border-brand-foreground/15 pt-4 text-[11px] text-brand-foreground/65 lg:mt-12 lg:flex-row lg:items-center lg:justify-between lg:gap-2 lg:pt-8 lg:text-xs">
          <p>&copy; {new Date().getFullYear()} {siteName} All rights reserved.</p>
          <p className="inline-flex w-fit items-center gap-1.5 text-brand-foreground/75">
            Your Sourcing Partner in China.
          </p>
          <p className="text-brand-foreground/60">Trust before transaction.</p>
        </div>
      </div>
    </footer>
  );
}
