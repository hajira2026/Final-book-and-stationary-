import { NextResponse } from 'next/server';
import { products, getFeaturedProducts, getTrendingProducts, getNewArrivals, getProductsByCategory, searchProducts } from '@/lib/data/sample-data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const featured = searchParams.get('featured');
  const trending = searchParams.get('trending');
  const newArrivals = searchParams.get('newArrivals');
  const q = searchParams.get('q');
  const limit = parseInt(searchParams.get('limit') || '20');
  const offset = parseInt(searchParams.get('offset') || '0');

  let result;

  if (featured === 'true') {
    result = getFeaturedProducts();
  } else if (trending === 'true') {
    result = getTrendingProducts();
  } else if (newArrivals === 'true') {
    result = getNewArrivals();
  } else if (category) {
    result = getProductsByCategory(category);
  } else if (q) {
    result = searchProducts(q);
  } else {
    result = products;
  }

  // Apply pagination
  const paginatedResult = result.slice(offset, offset + limit);

  return NextResponse.json({
    products: paginatedResult,
    total: result.length,
    limit,
    offset,
    hasMore: offset + limit < result.length,
  });
}
