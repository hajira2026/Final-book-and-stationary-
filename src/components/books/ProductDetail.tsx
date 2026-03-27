'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingCart,
  Star,
  ChevronLeft,
  ChevronRight,
  X,
  Minus,
  Plus,
  Truck,
  Shield,
  RotateCcw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Separator } from '@/components/ui/separator';
import { useCartStore, useWishlistStore } from '@/stores';
import { Product } from '@/types';
import { cn } from '@/lib/utils';

interface ProductDetailProps {
  product: Product | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProductDetail({ product, open, onOpenChange }: ProductDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isRotating, setIsRotating] = useState(false);
  const [rotationY, setRotationY] = useState(-20);

  const addItem = useCartStore((state) => state.addItem);
  const toggleItem = useWishlistStore((state) => state.toggleItem);
  const hasItem = useWishlistStore((state) => product ? state.hasItem(product.id) : false);

  if (!product) return null;

  const isWishlisted = hasItem;
  const discount = product.comparePrice
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        author: product.author,
      });
    }
    setQuantity(1);
  };

  const handleToggleWishlist = () => {
    toggleItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      author: product.author,
    });
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + product.images.length) % product.images.length);
  };

  const handleRotate = (direction: 'left' | 'right') => {
    setIsRotating(true);
    setRotationY((prev) => prev + (direction === 'right' ? 45 : -45));
    setTimeout(() => setIsRotating(false), 500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-auto bg-background rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => onOpenChange(false)}
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid md:grid-cols-2 gap-8 p-6 md:p-8">
              {/* Left - Images */}
              <div className="space-y-4">
                {/* 3D Book Preview */}
                <div className="relative aspect-[3/4] bg-secondary/30 rounded-xl overflow-hidden">
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `perspective(1000px) rotateY(${rotationY}deg)`,
                      transformStyle: 'preserve-3d',
                    }}
                    animate={{ rotateY: rotationY }}
                    transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  >
                    {/* Book spine effect */}
                    <div
                      className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-black/30 to-transparent"
                      style={{
                        transform: 'rotateY(-90deg) translateX(-50%)',
                        transformOrigin: 'left',
                      }}
                    />
                    
                    <Image
                      src={product.images[currentImageIndex]}
                      alt={product.name}
                      fill
                      className="object-contain drop-shadow-2xl"
                      priority
                    />
                    
                    {/* Paper pages effect */}
                    <div
                      className="absolute right-0 top-4 bottom-4 w-3 bg-gradient-to-l from-[#f5f0e6] to-[#e8e0d0] rounded-r"
                      style={{
                        transform: 'translateX(100%)',
                      }}
                    />
                  </motion.div>

                  {/* 3D Rotation Controls */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    <Button
                      variant="secondary"
                      size="icon"
                      className="rounded-full"
                      onClick={() => handleRotate('left')}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="secondary"
                      size="icon"
                      className="rounded-full"
                      onClick={() => handleRotate('right')}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Image Navigation */}
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={prevImage}
                        className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        onClick={nextImage}
                        className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 hover:bg-white transition-colors"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </>
                  )}

                  {/* Badges */}
                  <div className="absolute top-4 left-4 flex flex-col gap-1">
                    {product.newArrival && (
                      <Badge variant="default" className="bg-primary">New</Badge>
                    )}
                    {product.trending && (
                      <Badge variant="secondary">Trending</Badge>
                    )}
                    {discount > 0 && (
                      <Badge variant="destructive">-{discount}%</Badge>
                    )}
                  </div>
                </div>

                {/* Thumbnail Strip */}
                {product.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {product.images.map((image, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={cn(
                          'relative w-16 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors',
                          index === currentImageIndex
                            ? 'border-primary'
                            : 'border-transparent hover:border-muted-foreground/30'
                        )}
                      >
                        <Image
                          src={image}
                          alt={`${product.name} ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Right - Details */}
              <div className="space-y-6">
                <div>
                  {product.author && (
                    <p className="text-sm text-muted-foreground mb-1 font-reading italic">
                      by {product.author}
                    </p>
                  )}
                  <h2 className="font-serif text-3xl font-bold">{product.name}</h2>
                  
                  {/* Rating */}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            'h-4 w-4',
                            i < Math.floor(product.rating)
                              ? 'fill-yellow-400 text-yellow-400'
                              : 'text-gray-300'
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-bold">${product.price.toFixed(2)}</span>
                  {product.comparePrice && (
                    <span className="text-xl text-muted-foreground line-through">
                      ${product.comparePrice.toFixed(2)}
                    </span>
                  )}
                  {discount > 0 && (
                    <Badge variant="destructive" className="text-sm">
                      Save ${(product.comparePrice! - product.price).toFixed(2)}
                    </Badge>
                  )}
                </div>

                <Separator />

                {/* Book Details */}
                {product.author && (
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    {product.author && (
                      <div>
                        <span className="text-muted-foreground">Author:</span>
                        <p className="font-medium">{product.author}</p>
                      </div>
                    )}
                    {product.publisher && (
                      <div>
                        <span className="text-muted-foreground">Publisher:</span>
                        <p className="font-medium">{product.publisher}</p>
                      </div>
                    )}
                    {product.format && (
                      <div>
                        <span className="text-muted-foreground">Format:</span>
                        <p className="font-medium">{product.format}</p>
                      </div>
                    )}
                    {product.pages && (
                      <div>
                        <span className="text-muted-foreground">Pages:</span>
                        <p className="font-medium">{product.pages}</p>
                      </div>
                    )}
                    {product.language && (
                      <div>
                        <span className="text-muted-foreground">Language:</span>
                        <p className="font-medium">{product.language}</p>
                      </div>
                    )}
                    {product.stock !== undefined && (
                      <div>
                        <span className="text-muted-foreground">Availability:</span>
                        <p className={cn(
                          'font-medium',
                          product.stock > 0 ? 'text-green-600' : 'text-red-600'
                        )}>
                          {product.stock > 0 ? `In Stock (${product.stock})` : 'Out of Stock'}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Quantity & Add to Cart */}
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  
                  <Button
                    className="flex-1"
                    size="lg"
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart className="h-5 w-5 mr-2" />
                    Add to Cart
                  </Button>
                  
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handleToggleWishlist}
                  >
                    <Heart
                      className={cn(
                        'h-5 w-5',
                        isWishlisted && 'fill-red-500 text-red-500'
                      )}
                    />
                  </Button>
                </div>

                {/* Features */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="flex flex-col items-center text-center p-3 bg-secondary/30 rounded-lg">
                    <Truck className="h-5 w-5 text-primary mb-1" />
                    <span className="text-xs font-medium">Free Shipping</span>
                    <span className="text-xs text-muted-foreground">Over $50</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-3 bg-secondary/30 rounded-lg">
                    <Shield className="h-5 w-5 text-primary mb-1" />
                    <span className="text-xs font-medium">Secure Payment</span>
                    <span className="text-xs text-muted-foreground">100% Safe</span>
                  </div>
                  <div className="flex flex-col items-center text-center p-3 bg-secondary/30 rounded-lg">
                    <RotateCcw className="h-5 w-5 text-primary mb-1" />
                    <span className="text-xs font-medium">Easy Returns</span>
                    <span className="text-xs text-muted-foreground">30 Days</span>
                  </div>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="description" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="description">Description</TabsTrigger>
                    <TabsTrigger value="details">Details</TabsTrigger>
                    <TabsTrigger value="reviews">Reviews</TabsTrigger>
                  </TabsList>
                  <TabsContent value="description" className="mt-4">
                    <p className="text-sm text-muted-foreground leading-relaxed font-reading">
                      {product.description}
                    </p>
                  </TabsContent>
                  <TabsContent value="details" className="mt-4">
                    <div className="space-y-2 text-sm">
                      {product.isbn && <p><strong>ISBN:</strong> {product.isbn}</p>}
                      {product.publishDate && <p><strong>Published:</strong> {product.publishDate}</p>}
                      {product.weight && <p><strong>Weight:</strong> {product.weight} lbs</p>}
                      {product.brand && <p><strong>Brand:</strong> {product.brand}</p>}
                      {product.material && <p><strong>Material:</strong> {product.material}</p>}
                      {product.dimensions && <p><strong>Dimensions:</strong> {product.dimensions}</p>}
                    </div>
                  </TabsContent>
                  <TabsContent value="reviews" className="mt-4">
                    <div className="text-center py-8 text-muted-foreground">
                      <p>Reviews coming soon!</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
