'use client';

import Link from 'next/link';
import { useCMS } from '@/context/CMSContext';
import PageHero from '@/components/PageHero';
import { usePageTitle } from '@/hooks/usePageTitle';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppHref } from '@/lib/store-config';

const STEPS = [
  {
    title: 'Tell us your product needs',
    text: 'Share what you want to source, including quantity and destination.',
  },
  {
    title: 'We find and verify',
    text: 'We look for options based on your product, budget, and requirements.',
  },
  {
    title: 'Connect and negotiate',
    text: 'We link you with manufacturers so you can talk through the details.',
  },
  {
    title: 'You place your order',
    text: 'Move forward when the product details are clear to you.',
  },
];

const CATEGORIES = [
  { title: 'Electronics & gadgets', text: 'Devices, accessories, and everyday electronics.', icon: 'ri-smartphone-line' },
  { title: 'Clothing & fashion', text: 'Apparel and related goods for shops and personal orders.', icon: 'ri-t-shirt-line' },
  { title: 'Home & living', text: 'Everyday products for homes and living spaces.', icon: 'ri-home-gear-line' },
  { title: 'Heavy machinery', text: 'Machines and equipment for work and production.', icon: 'ri-truck-line' },
  { title: 'Automotive parts', text: 'Vehicle parts and supplies.', icon: 'ri-car-line' },
  { title: 'Beauty & medical equipment', text: 'Beauty tools and medical equipment sourced on request.', icon: 'ri-heart-pulse-line' },
  { title: 'Sports & fitness', text: 'Sports gear and fitness equipment.', icon: 'ri-football-line' },
  { title: 'Industrial & construction', text: 'Materials and supplies for industrial and construction work.', icon: 'ri-building-2-line' },
  { title: 'Agricultural products', text: 'Farm products, tools, and agricultural equipment.', icon: 'ri-plant-line' },
  { title: 'Other products on request', text: 'If it is not listed, send a sourcing request and we will help you explore options.', icon: 'ri-search-line' },
];

const VALUES = [
  ['Trust first', 'Your money and business matter. We keep the next step clear.'],
  ['Simple English', 'No confusing trade language. You should understand what happens next.'],
  ['A partner, not just a shop', 'We help you source, inquire, and buy with greater confidence.'],
];

export default function AboutPage() {
  usePageTitle('About Lanister & Co.');
  const { getSetting } = useCMS();
  const whatsApp = buildWhatsAppHref(getSetting('contact_whatsapp'));

  return (
    <div className="min-h-screen bg-brand-ice">
      <PageHero
        size="large"
        title="You don’t have to know China to do business with China."
        subtitle="You just need the right partner. Lanister & Co. is based in China and helps individuals and businesses in Ghana, Nigeria, and Africa source products with greater confidence."
      />

      <section className="border-b border-slate-200/80 bg-white">
        <div className="store-container py-10 sm:py-14 md:py-20">
          <div className="mx-auto max-w-2xl">
            <h2 className="font-heading text-[1.625rem] font-bold leading-tight tracking-tight text-brand-primary sm:text-3xl md:text-4xl">
              A sourcing partner for real businesses
            </h2>
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-slate-600 sm:text-base md:text-lg">
              <p>
                <span className="font-semibold text-brand-primary">Lanister &amp; Co.</span> connects
                individuals and businesses in Ghana and Nigeria with Chinese manufacturers and
                suppliers, and helps you source quality products without handling China alone.
              </p>
              <p>
                You can browse listed products, or tell us what you need. We help you explore
                options, ask better questions, and move through the buying process with more peace
                of mind.
              </p>
              <p>
                If a price, shipping time, or supplier detail is not confirmed yet, we will tell you
                before you decide.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200/80 bg-brand-ice">
        <div className="store-container py-10 sm:py-14 md:py-20">
          <div className="max-w-2xl">
            <h2 className="font-heading text-[1.625rem] font-bold leading-tight tracking-tight text-brand-primary sm:text-3xl md:text-4xl">
              How we help
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              A clear path from first question to the next buying step.
            </p>
          </div>

          <ol className="mt-8 space-y-0 md:mt-10 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-0 md:space-y-0 lg:grid-cols-4">
            {STEPS.map((step, index) => (
              <li
                key={step.title}
                className="relative border-l-2 border-brand-accent/35 pl-5 pb-8 last:pb-0 md:border-l-0 md:border-t-2 md:pl-0 md:pt-5 md:pb-0"
              >
                <span className="absolute -left-[9px] top-0 flex h-4 w-4 items-center justify-center rounded-full bg-brand-accent md:left-0 md:top-[-9px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                </span>
                <p className="text-[11px] font-semibold text-brand-accent">
                  Step {index + 1}
                </p>
                <h3 className="mt-1.5 font-heading text-lg font-bold text-brand-primary">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-slate-200/80 bg-white">
        <div className="store-container py-10 sm:py-14 md:py-20">
          <div className="max-w-2xl">
            <h2 className="font-heading text-[1.625rem] font-bold leading-tight tracking-tight text-brand-primary sm:text-3xl md:text-4xl">
              Products people often look for
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Start in the shop. If you cannot find it, request a product.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="border-t border-[#E4D3B4] pt-5"
              >
                <i className={`${cat.icon} text-xl text-brand-accent`} aria-hidden />
                <h3 className="mt-3 font-heading text-base font-bold text-brand-primary">{cat.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{cat.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/shop"
              className="btn-interactive inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-brand-accent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary sm:w-auto"
            >
              Explore Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/request-sourcing"
              className="btn-interactive inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-brand-primary px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#F3E5CA] sm:w-auto"
            >
              Request a Product
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-slate-200/80 bg-brand-ice">
        <div className="store-container py-10 sm:py-14 md:py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading text-[1.625rem] font-bold leading-tight tracking-tight text-brand-primary sm:text-3xl md:text-4xl">
              What we stand for
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-600 sm:text-base md:text-lg">
              Trust before transaction. Confidence before purchase. Opportunity through better sourcing.
            </p>
          </div>

          <div className="mx-auto mt-8 grid max-w-4xl gap-3 sm:grid-cols-3">
            {VALUES.map(([title, text]) => (
              <div key={title} className="border-t border-[#E4D3B4] pt-5 text-center">
                <p className="text-sm font-semibold text-brand-primary">{title}</p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="store-container py-10 sm:py-14 md:py-16">
          <div className="mx-auto max-w-xl text-center">
            <h2 className="font-heading text-xl font-bold text-brand-primary sm:text-2xl">
              Ready to take the next step?
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-600 sm:text-base">
              Request a product, or explore what is already listed.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/request-sourcing"
                className="btn-premium inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm bg-brand-accent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary sm:w-auto"
              >
                Request a Product
                <ArrowRight className="h-4 w-4" />
              </Link>
              {whatsApp ? (
                <a
                  href={whatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-premium inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm border border-brand-primary bg-transparent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-brand-accent" />
                  Ask us on WhatsApp
                </a>
              ) : (
                <Link
                  href="/contact"
                  className="btn-premium inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-sm border border-brand-primary bg-transparent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 text-brand-accent" />
                  Contact us
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
