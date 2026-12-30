'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useWishlist } from '@/context/WishlistContext';
import { useCMS } from '@/context/CMSContext';
import { ArrowUpRight, Heart } from 'lucide-react';

const COLOR_MAP: Record<string, string> = {
  black: '#000000', white: '#FFFFFF', red: '#EF4444', blue: '#B38A4A',
  navy: '#1E3A5F', green: '#22C55E', yellow: '#EAB308', orange: '#F97316',
  grey: '#6B7280', gray: '#6B7280', silver: '#C0C0C0', gold: '#FFD700',
  bronze: '#CD7F32', brown: '#8B4513'
};

export function getColorHex(colorName: string): string | null {
  const lower = colorName.toLowerCase().trim();
  if (COLOR_MAP[lower]) return COLOR_MAP[lower];
  for (const [key, val] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) return val;
  }
  return null;
}

export interface ColorVariant {
  name: string;
  hex: string;
}

interface ProductCardProps {
  id: string;
  slug: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating?: number;
  reviewCount?: number;
  badge?: string;
  inStock?: boolean;
  maxStock?: number;
  moq?: number;
  hasVariants?: boolean;
  minVariantPrice?: number;
  colorVariants?: ColorVariant[];
  shortDescription?: string;
  categoryName?: string;
  categorySlug?: string;
  compact?: boolean;
  priority?: boolean;
}

export default function ProductCard({
  id,
  slug,
  name,
  price,
  originalPrice,
  image,
  rating = 0,
  reviewCount = 0,
  inStock = true,
  hasVariants = false,
  minVariantPrice,
  colorVariants = [],
  categoryName,
  priority = false,
}: ProductCardProps) {
  const wishlist = useWishlist();
  const { getSetting } = useCMS();
  const [activeColor, setActiveColor] = useState<string | null>(null);

  const sym = getSetting('currency_symbol') || 'GH¢';
  const displayPrice = hasVariants && minVariantPrice ? minVariantPrice : price;
  const isWishlisted = wishlist?.isInWishlist(id) ?? false;
  const MAX_SWATCHES = 4;
  const formatPrice = (val: number) => `${sym}${val.toLocaleString('en-GH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

  const priceLabel = () => {
    if (hasVariants && minVariantPrice) return formatPrice(minVariantPrice);
    return formatPrice(price);
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isWishlisted) wishlist?.removeFromWishlist(id);
    else wishlist?.addToWishlist({ id, name, price, originalPrice, image, rating, reviewCount, inStock, slug });
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden border border-[#E4D3B4] bg-[#FBF7F0] transition-colors duration-300 hover:border-[#B38A4A]">
      <div className="relative bg-[#F3E5CA]">
        <Link href={`/product/${slug}`} className="relative block aspect-[4/5] w-full">
          <Image
            src={image}
            alt={name}
            fill
            priority={priority}
            sizes="(max-width: 1024px) 45vw, 25vw"
            quality={priority ? 78 : 68}
            className="object-cover object-center"
          />
        </Link>

        <button
          type="button"
          onClick={handleWishlistToggle}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center border border-[#E4D3B4] bg-[#FBF7F0] text-[#7A5C2E] transition-colors hover:border-[#B38A4A] hover:text-[#2F2416]"
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-[#B38A4A] text-[#B38A4A]' : ''}`} strokeWidth={1.6} />
        </button>

        {!inStock && (
          <div className="absolute inset-x-3 bottom-3 z-10 border border-[#E4D3B4] bg-[#FBF7F0]/95 px-3 py-1.5">
            <span className="text-[11px] font-medium tracking-[0.12em] text-[#7A5C2E]">Unavailable</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col border-t border-[#E4D3B4] px-2.5 py-3 sm:px-4 sm:py-4">
        {categoryName ? (
          <p className="mb-1.5 truncate text-[10px] font-medium uppercase tracking-[0.16em] text-[#7A5C2E]">
            {categoryName}
          </p>
        ) : null}

        <Link href={`/product/${slug}`}>
          <h3 className="font-heading line-clamp-2 text-[13px] font-medium leading-snug text-[#2F2416] sm:text-[15px]">
            {name}
          </h3>
        </Link>

        {colorVariants.length > 0 && (
          <div className="mt-2.5 flex items-center gap-1.5">
            {colorVariants.slice(0, MAX_SWATCHES).map((color) => (
              <button
                key={color.name}
                title={color.name}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveColor(activeColor === color.name ? null : color.name);
                }}
                className={`h-3.5 w-3.5 rounded-full border border-[#E4D3B4] ${activeColor === color.name ? 'ring-1 ring-[#B38A4A] ring-offset-1' : ''}`}
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-col items-start gap-1 pt-3 sm:flex-row sm:items-end sm:justify-between sm:gap-3">
          <div className="min-w-0">
            <p className="font-heading text-[13px] font-semibold text-[#B38A4A] sm:text-[15px]">{priceLabel()}</p>
            {originalPrice && originalPrice > displayPrice ? (
              <p className="text-[12px] text-[#2F2416]/40 line-through">{formatPrice(originalPrice)}</p>
            ) : null}
          </div>
          <Link
            href={`/product/${slug}`}
            className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[#7A5C2E] transition-colors group-hover:text-[#B38A4A]"
          >
            View
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
          </Link>
        </div>
      </div>
    </article>
  );
}
