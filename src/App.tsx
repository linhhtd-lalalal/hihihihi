import React from 'react';
import { MotionConfig } from 'framer-motion';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { ParallaxStarBackground } from './components/scrapbook/ParallaxStarBackground';
import { StarCursorAndDust } from './components/scrapbook/StarCursorAndDust';
import { StarfallOverlay } from './components/scrapbook/StarfallOverlay';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { HeroSection } from './components/sections/HeroSection';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { TraitsMarquee } from './components/sections/TraitsMarquee';
import { useTheme } from './hooks/useTheme';

export const App: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen flex flex-col bg-paper-grain text-ink transition-colors duration-300">
        <ParallaxStarBackground />
        <StarfallOverlay />
        <StarCursorAndDust />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:border-2 focus:border-navy focus:bg-butter focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-navy focus:shadow-paper"
        >
          Skip to main content
        </a>
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main id="main-content" className="relative z-10 flex-1">
          <HeroSection />
          <TraitsMarquee />
          <AboutSection />
          <ExperienceSection />
          <PortfolioSection />
          <SkillsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
};

export default App;
