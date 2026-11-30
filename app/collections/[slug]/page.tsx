import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllCategories, getAllProducts, getCategoryBySlug, parseProduct } from '@/lib/db';
import ProductCatalogView from '@/components/ProductCatalogView';

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const categories = getAllCategories();
  return categories.map((c) => ({ slug: c.id }));
}

export async function generateMetadata({ params }: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);

  if (!cat) {
    return {
      title: 'Custom Packaging Collections | SGC Printing Solutions',
      description: 'Explore high-quality custom packaging boxes, mailers, and accessories.'
    };
  }

  return {
    title: `${cat.name} Collection | SGC Printing Solutions`,
    description: cat.description || 'Custom branded packaging engineered for e-commerce and retail brands.'
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const categories = getAllCategories();
  const rawProducts = getAllProducts();
  const products = rawProducts.map(parseProduct);
  const currentCategory = getCategoryBySlug(slug);

  if (!currentCategory && slug !== 'all') {
    // If not matching a category id, show all products
    return (
      <ProductCatalogView
        initialProducts={products}
        categories={categories}
        activeCategoryId="all"
        categoryTitle="All Custom Packaging"
        categoryDescription="Explore our complete collection of eco-friendly custom packaging, mailers, and cartons."
      />
    );
  }

  return (
    <ProductCatalogView
      initialProducts={products}
      categories={categories}
      activeCategoryId={slug}
      categoryTitle={currentCategory?.name || 'All Custom Packaging'}
      categoryDescription={currentCategory?.description || undefined}
      categoryTagline={currentCategory?.tagline || undefined}
    />
  );
}
