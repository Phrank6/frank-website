'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import ProjectCard from '@/components/ui/ProjectCard';
import OrbitLines from '@/components/canvas/OrbitLines';
import { projects, ProjectCategory } from '@/lib/projects';
import { PROJECT_CATEGORIES } from '@/lib/constants';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState<'all' | ProjectCategory>('all');

  const filtered = activeFilter === 'all'
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="relative py-28 bg-nebula overflow-hidden">
      {/* Decorative background */}
      <OrbitLines opacity={0.07} />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-stellar/20 to-transparent" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
            <SectionHeading
              label="002 / Projects"
              title="Things I've Built"
              subtitle="From radio telescopes to hackathon MVPs — a mix of research, hardware, and software."
            />
          </div>
        </ScrollReveal>

        {/* Filter tabs */}
        <ScrollReveal direction="up" delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveFilter(cat.value as 'all' | ProjectCategory)}
                className={`
                  font-display text-xs font-medium tracking-wider uppercase
                  px-4 py-2 rounded-full border transition-all duration-200
                  ${activeFilter === cat.value
                    ? 'bg-stellar border-stellar text-white shadow-glow'
                    : 'border-nebula-lighter text-dust hover:border-dust hover:text-starlight bg-transparent'
                  }
                `}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Cards grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-body text-dust">No projects in this category yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
