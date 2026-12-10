import React from 'react';
import { Coffee } from 'lucide-react';
import { profileData } from '../../data/profile';
import { StarDoodle } from '../scrapbook/YellowStarMascot';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t-2 border-navy/15 dark:border-star/20 bg-paper/85 py-10 px-4">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2.5 text-sm font-medium text-navy/85 dark:text-cream/85">
          <StarDoodle className="h-6 w-6 text-navy dark:text-cream" />
          <span className="font-hand text-xl font-bold">{profileData.fullName}</span>
          <span className="text-navy/40 dark:text-cream/40">•</span>
          <span>{profileData.location}</span>
        </div>

        <p className="inline-flex items-center gap-2 font-note text-base text-navy/80 dark:text-cream/85 text-center">
          <Coffee className="h-4 w-4 text-coral shrink-0" />
          <span>{profileData.footerQuote}</span>
        </p>
      </div>
    </footer>
  );
};
