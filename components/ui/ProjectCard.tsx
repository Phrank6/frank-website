'use client';

import { motion } from 'framer-motion';
import { Github, ExternalLink, FileText, BookOpen } from 'lucide-react';
import { Project } from '@/lib/projects';

interface ProjectCardProps {
  project: Project;
  index?: number;
}

const categoryColors: Record<string, string> = {
  research: 'text-violet-400 bg-violet-400/10 border-violet-400/20',
  hardware: 'text-orange-400 bg-orange-400/10 border-orange-400/20',
  software: 'text-stellar bg-stellar/10 border-stellar/20',
  hackathon: 'text-solar bg-solar/10 border-solar/20',
};

const categoryLabels: Record<string, string> = {
  research: 'Research',
  hardware: 'Hardware',
  software: 'Software',
  hackathon: 'Hackathon',
};

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const hasLinks = Object.values(project.links).some(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group relative flex flex-col h-full"
    >
      {/* Card */}
      <div
        className="
          relative flex flex-col h-full
          bg-nebula border border-nebula-lighter
          rounded-2xl p-6
          transition-all duration-300
          group-hover:border-stellar/40
          group-hover:shadow-[0_8px_40px_rgba(59,130,246,0.12)]
          overflow-hidden
        "
      >
        {/* Background glow on hover */}
        <div className="absolute inset-0 bg-gradient-radial from-stellar/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none" />

        {/* Top row: emoji + category badge */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-3xl">{project.emoji}</span>
          <span
            className={`
              text-xs font-medium font-display tracking-wide
              px-2.5 py-1 rounded-full border
              ${categoryColors[project.category]}
            `}
          >
            {categoryLabels[project.category]}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-heading text-xl font-semibold text-starlight mb-2 group-hover:text-stellar transition-colors duration-200">
          {project.title}
        </h3>

        {/* Description */}
        <p className="font-body text-dust-light text-sm leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-display text-dust bg-nebula-lighter border border-nebula-lighter px-2.5 py-1 rounded-md"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        {hasLinks && (
          <div className="mt-5 pt-4 border-t border-nebula-lighter flex items-center gap-3">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-dust hover:text-stellar transition-colors duration-200"
              >
                <Github size={14} />
                <span>Code</span>
              </a>
            )}
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-dust hover:text-stellar transition-colors duration-200"
              >
                <ExternalLink size={14} />
                <span>Live Demo</span>
              </a>
            )}
            {project.links.paper && (
              <a
                href={project.links.paper}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-dust hover:text-solar transition-colors duration-200"
              >
                <FileText size={14} />
                <span>Paper</span>
              </a>
            )}
            {project.links.writeup && (
              <a
                href={project.links.writeup}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-dust hover:text-solar transition-colors duration-200"
              >
                <BookOpen size={14} />
                <span>Write-up</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
