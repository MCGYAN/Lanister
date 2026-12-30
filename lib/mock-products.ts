export type MockProduct = {
  id: string;
  name: string;
  slug: string;
  price: number;
  compare_at_price: number | null;
  quantity: number;
  moq: number;
  featured: boolean;
  rating_avg: number;
  review_count: number;
  description: string;
  status: string;
  metadata: Record<string, unknown> | null;
  created_at: string;
  category_id: string;
  categories: { id: string; name: string; slug: string };
  product_images: { url: string; position: number; alt_text: string }[];
  product_variants: never[];
};

const CREATED_AT = '2026-12-30T00:00:00.000Z';

export const MOCK_PRODUCTS: MockProduct[] = [
  {
    id: 'mock-wireless-bluetooth-headphones',
    name: 'Wireless Bluetooth Headphones',
    slug: 'wireless-bluetooth-headphones',
    price: 349,
    compare_at_price: null,
    quantity: 24,
    moq: 1,
    featured: true,
    rating_avg: 0,
    review_count: 0,
    description:
      'Mock storefront listing for Wireless Bluetooth Headphones. Price is a placeholder for preview only. Send a sourcing request for current availability and a real quote.',
    status: 'active',
    metadata: null,
    created_at: CREATED_AT,
    category_id: 'mock-electronics-gadgets',
    categories: { id: 'mock-electronics-gadgets', name: 'Electronics & Gadgets', slug: 'electronics-gadgets' },
    product_images: [
      {
        url: '/images/products/wireless-bluetooth-headphones.jpg',
        position: 0,
        alt_text: 'Wireless Bluetooth Headphones',
      },
    ],
    product_variants: [],
  },
  {
    id: 'mock-mens-casual-jacket',
    name: "Men's Casual Jacket",
    slug: 'mens-casual-jacket',
    price: 480,
    compare_at_price: null,
    quantity: 18,
    moq: 1,
    featured: true,
    rating_avg: 0,
    review_count: 0,
    description:
      "Mock storefront listing for Men's Casual Jacket. Price is a placeholder for preview only. Send a sourcing request for current availability and a real quote.",
    status: 'active',
    metadata: null,
    created_at: CREATED_AT,
    category_id: 'mock-clothing-fashion',
    categories: { id: 'mock-clothing-fashion', name: 'Clothing & Fashion', slug: 'clothing-fashion' },
    product_images: [
      {
        url: '/images/products/mens-casual-jacket.jpg',
        position: 0,
        alt_text: "Men's Casual Jacket",
      },
    ],
    product_variants: [],
  },
  {
    id: 'mock-modern-3-seater-sofa',
    name: 'Modern 3-Seater Sofa',
    slug: 'modern-3-seater-sofa',
    price: 6250,
    compare_at_price: null,
    quantity: 6,
    moq: 1,
    featured: true,
    rating_avg: 0,
    review_count: 0,
    description:
      'Mock storefront listing for Modern 3-Seater Sofa. Price is a placeholder for preview only. Send a sourcing request for current availability and a real quote.',
    status: 'active',
    metadata: null,
    created_at: CREATED_AT,
    category_id: 'mock-home-living',
    categories: { id: 'mock-home-living', name: 'Home & Living', slug: 'home-living' },
    product_images: [
      {
        url: '/images/products/modern-3-seater-sofa.jpg',
        position: 0,
        alt_text: 'Modern 3-Seater Sofa',
      },
    ],
    product_variants: [],
  },
  {
    id: 'mock-hydraulic-excavator',
    name: 'Hydraulic Excavator',
    slug: 'hydraulic-excavator',
    price: 248000,
    compare_at_price: null,
    quantity: 2,
    moq: 1,
    featured: true,
    rating_avg: 0,
    review_count: 0,
    description:
      'Mock storefront listing for Hydraulic Excavator. Price is a placeholder for preview only. Send a sourcing request for current availability and a real quote.',
    status: 'active',
    metadata: null,
    created_at: CREATED_AT,
    category_id: 'mock-heavy-machinery',
    categories: { id: 'mock-heavy-machinery', name: 'Heavy Machinery', slug: 'heavy-machinery' },
    product_images: [
      {
        url: '/images/products/hydraulic-excavator.jpg',
        position: 0,
        alt_text: 'Hydraulic Excavator',
      },
    ],
    product_variants: [],
  },
];

export function getMockProductBySlug(slug: string) {
  const decoded = decodeURIComponent(slug || '').trim();
  return MOCK_PRODUCTS.find((product) => product.slug === decoded || product.id === decoded) || null;
}

export function getMockFeaturedProducts(limit = 4) {
  return MOCK_PRODUCTS.filter((product) => product.featured).slice(0, limit);
}
