'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import {
  Home, Building2, Layers, MessageSquare, Pencil, Ruler, TreePine, Camera,
  Wrench, Globe, Star, ArrowRight, type LucideIcon,
} from 'lucide-react';
import type { Service } from '@/lib/types';
import { FALLBACK_IMAGES } from '@/lib/api';

const ICON_MAP: Record<string, LucideIcon> = {
  Home,
  Building2,
  Layers,
  MessageSquare,
  Pencil,
  Ruler,
  TreePine,
  Camera,
  Wrench,
  Globe,
  Star,
};

interface ServiceCardProps {
  service: Service;
  index?: number;
}

export default function ServiceCard({ service, index = 0 }: ServiceCardProps) {
  const IconComponent = (service.icon && ICON_MAP[service.icon]) ? ICON_MAP[service.icon] : ArrowRight;
  const imgSrc = service.image ?? FALLBACK_IMAGES.projects[index % FALLBACK_IMAGES.projects.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94], delay: index * 0.1 }}
      className="group border border-[#E4DDD5] hover:border-[#C8BFB5] transition-all duration-400 bg-[#FDFBF8]"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.55 }}
        >
          <Image src={imgSrc} alt={service.title} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-[#1A1916]/30" />
        <div className="absolute bottom-4 left-4">
          <div className="w-9 h-9 bg-[#FDFBF8] flex items-center justify-center">
            <IconComponent size={16} className="text-[#8B6645]" strokeWidth={1.5} />
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-6">
        <h3 className="font-display text-2xl text-[#1A1916] mb-3 group-hover:text-[#8B6645] transition-colors duration-300">
          {service.title}
        </h3>
        <p className="text-sm text-[#8A7F72] leading-relaxed mb-5">{service.description}</p>
        {service.features && service.features.length > 0 && (
          <ul className="space-y-1.5">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-2 text-xs text-[#8A7F72]">
                <span className="w-4 h-px bg-[#C49A72] shrink-0" />
                {f}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}
