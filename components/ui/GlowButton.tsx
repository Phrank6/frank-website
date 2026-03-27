'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ReactNode } from 'react';

interface GlowButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  external?: boolean;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

const variantStyles = {
  primary: `
    bg-stellar text-white border border-stellar
    shadow-[0_0_20px_rgba(59,130,246,0.35)]
    hover:bg-stellar-light hover:border-stellar-light
    hover:shadow-[0_0_35px_rgba(59,130,246,0.55)]
  `,
  outline: `
    bg-transparent text-stellar border border-stellar
    hover:bg-stellar/10
    hover:shadow-[0_0_20px_rgba(59,130,246,0.25)]
  `,
  ghost: `
    bg-transparent text-starlight border border-nebula-lighter
    hover:border-dust hover:text-starlight
  `,
};

export default function GlowButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  external = false,
  disabled = false,
  type = 'button',
}: GlowButtonProps) {
  const baseClasses = `
    relative inline-flex items-center justify-center gap-2
    px-6 py-3 rounded-lg font-medium text-sm
    transition-all duration-300 cursor-pointer
    font-body tracking-wide
    ${variantStyles[variant]}
    ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    ${className}
  `;

  const inner = (
    <motion.span
      whileHover={disabled ? {} : { scale: 1.03, y: -1 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className={baseClasses}
    >
      {children}
    </motion.span>
  );

  if (href && !disabled) {
    return (
      <Link
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled}>
      {inner}
    </button>
  );
}
