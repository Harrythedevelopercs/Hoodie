import React from 'react';
import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/db';
import BlogIndexView from '@/components/content/BlogIndexView';

export const metadata: Metadata = {
  title: 'Packaging Blog & Industry Insights | SGC Printing Solutions',
  description: 'Expert packaging guides, material comparisons, pre-press artwork tips, and sustainable box engineering from SGC Printing Solutions.',
  openGraph: {
    title: 'Packaging Blog & Industry Insights | SGC Printing Solutions',
    description: 'Expert packaging guides, material comparisons, and sustainable box engineering from SGC Printing Solutions.',
    images: ['/images/products/mailer-boxes.png']
  }
};

export default function BlogIndexPage() {
  const posts = getAllPosts();
  const rawCategories = Array.from(new Set(posts.map((p) => p.category)));
  const categories = ['All', ...rawCategories];

  return <BlogIndexView initialPosts={posts} categories={categories} />;
}
