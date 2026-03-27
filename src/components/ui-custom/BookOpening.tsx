'use client';

import { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BookOpeningProps {
  isOpen: boolean;
  frontCover: ReactNode;
  backCover: ReactNode;
  pages: ReactNode[];
  onPageTurn?: (pageIndex: number) => void;
  className?: string;
}

export function BookOpening({
  isOpen,
  frontCover,
  backCover,
  pages,
  onPageTurn,
  className = '',
}: BookOpeningProps) {
  const [currentPage, setCurrentPage] = useState(-1);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isOpen && currentPage === -1) {
      // Start opening animation
      setTimeout(() => {
        setIsAnimating(true);
        setCurrentPage(0);
        setTimeout(() => setIsAnimating(false), 800);
      }, 300);
    }
  }, [isOpen, currentPage]);

  const goToNextPage = () => {
    if (isAnimating || currentPage >= pages.length) return;
    setIsAnimating(true);
    const nextPage = currentPage + 1;
    setCurrentPage(nextPage);
    onPageTurn?.(nextPage);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const goToPrevPage = () => {
    if (isAnimating || currentPage <= 0) return;
    setIsAnimating(true);
    const prevPage = currentPage - 1;
    setCurrentPage(prevPage);
    onPageTurn?.(prevPage);
    setTimeout(() => setIsAnimating(false), 600);
  };

  return (
    <div
      className={`relative ${className}`}
      style={{
        perspective: '2000px',
        perspectiveOrigin: 'center center',
      }}
    >
      <div
        className="relative w-full h-full"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Back Cover */}
        <motion.div
          className="absolute inset-0"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isOpen ? -180 : 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          style={{
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
          }}
        >
          {backCover}
        </motion.div>

        {/* Front Cover */}
        <motion.div
          className="absolute inset-0"
          initial={{ rotateY: 0 }}
          animate={{ rotateY: isOpen ? -160 : 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut', delay: 0.1 }}
          style={{
            transformStyle: 'preserve-3d',
            backfaceVisibility: 'hidden',
            transformOrigin: 'left center',
          }}
        >
          {frontCover}
        </motion.div>

        {/* Pages */}
        <AnimatePresence>
          {pages.map((page, index) => (
            index <= currentPage && (
              <motion.div
                key={index}
                className="absolute inset-0"
                initial={{ rotateY: -90 }}
                animate={{ rotateY: index === currentPage ? 0 : -180 }}
                exit={{ rotateY: -180 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                style={{
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                  transformOrigin: 'left center',
                  zIndex: pages.length - index,
                }}
              >
                {page}
              </motion.div>
            )
          ))}
        </AnimatePresence>
      </div>

      {/* Navigation Controls */}
      {isOpen && currentPage >= 0 && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4 z-50">
          <button
            onClick={goToPrevPage}
            disabled={currentPage <= 0 || isAnimating}
            className="px-4 py-2 bg-secondary rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-secondary/80 transition-colors"
          >
            ← Previous
          </button>
          <span className="py-2 text-muted-foreground">
            {currentPage + 1} / {pages.length + 1}
          </span>
          <button
            onClick={goToNextPage}
            disabled={currentPage >= pages.length || isAnimating}
            className="px-4 py-2 bg-secondary rounded-lg disabled:opacity-30 disabled:cursor-not-allowed hover:bg-secondary/80 transition-colors"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
}
