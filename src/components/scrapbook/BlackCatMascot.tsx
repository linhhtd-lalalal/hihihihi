import React from 'react';

interface CatProps {
  className?: string;
}

/**
 * Peeking black cat mascot inspired directly by the reference scrapbook illustration.
 */
export const PeekingBlackCat: React.FC<CatProps> = ({ className = 'w-28 h-28' }) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Body curve behind box */}
    <path
      d="M52 126C30 118 22 98 30 78C36 62 52 54 68 58L88 64L80 124L52 126Z"
      fill="#1F1E30"
    />
    {/* Head */}
    <ellipse cx="64" cy="54" rx="34" ry="29" fill="#1F1E30" />
    {/* Left Ear */}
    <path d="M35 39L32 13L54 29Z" fill="#1F1E30" />
    <path d="M38 35L36.5 19L49.5 29.5Z" fill="#F5B5CC" />
    {/* Right Ear */}
    <path d="M72 28L94 12L92 38Z" fill="#1F1E30" />
    <path d="M76 28.5L89.5 18L88.5 34Z" fill="#F5B5CC" />
    {/* Wide curious eyes */}
    <circle cx="52" cy="54" r="8.5" fill="#FFF8E8" />
    <circle cx="75" cy="52" r="8.5" fill="#FFF8E8" />
    <circle cx="54" cy="54" r="4.5" fill="#1F1E30" />
    <circle cx="73" cy="52" r="4.5" fill="#1F1E30" />
    <circle cx="55.5" cy="52" r="1.5" fill="#FFF8E8" />
    <circle cx="74.5" cy="50" r="1.5" fill="#FFF8E8" />
    {/* Cute pink nose */}
    <path d="M62 63L65 66L68 63H62Z" fill="#F5B5CC" />
    {/* Whiskers */}
    <path
      d="M28 57L41 59M27 65L41 64M99 54L86 57M100 62L86 62"
      stroke="#F5B5CC"
      strokeWidth="1.8"
      strokeLinecap="round"
    />
    {/* Gripping paw */}
    <ellipse cx="76" cy="96" rx="14" ry="10" transform="rotate(-12 76 96)" fill="#1F1E30" />
    <path
      d="M72 91C73 94 74 96 74 98M78 89C79 92 80 94 80 97M84 90C85 93 85 95 85 97"
      stroke="#FFF8E8"
      strokeOpacity="0.65"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
  </svg>
);

/**
 * 3-frame black cat photobooth strip tucked into folders, echoing Doc-03 in the reference image.
 */
export const CatPhotoboothStrip: React.FC<CatProps> = ({ className = 'w-14' }) => (
  <div
    className={`bg-paper-light dark:bg-navy border-2 border-navy dark:border-cream/80 p-1.5 rounded-sm shadow-paper flex flex-col gap-1.5 ${className}`}
    aria-hidden="true"
  >
    {/* Frame 1: Happy wide-eyed cat */}
    <div className="aspect-square bg-[#1F1E30] rounded-[2px] flex items-center justify-center relative overflow-hidden">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <path d="M9 18L7 7L17 14Z" fill="#1F1E30" />
        <path d="M31 18L33 7L23 14Z" fill="#1F1E30" />
        <path d="M10 15L9 9.5L15 13.5Z" fill="#F5B5CC" />
        <path d="M30 15L31 9.5L25 13.5Z" fill="#F5B5CC" />
        <circle cx="15" cy="22" r="3.5" fill="#FFF8E8" />
        <circle cx="25" cy="22" r="3.5" fill="#FFF8E8" />
        <circle cx="15.5" cy="22" r="1.8" fill="#1F1E30" />
        <circle cx="24.5" cy="22" r="1.8" fill="#1F1E30" />
        <path d="M18.5 26.5L20 28L21.5 26.5H18.5Z" fill="#F5B5CC" />
      </svg>
    </div>
    {/* Frame 2: Surprised round eyes */}
    <div className="aspect-square bg-[#1F1E30] rounded-[2px] flex items-center justify-center relative overflow-hidden">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <path d="M10 17L8.5 8L16 14Z" fill="#F5B5CC" />
        <path d="M30 17L31.5 8L24 14Z" fill="#F5B5CC" />
        <circle cx="15" cy="22" r="4" fill="#FFF8E8" />
        <circle cx="25" cy="22" r="4" fill="#FFF8E8" />
        <circle cx="15" cy="22" r="2.2" fill="#1F1E30" />
        <circle cx="25" cy="22" r="2.2" fill="#1F1E30" />
        <circle cx="20" cy="28" r="1.8" fill="#F5B5CC" />
      </svg>
    </div>
    {/* Frame 3: Sleepy / blinking cat */}
    <div className="aspect-square bg-[#1F1E30] rounded-[2px] flex items-center justify-center relative overflow-hidden">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <ellipse cx="14.5" cy="22" rx="3.2" ry="4.5" fill="#FFF8E8" />
        <ellipse cx="25.5" cy="22" rx="3.2" ry="4.5" fill="#FFF8E8" />
        <ellipse cx="15" cy="22.5" rx="1.6" ry="2.6" fill="#1F1E30" />
        <ellipse cx="25" cy="22.5" rx="1.6" ry="2.6" fill="#1F1E30" />
        <path d="M18.5 28L20 29.5L21.5 28" stroke="#F5B5CC" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  </div>
);

/**
 * Hand-drawn minimal line-art cat doodle for notebooks & postcards.
 */
export const CatDoodle: React.FC<CatProps> = ({ className = 'w-12 h-12' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M17 28L14 12L26 20C30 18.8 34 18.8 38 20L50 12L47 28C51 33 52 40 48 46C44 52 38 54 32 54C26 54 20 52 16 46C12 40 13 33 17 28Z"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    <circle cx="25.5" cy="34" r="2.2" fill="currentColor" />
    <circle cx="38.5" cy="34" r="2.2" fill="currentColor" />
    <path d="M30 39L32 41L34 39" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10 34H18M9 39H18M54 34H46M55 39H46" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);
