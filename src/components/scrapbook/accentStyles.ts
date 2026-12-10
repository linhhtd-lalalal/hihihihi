import type { AccentColor } from '../../types/portfolio';

export const accentBgMap: Record<AccentColor, string> = {
  coral: 'bg-coral text-cream dark:bg-coral/90 dark:text-navy',
  pinky: 'bg-pinky text-navy dark:bg-pinky/85 dark:text-navy',
  butter: 'bg-butter text-navy dark:bg-butter/90 dark:text-navy',
  skyblue: 'bg-skyblue text-navy dark:bg-skyblue/85 dark:text-navy',
  sage: 'bg-sage text-navy dark:bg-sage/85 dark:text-navy',
};

export const accentSoftBgMap: Record<AccentColor, string> = {
  coral: 'bg-coral/15 border-coral/40 text-navy dark:bg-coral/20 dark:border-coral/50 dark:text-cream',
  pinky: 'bg-pinky/30 border-pinky text-navy dark:bg-pinky/20 dark:border-pinky/45 dark:text-cream',
  butter: 'bg-butter/35 border-butter text-navy dark:bg-butter/20 dark:border-butter/45 dark:text-cream',
  skyblue: 'bg-skyblue/30 border-skyblue text-navy dark:bg-skyblue/20 dark:border-skyblue/45 dark:text-cream',
  sage: 'bg-sage/45 border-sage text-navy dark:bg-sage/20 dark:border-sage/45 dark:text-cream',
};

export const accentFolderTabMap: Record<AccentColor, string> = {
  coral: 'bg-[#F47750] text-cream border-[#25243A]',
  pinky: 'bg-[#F5B5CC] text-navy border-[#25243A]',
  butter: 'bg-[#FFD66B] text-navy border-[#25243A]',
  skyblue: 'bg-[#A9D5F5] text-navy border-[#25243A]',
  sage: 'bg-[#DCE5B5] text-navy border-[#25243A]',
};
