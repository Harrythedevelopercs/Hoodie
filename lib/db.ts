import Database from 'better-sqlite3';
import path from 'path';

export interface Product {
  id: number;
  slug: string;
  title: string;
  subtitle: string | null;
  category: string;
  category_name: string;
  description: string;
  long_description: string | null;
  starting_price: number;
  unit_label: string;
  min_quantity: number;
  image_url: string;
  hover_image_url: string | null;
  gallery_images_json: string | null;
  rating: number;
  reviews_count: number;
  badge: string | null;
  lead_time: string;
  material: string | null;
  material_options_json: string | null;
  print_options_json: string | null;
  sizes_json: string | null;
  size_category: string | null;
  volume_pricing_json: string | null;
  specs_json: string | null;
  features_json: string | null;
  faqs_json: string | null;
  dieline_filename: string | null;
  is_best_seller: number;
  is_unbranded: number;
  is_featured: number;
  created_at: string;
}

export interface PrintOption {
  id: string;
  name: string;
  multiplier: number;
}

export interface VolumePricingTier {
  qty: number;
  price: number;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface ParsedProduct extends Product {
  gallery_images: string[];
  material_options: string[];
  print_options: PrintOption[];
  sizes: string[];
  volume_pricing: VolumePricingTier[];
  specs: Record<string, string>;
  features: string[];
  faqs: ProductFaq[];
}

export interface Category {
  id: string;
  name: string;
  description: string | null;
  tagline: string | null;
  hero_image: string | null;
  display_order: number;
}

export interface Review {
  id: number;
  product_slug: string | null;
  author: string;
  rating: number;
  title: string;
  content: string;
  company_name: string | null;
  date: string | null;
  is_verified: number;
}

export interface Post {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  author_role: string;
  author_avatar: string;
  cover_image: string;
  read_time: string;
  published_at: string;
  is_featured: number;
  tags_json: string | null;
  created_at: string;
}

const dbPath = path.join(process.cwd(), 'data/products.db');

let dbInstance: Database.Database | null = null;

export function getDb(): Database.Database {
  if (!dbInstance) {
    try {
      dbInstance = new Database(dbPath, { readonly: true, fileMustExist: false });
    } catch {
      dbInstance = new Database(dbPath, { readonly: false });
    }
  }
  return dbInstance;
}

export function parseProduct(p: Product): ParsedProduct {
  let gallery_images: string[] = [];
  try {
    gallery_images = p.gallery_images_json ? JSON.parse(p.gallery_images_json) : [p.image_url];
  } catch {
    gallery_images = [p.image_url];
  }

  let material_options: string[] = [];
  try {
    material_options = p.material_options_json ? JSON.parse(p.material_options_json) : [p.material || 'Standard Corrugated'];
  } catch {
    material_options = [p.material || 'Standard Corrugated'];
  }

  let print_options: PrintOption[] = [];
  try {
    print_options = p.print_options_json ? JSON.parse(p.print_options_json) : [
      { id: 'outside', name: 'Outside Only', multiplier: 1.0 },
      { id: 'both', name: 'Inside & Outside', multiplier: 1.25 }
    ];
  } catch {
    print_options = [{ id: 'outside', name: 'Outside Only', multiplier: 1.0 }];
  }

  let sizes: string[] = [];
  try {
    sizes = p.sizes_json ? JSON.parse(p.sizes_json) : ['Standard Size'];
  } catch {
    sizes = ['Standard Size'];
  }

  let volume_pricing: VolumePricingTier[] = [];
  try {
    volume_pricing = p.volume_pricing_json ? JSON.parse(p.volume_pricing_json) : [
      { qty: p.min_quantity, price: p.starting_price }
    ];
  } catch {
    volume_pricing = [{ qty: p.min_quantity, price: p.starting_price }];
  }

  let specs: Record<string, string> = {};
  try {
    specs = p.specs_json ? JSON.parse(p.specs_json) : {};
  } catch {
    specs = {};
  }

  let features: string[] = [];
  try {
    features = p.features_json ? JSON.parse(p.features_json) : [];
  } catch {
    features = [];
  }

  let faqs: ProductFaq[] = [];
  try {
    faqs = p.faqs_json ? JSON.parse(p.faqs_json) : [];
  } catch {
    faqs = [];
  }

  return {
    ...p,
    gallery_images,
    material_options,
    print_options,
    sizes,
    volume_pricing,
    specs,
    features,
    faqs
  };
}

export function getAllProducts(options?: { category?: string; sort?: string; limit?: number }): Product[] {
  const db = getDb();
  let query = 'SELECT * FROM products';
  const params: (string | number)[] = [];

  if (options?.category && options.category !== 'all') {
    query += ' WHERE category = ?';
    params.push(options.category);
  }

  if (options?.sort === 'price-low') {
    query += ' ORDER BY starting_price ASC';
  } else if (options?.sort === 'price-high') {
    query += ' ORDER BY starting_price DESC';
  } else if (options?.sort === 'rating') {
    query += ' ORDER BY rating DESC, reviews_count DESC';
  } else {
    query += ' ORDER BY is_best_seller DESC, id ASC';
  }

  if (options?.limit) {
    query += ' LIMIT ?';
    params.push(options.limit);
  }

  return db.prepare(query).all(...params) as Product[];
}

export function getBestSellers(): Product[] {
  const db = getDb();
  return db.prepare('SELECT * FROM products WHERE is_best_seller = 1 ORDER BY id ASC').all() as Product[];
}

export function getUnbrandedProducts(): Product[] {
  const db = getDb();
  return db.prepare('SELECT * FROM products WHERE is_unbranded = 1 ORDER BY id ASC').all() as Product[];
}

export function getProductsByCategory(category: string): Product[] {
  const db = getDb();
  return db.prepare('SELECT * FROM products WHERE category = ? ORDER BY id ASC').all(category) as Product[];
}

const SLUG_ALIASES: Record<string, string> = {
  'custom-folding-cartons': 'custom-carton-boxes',
  'custom-poly-mailers': 'custom-poly-mailer',
  'custom-boxes': 'custom-mailer-boxes',
  'custom-corrugated-boxes': 'custom-mailer-boxes'
};

export function getProductBySlug(slug: string): Product | undefined {
  const db = getDb();
  const targetSlug = SLUG_ALIASES[slug] || slug;
  return db.prepare('SELECT * FROM products WHERE slug = ?').get(targetSlug) as Product | undefined;
}

export function getRelatedProducts(category: string, currentSlug: string, limit: number = 4): Product[] {
  const db = getDb();
  const sameCategory = db.prepare('SELECT * FROM products WHERE category = ? AND slug != ? LIMIT ?').all(category, currentSlug, limit) as Product[];
  if (sameCategory.length >= limit) {
    return sameCategory;
  }
  const remaining = limit - sameCategory.length;
  const others = db.prepare('SELECT * FROM products WHERE category != ? AND slug != ? ORDER BY is_best_seller DESC LIMIT ?').all(category, currentSlug, remaining) as Product[];
  return [...sameCategory, ...others];
}

export function getProductsBySizeCategory(size: 'small' | 'medium' | 'large'): Product[] {
  const db = getDb();
  return db.prepare('SELECT * FROM products WHERE size_category = ? ORDER BY id ASC').all(size) as Product[];
}

export function getAllCategories(): Category[] {
  const db = getDb();
  return db.prepare('SELECT * FROM categories ORDER BY display_order ASC').all() as Category[];
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM categories WHERE id = ?').get(slug) as Category | undefined;
}

export function getReviews(productSlug?: string): Review[] {
  const db = getDb();
  if (productSlug) {
    return db.prepare('SELECT * FROM reviews WHERE product_slug = ? ORDER BY id DESC').all(productSlug) as Review[];
  }
  return db.prepare('SELECT * FROM reviews ORDER BY id DESC').all() as Review[];
}

export function searchProducts(query: string): Product[] {
  const db = getDb();
  const searchPattern = `%${query}%`;
  return db.prepare(`
    SELECT * FROM products 
    WHERE title LIKE ? OR subtitle LIKE ? OR description LIKE ? OR category_name LIKE ?
    ORDER BY is_best_seller DESC, id ASC
  `).all(searchPattern, searchPattern, searchPattern, searchPattern) as Product[];
}

export function getAllPosts(options?: { category?: string; limit?: number }): Post[] {
  const db = getDb();
  let query = 'SELECT * FROM posts';
  const params: (string | number)[] = [];

  if (options?.category && options.category !== 'All') {
    query += ' WHERE category = ?';
    params.push(options.category);
  }

  query += ' ORDER BY is_featured DESC, id DESC';

  if (options?.limit) {
    query += ' LIMIT ?';
    params.push(options.limit);
  }

  return db.prepare(query).all(...params) as Post[];
}

export function getPostBySlug(slug: string): Post | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM posts WHERE slug = ?').get(slug) as Post | undefined;
}

export function getRelatedPosts(category: string, currentSlug: string, limit: number = 3): Post[] {
  const db = getDb();
  const sameCategory = db.prepare('SELECT * FROM posts WHERE category = ? AND slug != ? LIMIT ?').all(category, currentSlug, limit) as Post[];
  if (sameCategory.length >= limit) {
    return sameCategory;
  }
  const remaining = limit - sameCategory.length;
  const excludeIds = sameCategory.map((p) => p.id).join(',') || '0';
  const others = db.prepare(`SELECT * FROM posts WHERE slug != ? AND id NOT IN (${excludeIds}) ORDER BY id DESC LIMIT ?`).all(currentSlug, remaining) as Post[];
  return [...sameCategory, ...others];
}

export function getFeaturedPost(): Post | undefined {
  const db = getDb();
  return db.prepare('SELECT * FROM posts WHERE is_featured = 1 ORDER BY id DESC LIMIT 1').get() as Post | undefined;
}
