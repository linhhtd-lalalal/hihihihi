import React from 'react';

interface StarProps {
  className?: string;
}

/**
 * Peeking whimsical yellow star mascot inspired by the watercolor star sticker.
 */
export const PeekingYellowStar: React.FC<StarProps> = ({ className = 'w-24 h-24' }) => (
  <svg
    viewBox="0 0 140 140"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Soft warm glow */}
    <circle cx="68" cy="70" r="46" fill="#FFD66B" fillOpacity="0.28" />
    {/* Star body */}
    <path
      d="M68 16L82.5 48.5L118 52.5L91.5 76.5L98.5 111.5L68 94L37.5 111.5L44.5 76.5L18 52.5L53.5 48.5L68 16Z"
      fill="#FFD66B"
      stroke="#25243A"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    {/* Inner warm highlight */}
    <path
      d="M68 29L77.5 51.5L101.5 54.2L83.8 70.5L88.5 94.5L68 82.5L47.5 94.5L52.2 70.5L34.5 54.2L58.5 51.5L68 29Z"
      fill="#FFF2B2"
      fillOpacity="0.55"
    />
    {/* Expressive eyes */}
    <circle cx="57" cy="65" r="4.5" fill="#25243A" />
    <circle cx="79" cy="65" r="4.5" fill="#25243A" />
    <circle cx="58.5" cy="63.5" r="1.5" fill="#FFF8E8" />
    <circle cx="80.5" cy="63.5" r="1.5" fill="#FFF8E8" />
    {/* Rosy cheeks */}
    <ellipse cx="49" cy="72" rx="4.5" ry="2.6" fill="#F5B5CC" />
    <ellipse cx="87" cy="72" rx="4.5" ry="2.6" fill="#F5B5CC" />
    {/* Cute smile */}
    <path
      d="M63 73C65.5 76 70.5 76 73 73"
      stroke="#25243A"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Little coral crossbody satchel inspired by ref3 */}
    <path d="M46 53L87 82" stroke="#D95D39" strokeWidth="4" strokeLinecap="round" />
    <rect x="74" y="75" width="17" height="14" rx="5" transform="rotate(-12 74 75)" fill="#D95D39" stroke="#25243A" strokeWidth="2" />
    <circle cx="83" cy="82" r="1.6" fill="#FFE853" />
    {/* Multi-color ref3 sparkles */}
    <path d="M24 28L26 33L31 35L26 37L24 42L22 37L17 35L22 33L24 28Z" fill="#F47750" />
    <path d="M112 28L114 32L118 34L114 36L112 40L110 36L106 34L110 32L112 28Z" fill="#A9D5F5" />
    <circle cx="104" cy="22" r="2.6" fill="#DCE5B5" />
  </svg>
);

/**
 * 3-frame star photobooth strip tucked into the Portfolio desk box.
 */
export const StarPhotoboothStrip: React.FC<StarProps> = ({ className = 'w-14' }) => (
  <div
    className={`bg-paper-light dark:bg-navy border-2 border-navy dark:border-cream/80 p-1.5 rounded-sm shadow-paper flex flex-col gap-1.5 ${className}`}
    aria-hidden="true"
  >
    {/* Frame 1: Happy star */}
    <div className="aspect-square bg-[#25243A] rounded-[2px] flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <path
          d="M20 6L24 14.5L33.5 15.8L26.5 22.2L28.2 31.5L20 27L11.8 31.5L13.5 22.2L6.5 15.8L16 14.5L20 6Z"
          fill="#FFD66B"
        />
        <circle cx="17" cy="19.5" r="1.4" fill="#25243A" />
        <circle cx="23" cy="19.5" r="1.4" fill="#25243A" />
        <path d="M18 22.5Q20 24.5 22 22.5" stroke="#25243A" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      </svg>
    </div>
    {/* Frame 2: Winking star */}
    <div className="aspect-square bg-[#25243A] rounded-[2px] flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <path
          d="M20 6L24 14.5L33.5 15.8L26.5 22.2L28.2 31.5L20 27L11.8 31.5L13.5 22.2L6.5 15.8L16 14.5L20 6Z"
          fill="#FFD66B"
        />
        <circle cx="17" cy="19.5" r="1.4" fill="#25243A" />
        <path d="M21.5 19.5H24.5" stroke="#25243A" strokeWidth="1.4" strokeLinecap="round" />
        <ellipse cx="14.5" cy="22" rx="1.8" ry="1" fill="#F5B5CC" />
        <ellipse cx="25.5" cy="22" rx="1.8" ry="1" fill="#F5B5CC" />
      </svg>
    </div>
    {/* Frame 3: Sparkling star */}
    <div className="aspect-square bg-[#25243A] rounded-[2px] flex items-center justify-center">
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <path
          d="M20 7L23.5 15L32 16L25.8 22L27.2 30.5L20 26.2L12.8 30.5L14.2 22L8 16L16.5 15L20 7Z"
          fill="#FFD66B"
        />
        <circle cx="10" cy="10" r="1.2" fill="#FFF8E8" />
        <circle cx="31" cy="11" r="1" fill="#F5B5CC" />
      </svg>
    </div>
  </div>
);

/**
 * Hand-drawn yellow star doodle for Navbar, About notebook, Contact postcard & Footer.
 */
export const StarDoodle: React.FC<StarProps> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M32 8L38.8 22.8L55 24.8L43 36L46.2 52L32 44.2L17.8 52L21 36L9 24.8L25.2 22.8L32 8Z"
      fill="#FFD66B"
      stroke="currentColor"
      strokeWidth="2.8"
      strokeLinejoin="round"
    />
    <circle cx="27" cy="31" r="1.8" fill="currentColor" />
    <circle cx="37" cy="31" r="1.8" fill="currentColor" />
    <path
      d="M29.5 35.5C31 37 33 37 34.5 35.5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);
