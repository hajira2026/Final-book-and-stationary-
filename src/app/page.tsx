'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronDown,
  BookOpen,
  Star,
  Quote,
  ArrowRight,
  Play,
  Sparkles,
  Library,
  PenTool,
  GraduationCap,
  Gem,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { BookCard } from '@/components/books/BookCard';
import { ProductDetail } from '@/components/books/ProductDetail';
import { PageFlip } from '@/components/ui-custom/PageFlip';
import {
  categories,
  products,
  getFeaturedProducts,
  getTrendingProducts,
  getNewArrivals,
} from '@/lib/data/sample-data';
import { Product } from '@/types';
import { cn } from '@/lib/utils';

// Hero Section with Book Opening Animation
function HeroSection() {
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const heroSlides = [
    {
      title: 'Discover Your Next',
      highlight: 'Literary Adventure',
      description: 'Explore our curated collection of timeless classics and contemporary bestsellers',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=600&fit=crop',
    },
    {
      title: 'Premium Stationery',
      highlight: 'For Creative Minds',
      description: 'Handcrafted journals, pens, and artistic supplies for the discerning creator',
      image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=800&h=600&fit=crop',
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Trigger book opening animation after mount
    const timer = setTimeout(() => setIsBookOpen(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen overflow-hidden">
      {/* Background with parallax */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/10" />
        <div className="absolute inset-0 paper-texture opacity-50" />
        
        {/* Floating books decoration */}
        <div className="absolute top-20 left-10 w-32 h-48 bg-gradient-to-br from-primary/20 to-transparent rounded-sm transform -rotate-12 opacity-40" />
        <div className="absolute top-40 right-20 w-24 h-36 bg-gradient-to-br from-accent/30 to-transparent rounded-sm transform rotate-12 opacity-40" />
        <div className="absolute bottom-40 left-1/4 w-20 h-28 bg-gradient-to-br from-primary/10 to-transparent rounded-sm transform -rotate-6 opacity-30" />
      </motion.div>

      <div className="container mx-auto px-4 pt-12 pb-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-12rem)]">
          {/* Left Content */}
          <motion.div
            style={{ opacity }}
            className="space-y-8"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="secondary" className="mb-4">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Premium Books & Stationery
                </Badge>
                
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
                  {heroSlides[currentSlide].title}{' '}
                  <span className="text-primary block mt-2">
                    {heroSlides[currentSlide].highlight}
                  </span>
                </h1>
                
                <p className="text-lg text-muted-foreground max-w-md mb-8 font-reading">
                  {heroSlides[currentSlide].description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="group" asChild>
                <Link href="#featured">
                  Explore Collection
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button variant="outline" size="lg">
                <Play className="mr-2 h-4 w-4" />
                Watch Story
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t">
              <div>
                <p className="text-3xl font-bold font-serif text-primary">10K+</p>
                <p className="text-sm text-muted-foreground">Books Available</p>
              </div>
              <div>
                <p className="text-3xl font-bold font-serif text-primary">50K+</p>
                <p className="text-sm text-muted-foreground">Happy Readers</p>
              </div>
              <div>
                <p className="text-3xl font-bold font-serif text-primary">4.9</p>
                <p className="text-sm text-muted-foreground">Customer Rating</p>
              </div>
            </div>
          </motion.div>

          {/* Right - 3D Book Animation */}
          <div className="relative hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="relative w-full aspect-square max-w-md mx-auto"
              style={{ perspective: '1500px' }}
            >
              {/* Book Cover */}
              <motion.div
                initial={{ rotateY: -30 }}
                animate={{ rotateY: isBookOpen ? 0 : -30 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute inset-0"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Main Book */}
                <motion.div
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-80 rounded-sm overflow-hidden shadow-2xl"
                  animate={{
                    rotateY: isBookOpen ? -10 : 0,
                  }}
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop"
                    alt="Featured Book"
                    fill
                    className="object-cover"
                  />
                  
                  {/* Paper pages effect */}
                  <div className="absolute right-0 top-2 bottom-2 w-3 bg-gradient-to-l from-[#f5f0e6] to-[#e8e0d0]" />
                </motion.div>

                {/* Floating books */}
                <motion.div
                  className="absolute -left-8 top-1/4 w-40 h-56 rounded-sm overflow-hidden shadow-xl"
                  animate={{
                    y: [0, -10, 0],
                    rotateZ: [-5, -8, -5],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{ transform: 'rotateY(20deg) rotateX(10deg)' }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300&h=400&fit=crop"
                    alt="Book 2"
                    fill
                    className="object-cover"
                  />
                </motion.div>

                <motion.div
                  className="absolute -right-4 bottom-1/4 w-36 h-48 rounded-sm overflow-hidden shadow-xl"
                  animate={{
                    y: [0, 15, 0],
                    rotateZ: [8, 5, 8],
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 0.5,
                  }}
                  style={{ transform: 'rotateY(-15deg) rotateX(-5deg)' }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=300&h=400&fit=crop"
                    alt="Book 3"
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </motion.div>

              {/* Decorative elements */}
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-64 h-8 bg-gradient-to-t from-black/10 to-transparent blur-sm" />
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="text-sm text-muted-foreground mb-2">Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ChevronDown className="h-5 w-5 text-primary" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// Featured Books Section with Page Flip Effect
function FeaturedSection() {
  const featuredBooks = getFeaturedProducts();

  return (
    <section id="featured" className="py-24 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 paper-texture opacity-30" />
      
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            <BookOpen className="h-3 w-3 mr-1" />
            Curated Selection
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Featured Books
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-reading">
            Handpicked selections from our literary experts. Each book chosen for its 
            exceptional storytelling and lasting impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {featuredBooks.slice(0, 8).map((book, index) => (
            <BookCard key={book.id} product={book} index={index} />
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="outline" size="lg" asChild>
            <Link href="#books">
              View All Books
              <ChevronRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

// Categories Section
function CategoriesSection() {
  const categoryIcons: Record<string, React.ElementType> = {
    'Fiction': BookOpen,
    'Non-Fiction': GraduationCap,
    'Academic': Library,
    'Stationery': PenTool,
    "Children's Books": Sparkles,
    'Rare & Collectibles': Gem,
  };

  return (
    <section id="categories" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            Browse by Genre
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Explore Categories
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-reading">
            From captivating fiction to essential academic resources, find your perfect read.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, index) => {
            const IconComponent = categoryIcons[category.name] || BookOpen;
            
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`#${category.slug}`}>
                  <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-secondary/50 to-secondary/30 hover:from-primary/10 hover:to-primary/5 transition-all duration-500 cursor-pointer">
                    <CardContent className="p-6 md:p-8">
                      <div className="flex items-start justify-between mb-4">
                        <div className="p-3 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {category.productCount} items
                        </span>
                      </div>
                      <h3 className="font-serif text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                        {category.name}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2 font-reading">
                        {category.description}
                      </p>
                      <div className="flex items-center text-primary text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span>Explore</span>
                        <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// New Arrivals Section
function NewArrivalsSection() {
  const newBooks = getNewArrivals();

  return (
    <section id="new-arrivals" className="py-24 bg-secondary/20 relative overflow-hidden">
      <div className="absolute inset-0 paper-texture opacity-30" />
      
      <div className="container mx-auto px-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Badge variant="outline" className="mb-4">
              <Sparkles className="h-3 w-3 mr-1" />
              Just Arrived
            </Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              New Arrivals
            </h2>
            <p className="text-muted-foreground mb-8 font-reading">
              Fresh off the press! Be the first to explore our latest additions, 
              from newly published bestsellers to rare finds.
            </p>
            <Button asChild>
              <Link href="#new">
                View All New Arrivals
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {newBooks.slice(0, 4).map((book, index) => (
              <BookCard key={book.id} product={book} index={index} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Bestsellers/Trending Section
function TrendingSection() {
  const trendingBooks = getTrendingProducts();

  return (
    <section id="bestsellers" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            <Star className="h-3 w-3 mr-1 fill-yellow-400 text-yellow-400" />
            Reader Favorites
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Trending Now
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto font-reading">
            Discover what fellow readers are loving. These titles are flying off our shelves.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {trendingBooks.slice(0, 5).map((book, index) => (
            <BookCard key={book.id} product={book} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials Section
function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Chapter & Quill has become my go-to bookstore. The curated selection is impeccable, and I love the reading experience on their website.",
      author: "Sarah Mitchell",
      role: "Book Club Organizer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    },
    {
      quote: "The quality of their stationery collection is unmatched. Every journal I've purchased has been a treasure to write in.",
      author: "David Chen",
      role: "Writer & Poet",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    },
    {
      quote: "Fast shipping, beautiful packaging, and excellent customer service. This is how online bookstores should be!",
      author: "Emily Rodriguez",
      role: "Literature Teacher",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    },
  ];

  return (
    <section className="py-24 bg-primary/5 relative overflow-hidden">
      <div className="absolute inset-0 paper-texture opacity-20" />
      
      <div className="container mx-auto px-4 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <Badge variant="outline" className="mb-4">
            <Quote className="h-3 w-3 mr-1" />
            Reader Stories
          </Badge>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            What Our Readers Say
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full border-0 bg-background/80 backdrop-blur-sm">
                <CardContent className="p-6 md:p-8">
                  <Quote className="h-8 w-8 text-primary/30 mb-4" />
                  <p className="font-reading text-muted-foreground mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image
                        src={testimonial.avatar}
                        alt={testimonial.author}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Newsletter Section
function NewsletterSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-primary to-primary/80 rounded-3xl p-8 md:p-16 text-center text-primary-foreground overflow-hidden"
        >
          {/* Decorative books */}
          <div className="absolute -top-10 -left-10 w-40 h-56 bg-white/10 rounded-sm transform -rotate-12" />
          <div className="absolute -bottom-10 -right-10 w-32 h-44 bg-white/10 rounded-sm transform rotate-12" />
          
          <div className="relative z-10">
            <BookOpen className="h-12 w-12 mx-auto mb-6 opacity-90" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">
              Join Our Reading Community
            </h2>
            <p className="max-w-xl mx-auto mb-8 opacity-90">
              Subscribe to receive personalized book recommendations, exclusive offers, 
              and early access to new arrivals.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
              <Button
                type="submit"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 rounded-full"
              >
                Subscribe
              </Button>
            </form>
            
            <p className="text-sm mt-4 opacity-70">
              Join 10,000+ book lovers. Unsubscribe anytime.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// Main Page Component
export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);

  // Handle product click from any component
  useEffect(() => {
    const handleProductClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const productCard = target.closest('[data-product-id]');
      if (productCard) {
        const productId = productCard.getAttribute('data-product-id');
        const product = products.find(p => p.id === productId);
        if (product) {
          setSelectedProduct(product);
          setIsProductModalOpen(true);
        }
      }
    };

    document.addEventListener('click', handleProductClick);
    return () => document.removeEventListener('click', handleProductClick);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <HeroSection />
        <FeaturedSection />
        <CategoriesSection />
        <NewArrivalsSection />
        <TrendingSection />
        <TestimonialsSection />
        <NewsletterSection />
      </main>
      
      <Footer />
      
      {/* Product Detail Modal */}
      <ProductDetail
        product={selectedProduct}
        open={isProductModalOpen}
        onOpenChange={setIsProductModalOpen}
      />
    </div>
  );
}
