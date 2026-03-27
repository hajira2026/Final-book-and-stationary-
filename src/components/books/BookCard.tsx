'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useCartStore, useWishlistStore } from '@/stores';
import { Product } from '@/types';
import { cn } from '@/lib/utils';

interface BookCardProps {
  product: Product;
  index?: number;
  variant?: 'default' | 'featured' | 'compact';
}

export function BookCard({ product, index = 0, variant = 'default' }: BookCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const addItem = useCartStore((state) => state.addItem);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const hasItem = useWishlistStore((state) => state.hasItem(product.id));
  
  const isWishlisted = hasItem;
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      author: product.author,
    });
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      author: product.author,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link href={`#product/${product.slug}`}>
        <Card
          className={cn(
            'group relative overflow-hidden border-0 bg-transparent shadow-none',
            'hover:shadow-xl transition-all duration-500',
            variant === 'featured' && 'col-span-2 row-span-2'
          )}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative">
            {/* Book Cover with 3D Effect */}
            <div
              className={cn(
                'relative mx-auto transition-all duration-500 ease-out',
                'preserve-3d',
                variant === 'default' && 'w-40 h-60 md:w-48 md:h-72',
                variant === 'featured' && 'w-56 h-80 md:w-64 md:h-96',
                variant === 'compact' && 'w-32 h-48'
              )}
              style={{
                transform: isHovered
                  ? 'perspective(1000px) rotateY(-15deg) translateX(10px)'
                  : 'perspective(1000px) rotateY(0deg) translateX(0px)',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Book spine shadow */}
              <div
                className="absolute left-0 top-0 bottom-0 w-4 bg-gradient-to-r from-black/30 to-transparent z-10 rounded-l-sm"
                style={{
                  transform: 'rotateY(-90deg) translateX(-50%)',
                  transformOrigin: 'left',
                }}
              />
              
              {/* Cover Image */}
              <div className="relative w-full h-full rounded-sm overflow-hidden shadow-lg">
                <div className="absolute inset-0 bg-secondary animate-pulse" />
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className={cn(
                    'object-cover transition-all duration-700',
                    imageLoaded ? 'opacity-100' : 'opacity-0',
                    isHovered && 'scale-105'
                  )}
                  sizes="(max-width: 768px) 160px, 192px"
                  onLoad={() => setImageLoaded(true)}
                />
                
                {/* Paper texture overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/10 pointer-events-none" />
                
                {/* Hover overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  className="absolute inset-0 bg-black/40 flex items-center justify-center gap-2"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: isHovered ? 1 : 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <Button
                      size="icon"
                      variant="secondary"
                      className="rounded-full h-10 w-10"
                      onClick={handleAddToCart}
                    >
                      <ShoppingCart className="h-5 w-5" />
                    </Button>
                  </motion.div>
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: isHovered ? 1 : 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <Button
                      size="icon"
                      variant="secondary"
                      className="rounded-full h-10 w-10"
                    >
                      <Eye className="h-5 w-5" />
                    </Button>
                  </motion.div>
                </motion.div>
              </div>

              {/* Book pages effect on the side */}
              <div
                className="absolute right-0 top-2 bottom-2 w-2 bg-gradient-to-l from-[#f5f0e6] to-[#e8e0d0] rounded-r-sm"
                style={{
                  transform: 'translateX(100%)',
                }}
              >
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute right-0 w-1 h-full bg-gradient-to-l from-[#ede5d8] to-transparent"
                    style={{ right: `${i * 1}px` }}
                  />
                ))}
              </div>
            </div>

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1 z-20">
              {product.newArrival && (
                <Badge variant="default" className="bg-primary text-primary-foreground text-xs">
                  New
                </Badge>
              )}
              {product.trending && (
                <Badge variant="secondary" className="text-xs">
                  Trending
                </Badge>
              )}
              {discount > 0 && (
                <Badge variant="destructive" className="text-xs">
                  -{discount}%
                </Badge>
              )}
            </div>

            {/* Wishlist Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleToggleWishlist}
              className={cn(
                'absolute top-2 right-2 z-20 p-2 rounded-full',
                'bg-white/80 dark:bg-black/50 backdrop-blur-sm',
                'hover:bg-white dark:hover:bg-black/70 transition-colors',
                'shadow-md'
              )}
            >
              <Heart
                className={cn(
                  'h-4 w-4 transition-colors',
                  isWishlisted ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
                )}
              />
            </motion.button>
          </div>

          {/* Product Info */}
          <CardContent className={cn('pt-4 px-0', variant === 'compact' && 'pt-2')}>
            {product.author && (
              <p className="text-xs text-muted-foreground mb-1 font-reading italic">
                by {product.author}
              </p>
            )}
            <h3 className="font-serif font-semibold line-clamp-2 leading-tight mb-2 group-hover:text-primary transition-colors">
              {product.name}
            </h3>
            
            {variant !== 'compact' && (
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'h-3 w-3',
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      )}
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  ({product.reviewCount})
                </span>
              </div>
            )}

            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-lg">${product.price.toFixed(2)}</span>
              {product.comparePrice && (
                <span className="text-sm text-muted-foreground line-through">
                  ${product.comparePrice.toFixed(2)}
                </span>
              )}
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  );
}
