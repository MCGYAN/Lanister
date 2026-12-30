import type { Metadata } from 'next';
import Link from 'next/link';
import SourceCategoryCard from '@/components/SourceCategoryCard';
import PageHero from '@/components/PageHero';
import { leadConfig } from '@/lib/leadConfig';

export const metadata: Metadata = {
  title: 'What we source',
  description:
    'Lanister & Co. helps you source electronics, clothing, home goods, machinery, auto parts, beauty and medical equipment, sports gear, industrial materials, and agricultural products from China.',
  keywords: ['buy from China Ghana', 'buy from China Nigeria', 'China sourcing Africa', 'China goods Ghana'],
};

const SOURCE_CATEGORIES = [
  {
    title: 'Electronics & Gadgets',
    description: 'Phones, devices, accessories, and everyday electronics.',
    icon: 'ri-smartphone-line',
    href: '/shop',
  },
  {
    title: 'Clothing & Fashion',
    description: 'Apparel and related goods for shops and personal orders.',
    icon: 'ri-t-shirt-line',
    href: '/shop',
  },
  {
    title: 'Home & Living Products',
    description: 'Everyday products for homes and living spaces.',
    icon: 'ri-home-gear-line',
    href: '/shop',
  },
  {
    title: 'Heavy Machinery',
    description: 'Machines and equipment for work and production.',
    icon: 'ri-truck-line',
    href: '/shop',
  },
  {
    title: 'Automotive Parts',
    description: 'Vehicle parts and supplies.',
    icon: 'ri-car-line',
    href: '/shop',
  },
  {
    title: 'Beauty & Medical Equipment',
    description: 'Beauty tools and medical equipment sourced on request.',
    icon: 'ri-heart-pulse-line',
    href: '/request-sourcing',
  },
  {
    title: 'Sports & Fitness',
    description: 'Sports gear and fitness equipment.',
    icon: 'ri-football-line',
    href: '/shop',
  },
  {
    title: 'Industrial & Construction Materials',
    description: 'Materials and supplies for industrial and construction work.',
    icon: 'ri-building-2-line',
    href: '/request-sourcing',
  },
  {
    title: 'Agricultural Products & Equipment',
    description: 'Farm products, tools, and agricultural equipment.',
    icon: 'ri-plant-line',
    href: '/request-sourcing',
  },
  {
    title: 'Other Products on Request',
    description: 'If it is not listed, send a sourcing request and we will help you explore options.',
    icon: 'ri-search-line',
    href: '/request-sourcing',
  },
] as const;

export default function WhatWeSourcePage() {
  return (
    <main className="store-page">
      <PageHero
        size="large"
        title="Product categories"
        subtitle="From electronics and clothing to machinery and agricultural equipment, tell us what you need. If it is not listed, we can still help you source it from China."
      />
      <div className="store-container store-section">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SOURCE_CATEGORIES.map((category) => (
            <SourceCategoryCard
              key={category.title}
              title={category.title}
              description={category.description}
              icon={category.icon}
              href={category.href}
            />
          ))}
        </div>
        <div className="mt-16 border-t border-[#E4D3B4] pt-10">
          <h2 className="font-heading text-2xl font-semibold text-brand-primary">Cannot find it in the shop?</h2>
          <p className="mt-3 text-slate-600">
            Tell us what you need. We’ll help you explore your sourcing options.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/request-sourcing"
              className="btn-interactive inline-flex rounded-sm bg-brand-accent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
            >
              Request a Product
            </Link>
            <a
              href={leadConfig.whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-interactive inline-flex rounded-sm border border-brand-primary bg-transparent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
            >
              Ask us on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
