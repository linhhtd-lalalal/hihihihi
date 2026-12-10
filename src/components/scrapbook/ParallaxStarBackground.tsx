import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

const MIDGROUND_STARS = [
  { top: '12%', left: '7%', size: 'text-xl', delay: '0s' },
  { top: '24%', left: '88%', size: 'text-2xl', delay: '0.7s' },
  { top: '38%', left: '15%', size: 'text-lg', delay: '1.4s' },
  { top: '52%', left: '92%', size: 'text-xl', delay: '0.4s' },
  { top: '66%', left: '6%', size: 'text-2xl', delay: '1.9s' },
  { top: '78%', left: '84%', size: 'text-lg', delay: '1.1s' },
  { top: '90%', left: '22%', size: 'text-xl', delay: '2.3s' },
];

export const ParallaxStarBackground: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '-7%']);
  const midY = useTransform(scrollYProgress, [0, 1], ['0%', '-16%']);

  return (
    <>
      {/* Scroll-driven starlight progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: prefersReduced ? 0 : scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 origin-left bg-gradient-to-r from-flame via-star to-ribbon z-50 pointer-events-none"
      />

      {/* Layer 1: Fixed Parallax + Gentle Wave-Drift Background Image */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      >
        <motion.div
          style={{ y: prefersReduced ? 0 : bgY }}
          className="absolute -inset-x-6 -top-8 -bottom-24 bg-parallax-stars animate-bg-drift"
        />
        {/* Subtle dark mode readability veil */}
        <div className="hidden dark:block absolute inset-0 bg-[#161033]/30" />
      </div>

      {/* Layer 2: Midground Twinkling Stars moving faster than the background */}
      <motion.div
        aria-hidden="true"
        style={{ y: prefersReduced ? 0 : midY }}
        className="fixed inset-0 z-0 overflow-hidden pointer-events-none"
      >
        {MIDGROUND_STARS.map((star, idx) => (
          <span
            key={idx}
            style={{ top: star.top, left: star.left, animationDelay: star.delay }}
            className={`animate-twinkle absolute ${star.size} text-star drop-shadow-[0_0_6px_rgba(255,214,107,0.75)] select-none`}
          >
            ✦
          </span>
        ))}
      </motion.div>
    </>
  );
};
