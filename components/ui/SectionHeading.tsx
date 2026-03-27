import { ReactNode } from 'react';

interface SectionHeadingProps {
  label?: string;       // small eyebrow text, e.g. "002 / Projects"
  title: string;        // main heading
  subtitle?: ReactNode; // optional descriptor below heading
  centered?: boolean;
  className?: string;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  centered = false,
  className = '',
}: SectionHeadingProps) {
  return (
    <div className={`${centered ? 'text-center' : ''} ${className}`}>
      {label && (
        <p className="font-display text-stellar text-sm font-medium tracking-[0.2em] uppercase mb-3">
          {label}
        </p>
      )}

      <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-starlight leading-tight">
        {title}
      </h2>

      {/* Decorative underline */}
      <div className={`mt-4 flex ${centered ? 'justify-center' : ''} gap-1`}>
        <span className="block h-[2px] w-12 bg-stellar rounded-full" />
        <span className="block h-[2px] w-3 bg-solar rounded-full" />
        <span className="block h-[2px] w-1 bg-stellar/40 rounded-full" />
      </div>

      {subtitle && (
        <p className="mt-5 text-dust-light text-base sm:text-lg font-body leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
