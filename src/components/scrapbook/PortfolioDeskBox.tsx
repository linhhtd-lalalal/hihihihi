import React from 'react';
import { motion } from 'framer-motion';
import { PeekingYellowStar, StarDoodle, StarPhotoboothStrip } from './YellowStarMascot';
import { PaperClip } from './PaperClip';
import { StampBadge } from './StampBadge';
import { WashiTape } from './WashiTape';

interface FolderTabItem {
  docCode: string;
  label: string;
  href: string;
  bgClass: string;
  textClass: string;
  rotateClass: string;
}

const deskFolders: FolderTabItem[] = [
  {
    docCode: 'Doc-01',
    label: 'About',
    href: '#about',
    bgClass: 'bg-coral',
    textClass: 'text-cream',
    rotateClass: '-rotate-2',
  },
  {
    docCode: 'Doc-02',
    label: 'Journey',
    href: '#experience',
    bgClass: 'bg-pinky',
    textClass: 'text-navy',
    rotateClass: '-rotate-1',
  },
  {
    docCode: 'Doc-03',
    label: 'Portfolio',
    href: '#portfolio',
    bgClass: 'bg-royalblue',
    textClass: 'text-cream',
    rotateClass: 'rotate-1',
  },
  {
    docCode: 'Doc-04',
    label: 'Toolbox',
    href: '#skills',
    bgClass: 'bg-skyblue',
    textClass: 'text-navy',
    rotateClass: 'rotate-2',
  },
];

export const PortfolioDeskBox: React.FC = () => {
  return (
    <div className="relative mx-auto w-full max-w-[440px] pt-8 pb-8 px-2 sm:px-3 select-none">
      {/* Peeking Yellow Star on the bottom-left of the yellow box */}
      <motion.div
        initial={{ x: -12, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.45, delay: 0.1 }}
        className="absolute -left-3 sm:-left-5 bottom-16 z-30 pointer-events-none"
      >
        <PeekingYellowStar className="w-20 h-20 sm:w-24 sm:h-24 drop-shadow-md" />
      </motion.div>

      {/* Staggered Clickable Folders inside the box */}
      <div className="relative z-10 pl-7 sm:pl-9 pr-1">
        <div className="grid grid-cols-4 gap-1.5 sm:gap-2 items-end">
          {deskFolders.map((folder, index) => (
            <motion.a
              key={folder.docCode}
              href={folder.href}
              aria-label={`Jump to ${folder.label} section`}
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.06 + index * 0.06 }}
              whileHover={{ y: -12, rotate: 0 }}
              className={`group relative block rounded-t-xl border-2 border-navy shadow-folder transition-shadow hover:shadow-paper-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${folder.bgClass} ${folder.textClass} ${folder.rotateClass}`}
              style={{
                height: `${132 + (index % 2 === 0 ? 10 : 22)}px`,
              }}
            >
              {/* Folder Tab Top */}
              <div className="px-1.5 pt-2">
                <span className="inline-block rounded-full bg-paper-light/95 px-1.5 py-0.5 text-[9px] sm:text-[10px] font-bold text-navy border border-navy/25 whitespace-nowrap">
                  {folder.docCode}
                </span>
              </div>

              {/* Dashed Card Label inside Folder */}
              <div className="mt-2 mx-1 sm:mx-1.5 rounded-lg bg-paper-light/95 border border-dashed border-navy/40 px-1 py-1.5 text-center shadow-sm">
                <span className="block font-hand text-xs sm:text-sm font-bold text-navy leading-tight group-hover:text-coral transition-colors whitespace-nowrap">
                  {folder.label}
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Yellow Cardboard Portfolio Storage Box Front */}
      <div className="relative z-20 -mt-10 rounded-xl border-2 border-navy bg-butter dark:bg-[#E7BE52] px-4 sm:px-5 pt-5 pb-5 shadow-paper-lg">
        {/* Decorative handle cutouts */}
        <div className="flex items-center justify-between mb-1">
          <div className="w-9 h-2.5 rounded-full bg-navy/15 border border-navy/30" />
          <div className="w-9 h-2.5 rounded-full bg-navy/15 border border-navy/30" />
        </div>

        {/* Center pinned white label: "Portfolio — Linh Hà" */}
        <div className="relative mx-auto max-w-[225px] -mt-3 rotate-[-1.2deg] rounded-md border-2 border-navy bg-paper-light px-4 py-2.5 text-center shadow-paper">
          {/* Red binder clip at top */}
          <div
            aria-hidden="true"
            className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-8 h-4 rounded-t-md bg-coral border-2 border-navy"
          />
          <p className="font-hand text-2xl sm:text-3xl font-bold text-navy leading-none">
            Portfolio
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-1.5 text-navy/85">
            <StarDoodle className="w-4 h-4 text-navy" />
            <span className="font-note text-[11px] sm:text-xs font-semibold">Linh Hà, 2026</span>
          </div>
        </div>

        {/* Mini Star Photobooth strip tucked neatly on the left side of the label */}
        <div className="hidden sm:block absolute left-3 top-3 w-8 rotate-[-8deg] pointer-events-none opacity-95">
          <StarPhotoboothStrip className="w-8 !p-0.5 !gap-0.5" />
        </div>

        {/* "Selected Projects" Stamp positioned cleanly at bottom-right without touching folders or text */}
        <StampBadge
          topText="Selected"
          bottomText="Projects"
          className="absolute -right-4 -bottom-6 w-16 h-16 shadow-sm"
        />

        {/* Bottom instruction pill — padded left/right so cat and stamp never cover text */}
        <p className="mt-3 pl-10 sm:pl-12 pr-12 text-center font-note text-xs sm:text-sm text-navy/85">
          Click a folder tab above to flip open ↑
        </p>
      </div>

      {/* Desk accessories underneath: Sticky note + PaperClip + Washi tape */}
      <div className="mt-3 flex items-center justify-between px-3">
        <div className="relative -rotate-2 rounded-sm border-2 border-navy bg-sage px-3 py-1.5 shadow-sticker">
          <WashiTape color="coral" className="absolute -top-2.5 left-3 w-12 h-4" />
          <span className="font-hand text-base font-bold text-navy">
            2026 Work Space 🐾
          </span>
        </div>

        <div className="flex items-center gap-3 pr-8">
          <PaperClip color="#F47750" className="w-5 h-9 -rotate-12" />
          <img
            src="/assets/stickers/star-watercolor.jpg"
            alt=""
            aria-hidden="true"
            className="w-8 h-8 rounded-full object-cover mix-blend-multiply dark:mix-blend-normal dark:ring-2 dark:ring-butter/60"
          />
        </div>
      </div>
    </div>
  );
};
