'use client';

import PageHero from '@/components/PageHero';
import SourcingRequestForm from '@/components/store/SourcingRequestForm';
import { usePageTitle } from '@/hooks/usePageTitle';

export default function RequestSourcingClient() {
  usePageTitle('Request a Product');

  return (
    <div className="store-page">
      <PageHero
        size="large"
        title="Request a product"
        subtitle="Can’t find what you’re looking for? Tell us what you need. We’ll help you explore your sourcing options."
      />

      <div className="store-container store-section">
        <div className="mx-auto max-w-2xl border-t border-[#E4D3B4] pt-8">
          <SourcingRequestForm idPrefix="request-page" />
        </div>
      </div>
    </div>
  );
}
