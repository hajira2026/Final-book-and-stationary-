import { NextResponse } from 'next/server';
import { getProductById, getProductBySlug } from '@/lib/data/sample-data';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  
  // Try to find by ID first, then by slug
  const product = getProductById(id) || getProductBySlug(id);
  
  if (!product) {
    return NextResponse.json(
      { error: 'Product not found' },
      { status: 404 }
    );
  }

  return NextResponse.json({ product });
}
