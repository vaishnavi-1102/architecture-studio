'use client';

import { motion } from 'framer-motion';
import type { Testimonial } from '@/lib/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export default function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
      className="bg-[#FAF8F4] border border-[#E4DDD5] p-8 flex flex-col gap-6"
    >
      {/* Quote mark */}
      <div className="font-display text-6xl leading-none text-[#D8D2CA] select-none">&ldquo;</div>

      {/* Content */}
      <blockquote className="font-display text-xl leading-relaxed text-[#1A1916] flex-1">
        {testimonial.content}
      </blockquote>

      {/* Attribution */}
      <div className="pt-4 border-t border-[#E4DDD5]">
        <p className="font-medium text-sm text-[#1A1916]">{testimonial.name}</p>
        {(testimonial.title || testimonial.company) && (
          <p className="text-xs text-[#8A7F72] mt-0.5">
            {[testimonial.title, testimonial.company].filter(Boolean).join(', ')}
          </p>
        )}
        {testimonial.project && (
          <p className="label text-[#8B6645] mt-2">{testimonial.project}</p>
        )}
      </div>

      {/* Rating */}
      {testimonial.rating && (
        <div className="flex gap-1">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <span key={i} className="text-[#C49A72] text-xs">★</span>
          ))}
        </div>
      )}
    </motion.div>
  );
}
