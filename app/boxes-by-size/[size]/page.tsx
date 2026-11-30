import React from 'react';
import type { Metadata } from 'next';
import { getAllCategories, getProductsBySizeCategory, getAllProducts, parseProduct } from '@/lib/db';
import ProductCatalogView from '@/components/ProductCatalogView';

interface SizePageProps {
  params: Promise<{ size: string }>;
}

const sizeMeta: Record<string, { title: string; desc: string; sizeCategory: 'small' | 'medium' | 'large' }> = {
  small: {
    title: 'Small Packaging Boxes (Under 8")',
    desc: 'Compact custom mailers, retail product cartons, and pouches ideal for jewelry, cosmetics, phone cases, and delicate accessories.',
    sizeCategory: 'small'
  },
  medium: {
    title: 'Medium Packaging Boxes (8" to 12")',
    desc: 'The most popular packaging dimensions for subscription boxes, apparel, skincare bundles, footwear, and consumer goods.',
    sizeCategory: 'medium'
  },
  large: {
    title: 'Large Packaging Boxes (12"+)',
    desc: 'Heavy-duty corrugated shippers and large presentation cartons built for bulk merchandise, winter wear, electronics, and multi-product kits.',
    sizeCategory: 'large'
  }
};

export async function generateStaticParams() {
  return [
    { size: 'small' },
    { size: 'medium' },
    { size: 'large' }
  ];
}

export async function generateMetadata({ params }: SizePageProps): Promise<Metadata> {
  const { size } = await params;
  const config = sizeMeta[size.toLowerCase()] || sizeMeta.medium;

  return {
    title: `${config.title} | SGC Printing Solutions`,
    description: config.desc
  };
}

export default async function BoxesBySizePage({ params }: SizePageProps) {
  const { size } = await params;
  const config = sizeMeta[size.toLowerCase()] || sizeMeta.medium;

  const categories = getAllCategories();
  const rawProducts = getProductsBySizeCategory(config.sizeCategory);
  // If few products match specific size, fallback to all products
  const displayProducts = rawProducts.length > 0 ? rawProducts : getAllProducts();
  const products = displayProducts.map(parseProduct);

  return (
    <ProductCatalogView
      initialProducts={products}
      categories={categories}
      activeCategoryId="all"
      categoryTitle={config.title}
      categoryDescription={config.desc}
      categoryTagline="Engineered for Strength • Precision Sizing • Low 10-Unit MOQs"
    />
  );
}
