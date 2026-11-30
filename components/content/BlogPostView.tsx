'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Calendar,
  Clock,
  ArrowRight,
  ChevronRight,
  Share2,
  Check,
  Tag,
  Box,
  Layers,
  Sparkles,
  Phone,
  Mail,
  CheckCircle2,
  ArrowLeft,
  Bookmark
} from 'lucide-react';
import { Post } from '@/lib/db';

interface BlogPostViewProps {
  post: Post;
  relatedPosts: Post[];
}

export default function BlogPostView({ post, relatedPosts }: BlogPostViewProps) {
  const [copied, setCopied] = useState(false);

  let tags: string[] = [];
  try {
    tags = post.tags_json ? JSON.parse(post.tags_json) : [];
  } catch {
    tags = [];
  }

  const handleCopyLink = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleShareTwitter = () => {
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      const text = encodeURIComponent(`Read "${post.title}" via SGC Printing Solutions`);
      window.open(`https://twitter.com/intent/tweet?url=${url}&text=${text}`, '_blank');
    }
  };

  const handleShareLinkedIn = () => {
    if (typeof window !== 'undefined') {
      const url = encodeURIComponent(window.location.href);
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${url}`, '_blank');
    }
  };

  return (
    <div className="bg-[#FAF9F5] min-h-screen pt-4 pb-24 text-[#0F172A]">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <ol className="flex items-center gap-2 text-xs font-semibold text-gray-500 overflow-x-auto no-scrollbar">
          <li>
            <Link href="/" className="hover:text-black transition-colors whitespace-nowrap">
              HOME
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <li>
            <Link href="/blog" className="hover:text-black transition-colors whitespace-nowrap">
              BLOG
            </Link>
          </li>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />
          <li className="text-gray-900 font-bold uppercase truncate max-w-xs sm:max-w-md">
            {post.title}
          </li>
        </ol>
      </nav>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-gray-600 hover:text-[#0F172A] transition-colors mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Guides</span>
        </Link>

        {/* Article Header */}
        <header className="max-w-4xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 text-xs font-bold uppercase tracking-wider text-[#0F172A] mb-4 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#C59B27]" />
            <span>{post.category}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0F172A] leading-tight">
            {post.title}
          </h1>

          <p className="mt-4 text-base sm:text-xl text-gray-600 leading-relaxed font-normal">
            {post.excerpt}
          </p>

          {/* Author & Meta Bar */}
          <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full bg-[#0F172A] text-white flex items-center justify-center font-black text-xs tracking-wider shadow">
                SGC
              </div>
              <div>
                <div className="text-sm font-bold text-gray-900">{post.author}</div>
                <div className="text-xs text-gray-500">{post.author_role}</div>
              </div>
            </div>

            <div className="flex items-center gap-4 text-xs font-semibold text-gray-500">
              <span className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-gray-400" />
                {post.published_at}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gray-400" />
                {post.read_time}
              </span>
            </div>

            {/* Social Share Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyLink}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 transition-colors shadow-sm"
                title="Copy link to clipboard"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="text-emerald-700">Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-3.5 h-3.5" />
                    <span>Copy Link</span>
                  </>
                )}
              </button>
              <button
                onClick={handleShareTwitter}
                className="px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 transition-colors shadow-sm"
                title="Share on X (Twitter)"
              >
                X
              </button>
              <button
                onClick={handleShareLinkedIn}
                className="px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-xs font-bold text-gray-700 transition-colors shadow-sm"
                title="Share on LinkedIn"
              >
                in
              </button>
            </div>
          </div>
        </header>

        {/* Hero Cover Image */}
        <div className="mt-8 rounded-2xl overflow-hidden border border-gray-200 bg-slate-100 shadow-sm relative aspect-[21/9] sm:aspect-[2/1] max-h-[500px]">
          <Image
            src={post.cover_image}
            alt={post.title}
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Main Grid: Content + Sticky Sidebar */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Article Content */}
          <main className="lg:col-span-8">
            <article className="bg-white rounded-2xl p-6 sm:p-10 border border-gray-200 shadow-sm">
              {/* Render Rich HTML Content */}
              <div
                className="prose prose-slate max-w-none 
                  prose-headings:text-[#0F172A] prose-headings:font-black prose-headings:tracking-tight
                  prose-h2:text-2xl sm:prose-h2:text-3xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:border-b prose-h2:border-gray-100 prose-h2:pb-2
                  prose-h3:text-xl sm:prose-h3:text-2xl prose-h3:mt-6 prose-h3:mb-3
                  prose-p:text-base sm:prose-p:text-lg prose-p:leading-relaxed prose-p:text-gray-700 prose-p:mb-5
                  prose-li:text-base sm:prose-li:text-lg prose-li:text-gray-700
                  prose-strong:text-[#0F172A] prose-strong:font-bold
                  prose-table:text-sm prose-th:bg-slate-50 prose-th:p-3 prose-td:p-3"
                dangerouslySetInnerHTML={{ __html: post.content }}
              />

              {/* Tags Section */}
              {tags.length > 0 && (
                <div className="mt-12 pt-8 border-t border-gray-100">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="w-4 h-4 text-gray-400 mr-1" />
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-500 mr-2">
                      Tags:
                    </span>
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 bg-slate-100 rounded-full text-xs font-semibold text-gray-700"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Author Bio Card */}
              <div className="mt-10 p-6 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#0F172A] text-white flex items-center justify-center font-black text-sm tracking-wider shrink-0 shadow">
                  SGC
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#0F172A]">
                    Written by {post.author}
                  </h4>
                  <p className="text-xs text-[#C59B27] font-bold uppercase tracking-wider mt-0.5">
                    {post.author_role}
                  </p>
                  <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                    SGC Printing Solutions engineering team specializes in custom corrugated packaging, folding cartons, high-volume flexographic printing, and sustainable packaging solutions for growing brands worldwide.
                  </p>
                </div>
              </div>
            </article>
          </main>

          {/* Sticky Sidebar */}
          <aside className="lg:col-span-4 space-y-8">
            {/* Quote Request Widget */}
            <div className="bg-[#0F172A] text-white rounded-2xl p-6 sm:p-8 shadow-xl sticky top-24">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[11px] font-bold uppercase tracking-wider text-[#C59B27] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                Custom Manufacturing
              </span>
              <h3 className="text-xl font-black tracking-tight leading-snug">
                Need Custom Packaging Built for Your Brand?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-gray-300 leading-relaxed">
                Work directly with SGC packaging engineers to craft tailor-made boxes, dielines, and unboxing experiences.
              </p>

              <div className="mt-6 space-y-2.5 text-xs text-gray-200 border-t border-white/10 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span>Low minimums from 100 boxes</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span>Free 3D dieline proofing & review</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span>Fast 10-business-day production</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#C59B27] shrink-0" />
                  <span>100% Recycled & FSC® Certified</span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Link
                  href="/quote"
                  className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#C59B27] hover:bg-[#b0881e] text-white text-xs font-black uppercase tracking-wider transition-all shadow"
                >
                  <span>Request a Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/free-sample"
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase tracking-wider transition-all border border-white/20"
                >
                  Order Free Sample Kit
                </Link>
              </div>

              <div className="mt-6 pt-5 border-t border-white/10 text-center">
                <p className="text-[11px] text-gray-400">Questions? Speak to our team:</p>
                <div className="mt-2 flex items-center justify-center gap-1.5 text-xs font-bold text-white">
                  <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>+1 (571) 518-4134</span>
                </div>
              </div>
            </div>

            {/* Popular Packaging Options Card */}
            <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-4">
                Popular Box Categories
              </h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link
                    href="/products/custom-mailer-boxes"
                    className="flex items-center justify-between text-gray-800 hover:text-black font-semibold py-1 group"
                  >
                    <span>Custom Mailer Boxes</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/custom-shipping-boxes"
                    className="flex items-center justify-between text-gray-800 hover:text-black font-semibold py-1 group"
                  >
                    <span>Custom Shipping Boxes</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/custom-carton-boxes"
                    className="flex items-center justify-between text-gray-800 hover:text-black font-semibold py-1 group"
                  >
                    <span>Custom Folding Cartons</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/custom-poly-mailers"
                    className="flex items-center justify-between text-gray-800 hover:text-black font-semibold py-1 group"
                  >
                    <span>Custom Poly Mailers</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/custom-packing-tape"
                    className="flex items-center justify-between text-gray-800 hover:text-black font-semibold py-1 group"
                  >
                    <span>Custom Packing Tape</span>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-black group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>

        {/* Related Articles Section */}
        {relatedPosts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-gray-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C59B27]">
                  Continue Learning
                </span>
                <h2 className="text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight mt-1">
                  Related Packaging Guides
                </h2>
              </div>
              <Link
                href="/blog"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#0F172A] hover:text-[#C59B27] transition-colors"
              >
                <span>View All Articles</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((rel) => (
                <article
                  key={rel.id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group"
                >
                  <Link
                    href={`/blog/${rel.slug}`}
                    className="relative block aspect-[16/10] bg-slate-100 overflow-hidden"
                  >
                    <Image
                      src={rel.cover_image}
                      alt={rel.title}
                      fill
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2 py-0.5 rounded bg-white/95 text-[10px] font-bold uppercase tracking-wider text-[#0F172A] shadow-sm">
                        {rel.category}
                      </span>
                    </div>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-medium text-gray-500 mb-2">
                        {rel.read_time} • {rel.published_at}
                      </div>
                      <Link href={`/blog/${rel.slug}`}>
                        <h3 className="text-base font-bold text-[#0F172A] group-hover:text-black line-clamp-2 leading-snug">
                          {rel.title}
                        </h3>
                      </Link>
                    </div>

                    <div className="pt-4 mt-4 border-t border-gray-100 flex items-center justify-between">
                      <span className="text-[11px] font-medium text-gray-500">{rel.author}</span>
                      <Link
                        href={`/blog/${rel.slug}`}
                        className="text-xs font-extrabold uppercase tracking-wider text-[#0F172A] group-hover:text-[#C59B27] inline-flex items-center gap-1"
                      >
                        <span>Read</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
