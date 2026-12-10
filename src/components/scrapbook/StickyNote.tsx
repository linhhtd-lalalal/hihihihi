import React from 'react';
import type { AccentColor } from '../../types/portfolio';
import { WashiTape } from './WashiTape';

interface StickyNoteProps {
  children: React.ReactNode;
  color?: AccentColor;
  tapeColor?: AccentColor;
  rotate?: string;
  className?: string;
}

const stickyBg: Record<AccentColor, string> = {
  butter: 'bg-butter text-navy dark:bg-[#E7BE52] dark:text-navy',
  sage: 'bg-sage text-navy dark:bg-[#B8C58B] dark:text-navy',
  pinky: 'bg-pinky text-navy dark:bg-[#DFA0B7] dark:text-navy',
  skyblue: 'bg-skyblue text-navy dark:bg-[#8BBCE2] dark:text-navy',
  coral: 'bg-coral text-cream dark:bg-coral/90 dark:text-navy',
};

export const StickyNote: React.FC<StickyNoteProps> = ({
  children,
  color = 'butter',
  tapeColor = 'sage',
  rotate = '-rotate-2',
  className = '',
}) => {
  return (
    <div
      className={`relative p-4 pt-6 rounded-sm border-2 border-navy/85 shadow-paper transition-transform duration-300 hover:rotate-0 hover:-translate-y-0.5 ${stickyBg[color]} ${rotate} ${className}`}
    >
      <WashiTape
        color={tapeColor}
        className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 w-20 h-5"
      />
      {children}
    </div>
  );
};
