"use client";

import { useState } from 'react';
import Link from 'next/link';
import { FAQ_CATEGORIES, FAQ_ITEMS } from '@/lib/faq-content';

export default function FAQsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = FAQ_CATEGORIES;
  const faqs = FAQ_ITEMS;

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = searchQuery === '' || 
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="store-page">
      <div className="store-page-header">
        <div className="store-container relative z-10">
            <div className="mx-auto max-w-3xl">
            <p className="store-eyebrow mb-3">Help</p>
            <h1 className="font-heading text-3xl font-semibold text-[#F3E5CA] sm:text-4xl lg:text-5xl">
              Quick answers
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-[#F3E5CA]/75">
              Sourcing, orders, shipping, and your account — said simply.
            </p>

            <div className="relative mt-8 max-w-xl">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for answers..."
                className="store-input py-3.5 pl-12 pr-4"
              />
              <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-xl text-slate-400" />
            </div>
          </div>
        </div>
      </div>

      <div className="store-container store-section">
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`store-chip whitespace-nowrap ${
                activeCategory === category.id ? 'store-chip-active' : ''
              }`}
            >
              <i className={`${category.icon} text-lg`}></i>
              {category.name}
            </button>
          ))}
        </div>

        {filteredFAQs.length > 0 ? (
          <div className="max-w-4xl mx-auto space-y-4">
            {filteredFAQs.map((faq, index) => (
              <details
                key={index}
                className="store-card-interactive overflow-hidden"
              >
                <summary className="px-6 py-5 font-medium text-gray-900 cursor-pointer hover:bg-gray-50 transition-colors flex items-center justify-between">
                  <span className="flex-1 pr-4">{faq.question}</span>
                  <i className="ri-arrow-down-s-line text-xl text-gray-400"></i>
                </summary>
                <div className="px-6 pb-5 text-gray-600 leading-relaxed border-t border-gray-100 pt-4">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Nothing matched</h3>
            <p className="text-gray-600">
              Try a different search, or tap another group above.
            </p>
          </div>
        )}
      </div>

      <div className="border-t border-[#E4D3B4] bg-white py-16">
        <div className="store-container">
          <h2 className="font-heading text-3xl font-semibold text-brand-primary mb-4">Still have questions?</h2>
          <p className="text-lg text-slate-600 mb-8 leading-relaxed">
            Talk to us. We will help you with the next step.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="btn-interactive inline-flex items-center gap-2 bg-brand-primary text-[#F3E5CA] px-6 py-3 rounded-sm text-[12px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap"
            >
              <i className="ri-mail-line text-lg"></i>
              Contact us
            </Link>
            <Link
              href="/contact"
              className="btn-interactive inline-flex items-center gap-2 bg-brand-accent text-brand-primary px-6 py-3 rounded-sm text-[12px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap"
            >
              <i className="ri-customer-service-2-line text-lg"></i>
              Ask for help
            </Link>
          </div>
        </div>
      </div>

      <div className="store-container py-16">
        <div className="mb-12">
          <h2 className="font-heading text-3xl font-semibold text-brand-primary mb-3">Helpful links</h2>
          <p className="text-slate-600">More answers when you need them</p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          <Link href="/shipping" className="border-t border-[#E4D3B4] pt-6">
            <i className="ri-truck-line text-2xl text-brand-accent"></i>
            <h3 className="mt-4 font-heading text-xl font-semibold text-brand-primary mb-2">Shipping</h3>
            <p className="text-slate-600 leading-relaxed">
              How orders move after you buy
            </p>
          </Link>

          <Link href="/contact" className="border-t border-[#E4D3B4] pt-6">
            <i className="ri-customer-service-2-line text-2xl text-brand-accent"></i>
            <h3 className="mt-4 mb-2 font-heading text-xl font-semibold text-brand-primary">Contact</h3>
            <p className="leading-relaxed text-slate-600">
              Ask about an order, payment, or an import issue
            </p>
          </Link>

          <Link href="/privacy" className="border-t border-[#E4D3B4] pt-6">
            <i className="ri-shield-check-line text-2xl text-brand-accent"></i>
            <h3 className="mt-4 font-heading text-xl font-semibold text-brand-primary mb-2">Privacy</h3>
            <p className="text-slate-600 leading-relaxed">
              How we keep your information safe
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
}
