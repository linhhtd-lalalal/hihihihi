import React from 'react';
import type { AccentColor } from '../../types/portfolio';

interface WashiTapeProps {
  color?: AccentColor;
  className?: string;
  dotted?: boolean;
}

const colorClasses: Record<AccentColor, string> = {
  coral: 'bg-coral/75 dark:bg-coral/65',
  pinky: 'bg-pinky/85 dark:bg-pinky/70',
  butter: 'bg-butter/85 dark:bg-butter/70',
  skyblue: 'bg-skyblue/85 dark:bg-skyblue/70',
  sage: 'bg-sage/90 dark:bg-sage/75',
};

export const WashiTape: React.FC<WashiTapeProps> = ({
  color = 'pinky',
  className = '',
  dotted = true,
}) => {
  return (
    <div
      aria-hidden="true"
      className={`washi-tape h-6 w-24 pointer-events-none shadow-sm ${colorClasses[color]} ${className}`}
      style={
        dotted
          ? {
              backgroundImage:
                'radial-gradient(rgba(255, 248, 232, 0.55) 2px, transparent 2.5px)',
              backgroundSize: '12px 12px',
            }
          : undefined
      }
    />
  );
};
