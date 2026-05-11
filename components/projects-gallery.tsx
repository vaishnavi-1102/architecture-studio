'use client';

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/lib/types';
import ProjectCard from './project-card';

interface ProjectsGalleryProps {
  projects: Project[];
}

export default function ProjectsGallery({ projects }: ProjectsGalleryProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [search, setSearch] = useState('');

  const categories = useMemo(() => {
    const cats = Array.from(new Set(projects.map((p) => p.category)));
    return ['All', ...cats];
  }, [projects]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchCat = activeCategory === 'All' || p.category === activeCategory;
      const matchSearch =
        !search ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.location?.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [projects, activeCategory, search]);

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 mb-12">
        {/* Category filters */}
        <div className="flex items-center gap-1 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`label px-4 py-2 transition-all duration-200 border ${
                activeCategory === cat
                  ? 'bg-[#1A1916] text-white border-[#1A1916]'
                  : 'text-[#8A7F72] border-[#E4DDD5] hover:border-[#8A7F72] hover:text-[#1A1916]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="pl-4 pr-8 py-2 text-sm bg-transparent border border-[#E4DDD5] text-[#1A1916] placeholder-[#B8B0A4] focus:outline-none focus:border-[#8B6645] transition-colors w-52"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#B8B0A4] hover:text-[#1A1916]"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeCategory + search}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
        >
          {filtered.length > 0 ? (
            filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))
          ) : (
            <div className="col-span-full py-24 text-center">
              <p className="font-display text-2xl text-[#B8B0A4]">No projects found.</p>
              <button
                onClick={() => { setActiveCategory('All'); setSearch(''); }}
                className="label text-[#8B6645] mt-4 block mx-auto underline-grow"
              >
                Clear filters
              </button>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {filtered.length > 0 && (
        <p className="label text-[#B8B0A4] mt-10 text-right">
          {filtered.length} project{filtered.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}
