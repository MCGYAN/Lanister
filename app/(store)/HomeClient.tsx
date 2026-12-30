'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image, { getImageProps } from 'next/image';
import ProductCard, { type ColorVariant, getColorHex } from '@/components/ProductCard';
import SourcingRequestForm from '@/components/store/SourcingRequestForm';
import { usePageTitle } from '@/hooks/usePageTitle';

function HeroPhoto() {
  const common = {
    alt: '',
    fill: true,
    sizes: '100vw',
    priority: true,
    quality: 78,
  } as const;
  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    src: '/images/hero-cargo-ship-dusk.jpg',
  });
  const {
    props: { srcSet: mobileSrcSet, ...mobileImage },
  } = getImageProps({
    ...common,
    src: '/images/hero-cargo-ship-mobile.jpg',
  });

  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={desktopSrcSet} sizes="100vw" />
      <img
        {...mobileImage}
        srcSet={mobileSrcSet}
        alt=""
        className="absolute inset-0 h-full w-full object-cover object-[center_46%] md:object-[72%_center]"
      />
    </picture>
  );
}

const MOCK_CATEGORIES = [
  {
    title: 'Electronics & Gadgets',
    image: '/images/categories/electronics-gadgets.jpg',
  },
  {
    title: 'Clothing & Fashion',
    image: '/images/categories/clothing-fashion.jpg',
  },
  {
    title: 'Home & Living',
    image: '/images/categories/home-living.jpg',
  },
  {
    title: 'Heavy Machinery',
    image: '/images/categories/heavy-machinery.jpg',
  },
];

