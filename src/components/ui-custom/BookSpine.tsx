'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import Image from 'next/image';
import { cn } from '@/lib/utils';

interface BookSpineProps {
  src: string;
  alt: string;
  title: string;
  author?: string;
  className?: string;
  width?: number;
  height?: number;
}

export function BookSpine({
  src,
  alt,
  title,
  author,
  className,
  width = 48,
  height = 320,
}: BookSpineProps) {
  const x = useMotionValue(0);
  const rotateY = useTransform(x, [-100, 0, 100], [-30, 0, 30]);
  const rotateZ = useTransform(x, [-100, 0, 100], [-5, 0, 5]);
  
  const springConfig = { stiffness: 300, damping: 30 };
  const rotateYSpring = useSpring(rotateY, springConfig);
  const rotateZSpring = useSpring(rotateZ, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    x.set(e.clientX - centerX);
  };

  const handleMouseLeave = () => {
    x.set(0);
  };

  return (
    <motion.div
      className={cn(
        'relative cursor-pointer transform-gpu',
        className
      )}
      style={{
        width,
        height,
        perspective: '1000px',
        rotateY: rotateYSpring,
        rotateZ: rotateZSpring,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.05 }}
    >
      {/* Book spine with gradient */}
      <div
        className="absolute inset-0 rounded-sm overflow-hidden shadow-lg"
        style={{
          background: 'linear-gradient(to right, rgba(0,0,0,0.3), transparent 10%, transparent 90%, rgba(0,0,0,0.2))',
        }}
      >
        {/* Title rotated for spine */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className="text-white font-serif text-xs font-medium text-center px-2"
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'rotate(180deg)',
              textShadow: '0 1px 2px rgba(0,0,0,0.5)',
            }}
          >
            <p className="line-clamp-1">{title}</p>
            {author && (
              <p className="text-white/70 text-[10px] mt-1">by {author}</p>
            )}
          </div>
        </div>
      </div>

      {/* Book cover preview (visible on hover) */}
      <motion.div
        className="absolute top-0 left-0 w-40 h-60 rounded-sm overflow-hidden shadow-xl"
        initial={{ opacity: 0, x: 0, rotateY: -90 }}
        whileHover={{
          opacity: 1,
          x: width + 8,
          rotateY: 0,
        }}
        transition={{ duration: 0.3 }}
        style={{
          transformOrigin: 'left center',
        }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
        />
      </motion.div>
    </motion.div>
  );
}
