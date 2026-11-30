import React from 'react';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getAllPosts, getPostBySlug, getRelatedPosts } from '@/lib/db';
import BlogPostView from '@/components/content/BlogPostView';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({
    slug: post.slug
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: 'Article Not Found | SGC Printing Solutions',
      description: 'The requested packaging article could not be found.'
    };
  }

  return {
    title: `${post.title} | SGC Printing Solutions`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | SGC Printing Solutions`,
      description: post.excerpt,
      images: [post.cover_image]
    }
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = getRelatedPosts(post.category, post.slug, 3);

  return <BlogPostView post={post} relatedPosts={relatedPosts} />;
}
