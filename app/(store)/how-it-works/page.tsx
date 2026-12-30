import type { Metadata } from 'next';
import Link from 'next/link';
import ProcessSteps from '@/components/ProcessSteps';
import PageHero from '@/components/PageHero';

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'Tell us what you need, we find and verify options, connect you with manufacturers, and you place your order.',
};

export default function HowItWorksPage() {
  return (
    <main className="store-page">
      <PageHero
        size="large"
        title="How it works"
        subtitle="Tell us your product needs. We find and verify options, connect you with manufacturers, and you place your order."
      />
      <div className="store-container store-section">
        <div className="mx-auto max-w-5xl">
          <ProcessSteps />
        </div>
        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2">
          <article className="border-t border-[#E4D3B4] pt-5">
            <h2 className="font-heading font-semibold text-brand-black">What we help with</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Finding products, exploring sourcing options, and helping you navigate the process of
              bringing goods home. We explain the next step before you move forward.
            </p>
          </article>
          <article className="border-t border-[#E4D3B4] pt-5">
            <h2 className="font-heading font-semibold text-brand-black">What we confirm first</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Price, shipping cost, and timing depend on the product. Ask us before you pay if you
              need a clearer picture.
            </p>
          </article>
        </div>
        <div className="mx-auto mt-16 max-w-5xl border-t border-[#E4D3B4] pt-10">
          <h2 className="font-heading text-2xl font-semibold">Start with a request or the shop</h2>
          <p className="mt-2 text-slate-600">
            Tell us what you need, or look at listed products first.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/request-sourcing"
              className="btn-interactive inline-flex rounded-sm bg-brand-accent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
            >
              Request a Product
            </Link>
            <Link
              href="/shop"
              className="btn-interactive inline-flex rounded-sm border border-brand-primary bg-transparent px-6 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-brand-primary"
            >
              Explore Products
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
