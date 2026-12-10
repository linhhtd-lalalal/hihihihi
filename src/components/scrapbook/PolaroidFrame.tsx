import React from 'react';
import { Camera } from 'lucide-react';
import { WashiTape } from './WashiTape';
import { PaperClip } from './PaperClip';

interface PolaroidFrameProps {
  imageSrc: string | null;
  alt: string;
  caption?: string;
}

export const PolaroidFrame: React.FC<PolaroidFrameProps> = ({
  imageSrc,
  alt,
  caption = 'Ha Thi Dieu Linh — Hanoi',
}) => {
  return (
    <div className="relative inline-block w-full max-w-[260px] mx-auto rotate-2 hover:rotate-0 transition-transform duration-300">
      <WashiTape
        color="pinky"
        className="absolute -top-3 left-6 -rotate-6 z-10 w-20 h-5"
      />
      <PaperClip
        color="#3569C7"
        className="w-7 h-12 absolute -top-5 right-5 z-10 rotate-12"
      />

      <div className="bg-paper border-2 border-navy dark:border-star/80 p-3 pb-5 rounded-md shadow-paper-lg">
        <div className="aspect-[4/4.3] w-full rounded-sm overflow-hidden border border-navy/20 dark:border-cream/20 bg-cream dark:bg-navy relative flex items-center justify-center">
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={alt}
              className="w-full h-full object-cover"
              loading="eager"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center bg-gradient-to-br from-sage/45 via-cream to-skyblue/35 dark:from-navy dark:via-paper-dark dark:to-[#24324A]">
              {/* Tasteful illustrated neutral scrapbook silhouette — never an AI portrait or stock photo */}
              <svg
                viewBox="0 0 120 120"
                className="w-24 h-24 text-navy/80 dark:text-cream/85 mb-2"
                fill="none"
                aria-hidden="true"
              >
                <rect
                  x="16"
                  y="14"
                  width="88"
                  height="92"
                  rx="12"
                  fill="#FFF8E8"
                  fillOpacity="0.55"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <circle
                  cx="60"
                  cy="48"
                  r="15"
                  fill="#FFD66B"
                  stroke="currentColor"
                  strokeWidth="2.5"
                />
                <path
                  d="M35 88C37 73 47 66 60 66C73 66 83 73 85 88"
                  fill="#F5B5CC"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M84 26L87 31L92 32L88 36L89 41L84 38.5L79 41L80 36L76 32L81 31L84 26Z"
                  fill="#F47750"
                />
              </svg>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-paper-light/90 dark:bg-navy/90 border border-navy/25 dark:border-cream/25 text-navy dark:text-cream">
                <Camera className="w-3.5 h-3.5 text-coral" />
                Portrait Coming Soon
              </span>
              <p className="mt-1.5 text-[11px] font-note text-navy/75 dark:text-cream/75 leading-tight">
                Hanoi, Vietnam
              </p>
            </div>
          )}
        </div>

        <div className="pt-3 text-center">
          <p className="font-hand text-xl font-bold text-navy dark:text-cream leading-tight">
            {caption}
          </p>
          <p className="font-note text-xs text-navy/65 dark:text-cream/70 mt-0.5">
            FTU Digital Business &apos;29
          </p>
        </div>
      </div>
    </div>
  );
};
