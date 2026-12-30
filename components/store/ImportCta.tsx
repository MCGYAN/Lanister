'use client';

import Link from 'next/link';
import { MessageCircle } from 'lucide-react';

interface ImportCtaProps {
  whatsAppHref?: string;
}

export default function ImportCta({ whatsAppHref }: ImportCtaProps) {
  return (
    <section className="border-t border-[#E4D3B4] bg-white py-16 md:py-24">
      <div className="store-container">
        <div className="mx-auto max-w-3xl">
          <p className="store-eyebrow">Sourcing</p>
          <h3 className="font-heading mt-3 text-[1.35rem] font-semibold leading-snug text-brand-primary sm:text-2xl">
            Can’t find what you’re looking for?
          </h3>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600">
            Tell us what you need. We’ll help you explore your sourcing options.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/request-sourcing"
              className="btn-interactive inline-flex min-h-[48px] items-center justify-center rounded-sm bg-brand-accent px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
            >
              Request a Product
            </Link>
            {whatsAppHref ? (
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-brand-primary px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Chat on WhatsApp
              </a>
            ) : (
              <Link
                href="/contact"
                className="btn-interactive inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm border border-brand-primary px-6 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                Contact us
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
