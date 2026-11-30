import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllProducts, getProductBySlug, getRelatedProducts, getReviews, parseProduct } from '@/lib/db';
import ProductDetailView from '@/components/ProductDetailView';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = getAllProducts();
  const baseParams = products.map((p) => ({ slug: p.slug }));
  const aliasParams = [
    { slug: 'custom-folding-cartons' },
    { slug: 'custom-poly-mailers' },
    { slug: 'custom-boxes' }
  ];
  return [...baseParams, ...aliasParams];
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found | SGC Printing Solutions',
      description: 'The requested packaging product could not be found.'
    };
  }

  return {
    title: `${product.title} | SGC Printing Solutions`,
    description: product.description,
    openGraph: {
      title: `${product.title} | SGC Printing Solutions`,
      description: product.description,
      images: [product.image_url]
    }
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const rawProduct = getProductBySlug(slug);

  if (!rawProduct) {
    notFound();
  }

  const product = parseProduct(rawProduct);
  const rawRelated = getRelatedProducts(product.category, product.slug, 4);
  const relatedProducts = rawRelated.map(parseProduct);
  const reviews = getReviews(product.slug);

  return (
    <ProductDetailView
      product={product}
      relatedProducts={relatedProducts}
      reviews={reviews}
    />
  );
}
