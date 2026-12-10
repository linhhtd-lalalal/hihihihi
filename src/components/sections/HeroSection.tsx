import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Download, MapPin, Sparkles } from 'lucide-react';
import { profileData } from '../../data/profile';
import { PolaroidFrame } from '../scrapbook/PolaroidFrame';
import { PortfolioDeskBox } from '../scrapbook/PortfolioDeskBox';
import { StickyNote } from '../scrapbook/StickyNote';

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-polka-sage border-b-2 border-navy/20 dark:border-cream/15"
    >
      {/* Diagonal warm sunlight beam & pink desk horizon */}
      <div aria-hidden="true" className="sunlight-wash absolute inset-0 pointer-events-none" />
      {/* Whimsical twinkling stars */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="animate-twinkle absolute top-10 left-[8%] text-butter text-xl select-none">✦</span>
        <span className="animate-twinkle absolute top-24 right-[12%] text-cream text-2xl select-none" style={{ animationDelay: '0.8s' }}>✦</span>
        <span className="animate-twinkle absolute bottom-40 left-[46%] text-butter text-lg select-none" style={{ animationDelay: '1.5s' }}>✦</span>
        <span className="animate-twinkle hidden sm:block absolute top-16 left-[42%] text-coral/80 text-base select-none" style={{ animationDelay: '2.1s' }}>✦</span>
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-28 sm:h-36 bg-band/75 border-t-2 border-navy/15 dark:border-star/20 pointer-events-none"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 sm:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-center">
          {/* Left Column: Intro Copy + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Top Sticky Note + Location Pill */}
            <div className="flex flex-wrap items-center gap-4">
              <StickyNote color="butter" tapeColor="coral" rotate="-rotate-2" className="py-2.5 px-4 pt-4">
                <p className="font-hand text-lg sm:text-xl font-bold leading-snug">
                  {profileData.heroStickyNote}
                </p>
              </StickyNote>

              <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-navy bg-paper-light px-3.5 py-1.5 text-xs font-bold text-navy shadow-sticker">
                <MapPin className="h-3.5 w-3.5 text-coral" />
                {profileData.location}
              </span>
            </div>

            {/* Paper Card Main Copy */}
            <div className="relative rounded-2xl border-2 border-navy dark:border-star/80 bg-paper/95 p-6 sm:p-8 shadow-paper-lg">
              <div className="inline-flex items-center gap-2 rounded-full bg-sage/75 dark:bg-ribbon/25 border border-navy/20 dark:border-ribbon/50 px-3 py-1 text-xs font-bold text-navy dark:text-cream mb-3">
                <Sparkles className="h-3.5 w-3.5 text-flame" />
                <span>{profileData.fullName}</span>
              </div>

              <p className="font-hand text-2xl sm:text-3xl font-bold text-flame leading-none">
                {profileData.heroGreeting}
              </p>

              <h1 className="mt-2 text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold tracking-tight text-ink leading-[1.15]">
                {profileData.heroHeadline}
              </h1>

              <p className="mt-4 text-base sm:text-lg text-ink/85 leading-relaxed">
                {profileData.heroIntro}
              </p>

              {/* CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#portfolio"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-navy bg-flame px-5 py-3 text-sm sm:text-base font-bold text-cream shadow-sticker transition-transform hover:-translate-y-0.5 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-star"
                >
                  <span>Explore My Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href={profileData.cvPath}
                  download={profileData.cvDownloadName}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-navy dark:border-star bg-star px-5 py-3 text-sm sm:text-base font-bold text-navy shadow-sticker transition-transform hover:-translate-y-0.5 active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-flame"
                >
                  <Download className="h-4 w-4" />
                  <span>Get My CV</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Scrapbook Desk Box + Polaroid Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 flex flex-col items-center gap-6"
          >
            <div className="w-full flex flex-col sm:flex-row lg:flex-row items-center justify-center gap-5 xl:gap-6">
              <div className="w-full sm:w-[62%] lg:w-[63%]">
                <PortfolioDeskBox />
              </div>
              <div className="w-full sm:w-[38%] lg:w-[37%] max-w-[240px] shrink-0">
                <PolaroidFrame
                  imageSrc={profileData.portraitImage}
                  alt={`${profileData.fullName} portrait frame`}
                  caption={profileData.fullName}
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
