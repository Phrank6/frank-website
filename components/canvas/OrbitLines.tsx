'use client';

import { useEffect, useRef } from 'react';

interface OrbitLinesProps {
  className?: string;
  opacity?: number;
}

export default function OrbitLines({ className = '', opacity = 0.15 }: OrbitLinesProps) {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    // Animate the dash offset for a flowing effect
    const paths = svg.querySelectorAll('.orbit-path');
    let frame = 0;

    const animate = () => {
      frame += 0.3;
      paths.forEach((path, i) => {
        (path as SVGPathElement).style.strokeDashoffset = String(-frame * (0.5 + i * 0.2));
      });
      requestAnimationFrame(animate);
    };

    const id = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <svg
      ref={svgRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      style={{ opacity }}
    >
      <defs>
        <linearGradient id="orbitGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
          <stop offset="50%" stopColor="#3B82F6" stopOpacity="1" />
          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="orbitGrad2" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0" />
          <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Large sweeping arc */}
      <path
        className="orbit-path"
        d="M -100 300 Q 400 -50 900 300 T 1900 300"
        fill="none"
        stroke="url(#orbitGrad1)"
        strokeWidth="1"
        strokeDasharray="8 16"
      />

      {/* Second crossing arc */}
      <path
        className="orbit-path"
        d="M -100 200 Q 500 500 1000 150 T 2000 200"
        fill="none"
        stroke="url(#orbitGrad2)"
        strokeWidth="0.8"
        strokeDasharray="4 20"
      />

      {/* Small constellation dots */}
      {[
        { cx: '15%', cy: '30%' },
        { cx: '25%', cy: '70%' },
        { cx: '50%', cy: '20%' },
        { cx: '75%', cy: '60%' },
        { cx: '85%', cy: '35%' },
      ].map((dot, i) => (
        <circle
          key={i}
          cx={dot.cx}
          cy={dot.cy}
          r="2"
          fill="#3B82F6"
          opacity="0.6"
        />
      ))}

      {/* Constellation lines connecting dots */}
      <line x1="15%" y1="30%" x2="25%" y2="70%" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
      <line x1="25%" y1="70%" x2="50%" y2="20%" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
      <line x1="50%" y1="20%" x2="75%" y2="60%" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
      <line x1="75%" y1="60%" x2="85%" y2="35%" stroke="#3B82F6" strokeWidth="0.5" strokeOpacity="0.3" />
    </svg>
  );
}
