import React from 'react';
import type { Metadata } from 'next';
import { getAllCategories, getAllProducts, parseProduct } from '@/lib/db';
import ProductCatalogView from '@/components/ProductCatalogView';

export const metadata: Metadata = {
  title: 'All Custom Packaging Products | SGC Printing Solutions',
  description: 'Browse our complete catalog of custom mailer boxes, corrugated shipping boxes, poly mailers, folding cartons, and eco-friendly accessories with low 10-unit MOQs.'
};

export default function AllProductsPage() {
  const categories = getAllCategories();
  const rawProducts = getAllProducts();
  const products = rawProducts.map(parseProduct);

  return (
    <ProductCatalogView
      initialProducts={products}
      categories={categories}
      activeCategoryId="all"
      categoryTitle="All Custom Packaging"
      categoryDescription="Explore our complete catalog of eco-friendly custom mailers, shipping cartons, folding cartons, and accessories with low 10-unit MOQs."
    />
  );
}
