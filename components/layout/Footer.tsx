import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { SITE_METADATA, SOCIAL_LINKS } from '@/lib/constants';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-nebula-lighter bg-space">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-px bg-gradient-to-r from-transparent via-stellar/30 to-transparent" />

      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Credits */}
        <p className="font-body text-sm text-dust text-center sm:text-left">
          Built by{' '}
          <span className="text-starlight font-medium">Frank</span>{' '}
          with{' '}
          <span className="text-stellar">Next.js</span>{' '}
          &amp;{' '}
          <span className="text-solar">☕</span>
          {' '}· {year}
        </p>

        {/* Social icons */}
        <div className="flex items-center gap-5">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-dust hover:text-starlight transition-colors duration-200"
          >
            <Github size={18} />
          </a>
          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-dust hover:text-stellar transition-colors duration-200"
          >
            <Linkedin size={18} />
          </a>
          <a
            href={SOCIAL_LINKS.email}
            aria-label="Email"
            className="text-dust hover:text-solar transition-colors duration-200"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
