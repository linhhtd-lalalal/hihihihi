import React from 'react';

interface StampBadgeProps {
  topText: string;
  bottomText: string;
  className?: string;
}

/**
 * Circular ink stamp badge inspired by "Selected Project" stamp in the reference illustration.
 */
export const StampBadge: React.FC<StampBadgeProps> = ({
  topText,
  bottomText,
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`inline-flex flex-col items-center justify-center w-20 h-20 rounded-full border-2 border-dashed border-coral text-coral font-hand font-bold leading-none select-none rotate-12 bg-cream/70 dark:bg-navy/70 ${className}`}
    >
      <span className="text-xs tracking-wider uppercase">{topText}</span>
      <span className="my-1 text-sm">✿</span>
      <span className="text-xs tracking-wider uppercase">{bottomText}</span>
    </div>
  );
};
