'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/types';
import { FALLBACK_IMAGES } from '@/lib/api';

interface ProjectCardProps {
  project: Project;
  index?: number;
  large?: boolean;
}

export default function ProjectCard({ project, index = 0, large = false }: ProjectCardProps) {
  const imgSrc = project.cover_image ?? FALLBACK_IMAGES.projects[index % FALLBACK_IMAGES.projects.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.08 }}
    >
      <Link href={`/projects/${project.slug}`} className="group block">
        {/* Image container */}
        <div
          className={`relative overflow-hidden bg-[#E4DDD5] ${large ? 'aspect-[4/3]' : 'aspect-[3/4]'}`}
        >
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.04 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Image
              src={imgSrc}
              alt={project.title}
              fill
              sizes={large ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
              className="object-cover"
              priority={index < 3}
            />
          </motion.div>

          {/* Dark overlay on hover */}
          <div className="absolute inset-0 bg-[#1A1916]/0 group-hover:bg-[#1A1916]/25 transition-all duration-500" />

          {/* Category badge */}
          <div className="absolute top-4 left-4">
            <span className="label bg-[#FDFBF8]/90 text-[#8A7F72] px-3 py-1.5">
              {project.category}
            </span>
          </div>

          {/* View arrow */}
          <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
            <div className="w-10 h-10 bg-[#FDFBF8] flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 13L13 3M13 3H6M13 3V10" stroke="#1A1916" strokeWidth="1.5"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Card info */}
        <div className="pt-4 pb-6 border-b border-[#E4DDD5]">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-xl text-[#1A1916] group-hover:text-[#8B6645] transition-colors duration-300">
              {project.title}
            </h3>
            <span className="label text-[#B8B0A4] shrink-0 mt-1">{project.year}</span>
          </div>
          {project.location && (
            <p className="text-sm text-[#8A7F72] mt-1">{project.location}</p>
          )}
        </div>
      </Link>
    </motion.div>
  );
}
