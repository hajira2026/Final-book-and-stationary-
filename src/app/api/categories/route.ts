import { NextResponse } from 'next/server';
import { categories } from '@/lib/data/sample-data';

export async function GET() {
  return NextResponse.json({ categories });
}
