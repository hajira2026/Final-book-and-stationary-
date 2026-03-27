export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  comparePrice?: number;
  images: string[];
  categoryId: string;
  category?: Category;
  
  // Book-specific fields
  author?: string;
  isbn?: string;
  publisher?: string;
  publishDate?: string;
  pages?: number;
  language?: string;
  format?: 'Hardcover' | 'Paperback' | 'eBook';
  
  // Stationery-specific fields
  brand?: string;
  material?: string;
  dimensions?: string;
  
  // Common fields
  stock: number;
  sku?: string;
  weight?: number;
  featured: boolean;
  trending: boolean;
  newArrival: boolean;
  rating: number;
  reviewCount: number;
  
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  icon?: string;
  productCount?: number;
}

export interface Review {
  id: string;
  userId: string;
  productId: string;
  rating: number;
  title?: string;
  comment: string;
  user?: {
    name: string;
    avatar?: string;
  };
  createdAt: Date;
}

export interface OrderSummary {
  id: string;
  status: string;
  total: number;
  itemCount: number;
  createdAt: Date;
}

export type ProductWithCategory = Product & {
  category: Category;
};
