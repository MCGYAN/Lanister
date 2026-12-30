'use client';

import React from 'react';

interface PageHeroProps {
  title: string;
  subtitle?: string;
  /** Tall hero for marketing pages; compact for catalog/account flows */
  size?: 'compact' | 'large';
}

export default function PageHero({ title, subtitle, size = 'compact' }: PageHeroProps) {
  const isLarge = size === 'large';

  return (
    <div className={`hero-mesh relative overflow-hidden ${isLarge ? 'py-12 sm:py-20 md:py-28' : 'py-9 sm:py-14 md:py-20'}`}>
      <div className="store-container relative z-10">
        <div className={`${isLarge ? 'max-w-3xl' : 'max-w-2xl'}`}>
          <p className="store-eyebrow mb-3 sm:mb-4">Lanister &amp; Co.</p>
          <h1
            className={`font-heading font-medium tracking-tight text-brand-foreground ${
              isLarge
                ? 'text-[1.55rem] leading-tight sm:text-4xl md:text-5xl'
                : 'text-[1.35rem] leading-tight sm:text-3xl md:text-4xl'
            }`}
          >
            {title}
          </h1>
          {subtitle ? (
            <p
              className={`mt-3 max-w-2xl leading-relaxed text-brand-foreground/75 sm:mt-5 ${
                isLarge ? 'text-sm sm:text-lg' : 'text-sm sm:text-base'
              }`}
            >
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
