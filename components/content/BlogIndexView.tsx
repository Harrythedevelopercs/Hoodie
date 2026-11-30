'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Search,
  Calendar,
  Clock,
  ArrowRight,
  ChevronRight,
  Sparkles,
  BookOpen,
  Tag,
  Box,
  Layers,
  CheckCircle2,
  Phone
} from 'lucide-react';
import { Post } from '@/lib/db';

interface BlogIndexViewProps {
  initialPosts: Post[];
  categories: string[];
}

export default function BlogIndexView({ initialPosts, categories }: BlogIndexViewProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Find featured post
  const featuredPost = useMemo(() => {
    return initialPosts.find((p) => p.is_featured === 1) || initialPosts[0];
  }, [initialPosts]);

  // Filtered posts (excluding featured post when viewing "All" and no search query, or including if searching)
  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        searchQuery.trim() === '' ||
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [initialPosts, selectedCategory, searchQuery]);

  return (
    <div className="bg-[#FAF9F5] min-h-screen pt-4 pb-24 text-[#0F172A]">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex items-center gap-2 text-xs font-semibold text-gray-500">
          <li>
            <Link href="/" className="hover:text-black transition-colors">
              HOME
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <li className="text-gray-900 font-bold uppercase">BLOG & PACKAGING INSIGHTS</li>
        </ol>
      </nav>

      {/* Hero Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-8">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 border border-slate-200 text-[#0F172A] text-xs font-bold uppercase tracking-wider mb-4">
              <BookOpen className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>SGC Knowledge Center</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0F172A]">
              Packaging Insights & Industry Guides
            </h1>
            <p className="mt-3 text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
              Expert advice on custom box structural design, pre-press color management, material specifications, and unboxing strategies for high-growth commerce brands.
            </p>
          </div>

          {/* Search Box */}
          <div className="w-full md:w-80 relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              placeholder="Search packaging guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0F172A] focus:border-transparent transition-all shadow-sm"
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-6 no-scrollbar">
          {categories.map((cat) => {
            const isActive = selectedCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold tracking-wide uppercase whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-[#0F172A] text-white shadow-sm'
                    : 'bg-white text-gray-700 border border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured Post Hero Banner (Shown when not filtering by specific search) */}
        {!searchQuery && selectedCategory === 'All' && featuredPost && (
          <div className="mt-2 mb-14 bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
              <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-[420px] bg-slate-50 overflow-hidden">
                <Image
                  src={featuredPost.cover_image}
                  alt={featuredPost.title}
                  fill
                  className="object-cover object-center hover:scale-105 transition-transform duration-500"
                  priority
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F172A] text-white text-[11px] font-extrabold uppercase tracking-wider shadow">
                    <Sparkles className="w-3 h-3 text-[#C59B27]" />
                    Featured Guide
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-xs font-semibold text-gray-500 mb-3">
                    <span className="text-[#C59B27] font-bold uppercase tracking-wider">
                      {featuredPost.category}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {featuredPost.read_time}
                    </span>
                  </div>

                  <Link href={`/blog/${featuredPost.slug}`}>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] hover:text-black leading-snug tracking-tight">
                      {featuredPost.title}
                    </h2>
                  </Link>

                  <p className="mt-4 text-sm sm:text-base text-gray-600 line-clamp-3 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>
                </div>

                <div className="pt-8 border-t border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-xs text-[#0F172A]">
                      SGC
                    </div>
                    <div>
                      <div className="text-xs font-bold text-gray-900">{featuredPost.author}</div>
                      <div className="text-[11px] text-gray-500">{featuredPost.published_at}</div>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F172A] hover:text-[#C59B27] transition-colors"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Blog Post Grid */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-black text-[#0F172A] tracking-tight">
              {searchQuery
                ? `Search Results for "${searchQuery}" (${filteredPosts.length})`
                : selectedCategory === 'All'
                ? 'Latest Articles & Guides'
                : `${selectedCategory} (${filteredPosts.length})`}
            </h2>
            <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
              {filteredPosts.length} {filteredPosts.length === 1 ? 'Article' : 'Articles'}
            </span>
          </div>

          {filteredPosts.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center my-8">
              <Box className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900">No articles found</h3>
              <p className="text-sm text-gray-500 mt-1 max-w-md mx-auto">
                We couldn&apos;t find any posts matching your criteria. Try searching for a different keyword or view all categories.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                }}
                className="mt-5 px-5 py-2.5 bg-[#0F172A] text-white text-xs font-bold uppercase tracking-wider rounded-lg hover:bg-black transition-colors"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => {
                let tags: string[] = [];
                try {
                  tags = post.tags_json ? JSON.parse(post.tags_json) : [];
                } catch {
                  tags = [];
                }

                return (
                  <article
                    key={post.id}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md hover:border-gray-300 transition-all flex flex-col group"
                  >
                    {/* Thumbnail Image */}
                    <Link
                      href={`/blog/${post.slug}`}
                      className="relative block aspect-[16/10] bg-slate-100 overflow-hidden"
                    >
                      <Image
                        src={post.cover_image}
                        alt={post.title}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded bg-white/95 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-[#0F172A] shadow-sm">
                          {post.category}
                        </span>
                      </div>
                    </Link>

                    {/* Content */}
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Meta */}
                        <div className="flex items-center gap-2 text-xs font-medium text-gray-500 mb-2.5">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-gray-400" />
                            {post.read_time}
                          </span>
                          <span>•</span>
                          <span>{post.published_at}</span>
                        </div>

                        {/* Title */}
                        <Link href={`/blog/${post.slug}`}>
                          <h3 className="text-lg font-bold text-[#0F172A] group-hover:text-black leading-snug line-clamp-2 transition-colors">
                            {post.title}
                          </h3>
                        </Link>

                        {/* Excerpt */}
                        <p className="mt-2.5 text-sm text-gray-600 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Footer & Read Link */}
                      <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-600">{post.author}</span>
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#0F172A] group-hover:text-[#C59B27] transition-colors"
                        >
                          <span>Read</span>
                          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom CTA Banner for Custom Quotes */}
        <div className="mt-20 bg-[#0F172A] rounded-2xl text-white p-8 sm:p-12 relative overflow-hidden shadow-xl">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold uppercase tracking-wider text-white mb-4">
              <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
              Ready to Upgrade Your Packaging?
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              Turn Knowledge Into Custom Boxes Built for Your Brand
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-300 leading-relaxed">
              From custom mailer boxes to RSC heavy-duty shipping cartons, our structural engineers help you choose the right materials, optimize dielines, and verify print colors.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/quote"
                className="px-6 py-3 rounded-lg bg-[#C59B27] hover:bg-[#b0881e] text-white text-xs font-black uppercase tracking-wider transition-all shadow-md"
              >
                Request a Custom Quote
              </Link>
              <Link
                href="/free-sample"
                className="px-6 py-3 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all border border-white/20"
              >
                Order Free Sample Kit
              </Link>
              <div className="flex items-center gap-2 text-xs text-gray-300 ml-auto pt-2 sm:pt-0">
                <Phone className="w-4 h-4 text-[#C59B27]" />
                <span className="font-bold">+1 (571) 518-4134</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
