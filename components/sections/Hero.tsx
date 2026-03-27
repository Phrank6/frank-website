'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Starfield from '@/components/canvas/Starfield';
import GlowButton from '@/components/ui/GlowButton';
import { HERO_TAGLINE, SITE_METADATA, SOCIAL_LINKS } from '@/lib/constants';

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-space overflow-hidden">
      {/* Starfield canvas background */}
      <Starfield />

      {/* Ambient glow behind content */}
      <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-stellar/5 blur-[120px] pointer-events-none" />

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto"
      >
        {/* Eyebrow label */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 font-display text-xs font-medium tracking-[0.3em] uppercase text-stellar/80 border border-stellar/20 bg-stellar/5 px-4 py-2 rounded-full">
            <span className="w-1.5 h-1.5 rounded-full bg-stellar animate-pulse" />
            UCLA · Astrophysics &amp; MechE
          </span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="font-display font-bold text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-starlight leading-none tracking-tight"
        >
          Frank
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-stellar via-stellar-light to-violet-400">
            Liu
          </span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          variants={itemVariants}
          className="mt-6 font-heading text-lg sm:text-xl md:text-2xl text-dust-light font-light leading-relaxed max-w-xl"
        >
          {HERO_TAGLINE}
        </motion.p>

        {/* Sub-description */}
        <motion.p
          variants={itemVariants}
          className="mt-3 font-body text-sm sm:text-base text-dust max-w-md leading-relaxed"
        >
          Astrophysicist. Builder. Occasional hardware hacker. I study the cosmos
          by day and ship software at night.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          className="mt-10 flex flex-col sm:flex-row items-center gap-4"
        >
          <GlowButton
            href="#projects"
            onClick={() =>
              document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
            }
            variant="primary"
          >
            View My Work
          </GlowButton>
          <GlowButton
            href={SOCIAL_LINKS.email}
            variant="outline"
            external
          >
            Say Hello →
          </GlowButton>
        </motion.div>

        {/* Social quick links */}
        <motion.div
          variants={itemVariants}
          className="mt-8 flex items-center gap-6"
        >
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-xs tracking-widest uppercase text-dust hover:text-starlight transition-colors duration-200"
          >
            GitHub
          </a>
          <span className="w-px h-4 bg-nebula-lighter" />
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-xs tracking-widest uppercase text-dust hover:text-starlight transition-colors duration-200"
          >
            LinkedIn
          </a>
          <span className="w-px h-4 bg-nebula-lighter" />
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-display text-xs tracking-widest uppercase text-dust hover:text-solar transition-colors duration-200"
          >
            Résumé
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-dust hover:text-stellar transition-colors duration-200 group"
        aria-label="Scroll down"
      >
        <span className="font-display text-xs tracking-[0.25em] uppercase">Scroll</span>
        <ChevronDown
          size={18}
          className="animate-[scrollBounce_1.5s_ease-in-out_infinite]"
        />
      </motion.button>

      {/* Bottom fade-out gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-space to-transparent pointer-events-none" />
    </section>
  );
}
