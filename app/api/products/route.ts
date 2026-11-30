import { NextResponse } from 'next/server';
import { getAllProducts, getProductsByCategory, getBestSellers, getUnbrandedProducts } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const type = searchParams.get('type');

  try {
    if (type === 'best_sellers') {
      const products = getBestSellers();
      return NextResponse.json({ success: true, count: products.length, products });
    }
    if (type === 'unbranded') {
      const products = getUnbrandedProducts();
      return NextResponse.json({ success: true, count: products.length, products });
    }
    if (category) {
      const products = getProductsByCategory(category);
      return NextResponse.json({ success: true, count: products.length, products });
    }

    const products = getAllProducts();
    return NextResponse.json({ success: true, count: products.length, products });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
