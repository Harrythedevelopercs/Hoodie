import React from 'react';
import type { Metadata } from 'next';
import { getAllCategories, getAllProducts, getCategoryBySlug, parseProduct } from '@/lib/db';
import ProductCatalogView from '@/components/ProductCatalogView';

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((c) => ({ category: c.id }));
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);

  if (!cat) {
    return {
      title: 'Custom Packaging Products | SGC Printing Solutions',
      description: 'Explore high-quality custom packaging boxes, mailers, and accessories.'
    };
  }

  return {
    title: `${cat.name} | SGC Printing Solutions`,
    description: cat.description || 'Custom branded packaging engineered for e-commerce and retail brands.'
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const categories = getAllCategories();
  const rawProducts = getAllProducts();
  const products = rawProducts.map(parseProduct);
  const currentCategory = getCategoryBySlug(category);

  return (
    <ProductCatalogView
      initialProducts={products}
      categories={categories}
      activeCategoryId={category}
      categoryTitle={currentCategory?.name}
      categoryDescription={currentCategory?.description || undefined}
      categoryTagline={currentCategory?.tagline || undefined}
    />
  );
}
