import React from 'react';
import { useReducedMotion } from 'framer-motion';

const FALLING_STARS = [
  { left: '5%', size: 'text-sm', duration: '11s', delay: '0s', char: '✦' },
  { left: '14%', size: 'text-xs', duration: '14s', delay: '2.5s', char: '✧' },
  { left: '23%', size: 'text-base', duration: '12s', delay: '1.2s', char: '⋆' },
  { left: '34%', size: 'text-xs', duration: '15s', delay: '4s', char: '✦' },
  { left: '46%', size: 'text-sm', duration: '13s', delay: '0.8s', char: '✧' },
  { left: '58%', size: 'text-base', duration: '11.5s', delay: '3.1s', char: '✦' },
  { left: '69%', size: 'text-xs', duration: '16s', delay: '1.8s', char: '⋆' },
  { left: '78%', size: 'text-sm', duration: '12.5s', delay: '4.7s', char: '✧' },
  { left: '88%', size: 'text-base', duration: '14.5s', delay: '0.4s', char: '✦' },
  { left: '95%', size: 'text-xs', duration: '13.5s', delay: '2.9s', char: '⋆' },
];

export const StarfallOverlay: React.FC = () => {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {FALLING_STARS.map((s, idx) => (
        <span
          key={idx}
          style={{
            left: s.left,
            animationDuration: s.duration,
            animationDelay: s.delay,
          }}
          className={`animate-starfall absolute -top-6 ${s.size} text-star/80 drop-shadow-[0_0_5px_rgba(255,214,107,0.7)] select-none`}
        >
          {s.char}
        </span>
      ))}
    </div>
  );
};
