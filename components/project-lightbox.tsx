'use client';

import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectImage } from '@/lib/types';

interface LightboxProps {
  images: ProjectImage[];
  currentIndex: number;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function ProjectLightbox({ images, currentIndex, onClose, onNext, onPrev }: LightboxProps) {
  const image = images[currentIndex];

  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    },
    [onClose, onNext, onPrev]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [handleKey]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-[#1A1916]/95 lightbox-backdrop flex items-center justify-center"
        onClick={onClose}
      >
        {/* Close */}
        <button
          className="absolute top-5 right-5 z-10 w-10 h-10 flex items-center justify-center text-white/60 hover:text-white border border-white/20 hover:border-white/50 transition-colors"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        {/* Counter */}
        <div className="absolute top-5 left-1/2 -translate-x-1/2">
          <span className="label text-white/40">
            {currentIndex + 1} / {images.length}
          </span>
        </div>

        {/* Prev */}
        {images.length > 1 && (
          <button
            className="absolute left-5 z-10 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white border border-white/20 hover:border-white/50 transition-colors"
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
          >
            <ChevronLeft size={20} />
          </button>
        )}

        {/* Image */}
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.35 }}
          className="relative max-w-5xl max-h-[80vh] w-full mx-20"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative aspect-[16/10]">
            <Image
              src={image.url}
              alt={image.caption ?? ''}
              fill
              sizes="90vw"
              className="object-contain"
              priority
            />
          </div>
          {image.caption && (
            <p className="text-center text-sm text-white/40 mt-4">{image.caption}</p>
          )}
        </motion.div>

        {/* Next */}
        {images.length > 1 && (
          <button
            className="absolute right-5 z-10 w-12 h-12 flex items-center justify-center text-white/60 hover:text-white border border-white/20 hover:border-white/50 transition-colors"
            onClick={(e) => { e.stopPropagation(); onNext(); }}
          >
            <ChevronRight size={20} />
          </button>
        )}

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  if (i < currentIndex) onPrev();
                  else if (i > currentIndex) onNext();
                }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                  i === currentIndex ? 'bg-white scale-125' : 'bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