export default function HomeClient({
  featuredProducts,
}: {
  featuredProducts: any[];
  categories: any[];
}) {
  usePageTitle('Source Smarter. Buy With Confidence.');
  const [formOpen, setFormOpen] = useState(false);

  const hasFeaturedProducts = featuredProducts.length > 0;

  useEffect(() => {
    const openFromHash = () => {
      if (window.location.hash === '#request-sourcing') {
        setFormOpen(true);
      }
    };

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    return () => window.removeEventListener('hashchange', openFromHash);
  }, []);

  const openSourcingForm = () => {
    setFormOpen(true);
  };

  const renderProductCard = (product: any, index = 0) => {
    const variants = product.product_variants || [];
    const hasVariants = variants.length > 0;
    const minVariantPrice = hasVariants
      ? Math.min(...variants.map((v: any) => v.price || product.price))
      : undefined;
    const totalVariantStock = hasVariants
      ? variants.reduce((sum: number, v: any) => sum + (v.quantity || 0), 0)
      : 0;
    const effectiveStock = hasVariants ? totalVariantStock : product.quantity;

    const colorVariants: ColorVariant[] = [];
    const seenColors = new Set<string>();
    for (const v of variants) {
      const colorName = (v as any).option2;
      if (colorName && !seenColors.has(colorName.toLowerCase().trim())) {
        const hex = getColorHex(colorName);
        if (hex) {
          seenColors.add(colorName.toLowerCase().trim());
          colorVariants.push({ name: colorName.trim(), hex });
        }
      }
    }

    const imageUrl =
      product.product_images?.find((img: any) => img.url)?.url ||
      product.product_images?.[0]?.url ||
      'https://via.placeholder.com/400x500';

    return (
      <div key={product.id} className="min-w-0 w-full">
        <ProductCard
          id={product.id}
          slug={product.slug}
          name={product.name}
          price={product.price}
          originalPrice={product.compare_at_price}
          image={imageUrl}
          rating={product.rating_avg || 0}
          reviewCount={product.review_count || 0}
          inStock={effectiveStock > 0}
          maxStock={effectiveStock || 50}
          moq={product.moq || 1}
          hasVariants={hasVariants}
          minVariantPrice={minVariantPrice}
          colorVariants={colorVariants}
          categoryName={product.categories?.name}
          categorySlug={product.categories?.slug}
          compact
          priority={index < 2}
        />
      </div>
    );
  };

  return (
    <main className="min-h-screen">
      <section className="hero-photo relative overflow-hidden text-[#F3E5CA]">
        <div className="hero-photo-media" aria-hidden>
          <HeroPhoto />
        </div>
        <div className="hero-photo-overlay" aria-hidden />
        <div className="store-container relative z-10 flex min-h-[min(78svh,40rem)] flex-col justify-end py-12 md:min-h-0 md:justify-center md:py-20 lg:py-28">
          <div className="max-w-xl">
            <h1 className="font-heading text-[2.05rem] font-medium leading-[1.05] tracking-[-0.035em] text-[#F3E5CA] sm:text-[2.85rem] lg:text-[3.4rem]">
              Source Smarter.
              <span className="mt-1 block">Buy With Confidence.</span>
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-[#F3E5CA]/82 sm:mt-5 sm:text-base">
              Lanister &amp; Co. sources from China for individuals and businesses in Ghana and Nigeria.
            </p>
            <div className="mt-7 flex flex-col items-start gap-4 sm:mt-8 sm:flex-row sm:items-center sm:gap-7">
              <a href="#request-sourcing" className="hero-cta-primary" onClick={openSourcingForm}>
                Request a product
              </a>
              <Link
                href="/shop"
                prefetch
                className="text-[15px] text-[#F3E5CA] underline decoration-[#F3E5CA]/30 underline-offset-[6px] transition-colors hover:decoration-[#F3E5CA]"
              >
                Explore products
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F3E5CA] py-11 sm:py-16 lg:py-20">
        <div className="store-container">
          <div className="mx-auto w-full max-w-[784px]">
            <div className="mb-7 flex items-end justify-between gap-4 sm:mb-8">
              <h2 className="font-heading text-[1.45rem] font-medium tracking-tight text-[#2F2416] sm:text-[1.75rem]">
                Shop by categories
              </h2>
              <Link
                href="/what-we-source"
                prefetch
                className="shrink-0 text-[14px] text-[#7A5C2E] underline decoration-[#E4D3B4] underline-offset-4 hover:text-[#B38A4A]"
              >
                All categories
              </Link>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:gap-7">
              {MOCK_CATEGORIES.map((category, index) => (
                <Link
                  key={category.title}
                  href="/shop"
                  prefetch
                  className="group overflow-hidden border border-[#E4D3B4] bg-[#FBF7F0] transition-colors duration-300 hover:border-[#B38A4A]"
                >
                  <div className="relative aspect-[3/4] w-full bg-[#EFE4D0]">
                    <Image
                      src={category.image}
                      alt={category.title}
                      fill
                      sizes="(max-width: 768px) 42vw, 376px"
                      quality={78}
                      priority={index < 2}
                      className="object-contain object-center"
                    />
                  </div>
                  <div className="border-t border-[#E4D3B4] px-3 py-2.5 sm:px-3.5 sm:py-3">
                    <h3 className="font-heading text-[13px] font-medium leading-snug text-[#2F2416] sm:text-[15px]">
                      {category.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FBF7F0] py-11 sm:py-16 lg:py-20">
        <div className="store-container">
          <div className="mb-7 flex items-end justify-between gap-4 sm:mb-8">
            <h2 className="font-heading text-[1.45rem] font-medium tracking-tight text-[#2F2416] sm:text-[1.75rem]">
              Featured products
            </h2>
            <Link
              href="/shop"
              prefetch
              className="shrink-0 text-[14px] text-[#7A5C2E] underline decoration-[#E4D3B4] underline-offset-4 hover:text-[#B38A4A]"
            >
              View shop
            </Link>
          </div>

          {hasFeaturedProducts ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
              {featuredProducts.map((product, index) => renderProductCard(product, index))}
            </div>
          ) : (
            <div className="border-t border-[#E4D3B4] pt-10">
              <p className="font-heading text-lg font-semibold text-brand-primary">
                Listed products will appear here
              </p>
              <p className="mt-3 max-w-md text-sm text-slate-600">
                If you already know what you want, send a sourcing request below.
              </p>
            </div>
          )}
        </div>
      </section>

      <section id="request-sourcing" className="scroll-mt-24 bg-white py-12 sm:py-20 lg:py-24">
        <div className="store-container">
          <div className="max-w-2xl">
            <h2 className="font-heading text-[1.45rem] font-medium tracking-tight text-[#2F2416] sm:text-[1.75rem]">
              Tell us what you want to source
            </h2>
            <p className="mt-3 max-w-lg text-[15px] leading-7 text-[#2F2416]/70">
              If it is not in the shop, send the product, quantity, and destination.
            </p>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setFormOpen((open) => !open)}
                className="inline-flex min-h-11 items-center justify-center border border-[#D94F30] bg-[#D94F30] px-5 text-[14px] font-medium text-white transition-colors hover:border-[#C4452A] hover:bg-[#C4452A]"
                aria-expanded={formOpen}
                aria-controls="home-sourcing-form"
              >
                {formOpen ? 'Hide form' : 'Send a request'}
              </button>
            </div>
            {formOpen ? (
              <div id="home-sourcing-form" className="mt-10">
                <SourcingRequestForm idPrefix="home-sourcing" showIntro={false} />
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
