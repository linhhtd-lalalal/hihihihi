import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../../hooks/useTheme';
import { StarDoodle } from '../scrapbook/YellowStarMascot';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const navItems = [
  { id: 'about', label: 'About', href: '#about', accent: 'hover:bg-sage/60' },
  { id: 'experience', label: 'Journey', href: '#experience', accent: 'hover:bg-pinky/60' },
  { id: 'portfolio', label: 'Portfolio', href: '#portfolio', accent: 'hover:bg-butter/70', featured: true },
  { id: 'skills', label: 'Toolbox', href: '#skills', accent: 'hover:bg-skyblue/60' },
  { id: 'contact', label: 'Contact', href: '#contact', accent: 'hover:bg-coral/25' },
];

export const Navbar: React.FC<NavbarProps> = ({ theme, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>('');

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b-2 border-navy/15 dark:border-star/25 bg-desk/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo */}
        <a
          href="#top"
          className="group inline-flex items-center gap-2.5 rounded-xl px-2 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-navy bg-butter text-navy shadow-sticker transition-transform group-hover:-rotate-6">
            <StarDoodle className="h-6 w-6" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-hand text-2xl font-bold text-navy dark:text-cream">
              Linh Hà
            </span>
            <span className="text-[11px] font-medium text-navy/70 dark:text-cream/70">
              Scrapbook Portfolio
            </span>
          </span>
        </a>

        {/* Desktop Folder-Tab Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1.5">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                className={`inline-flex items-center gap-1.5 rounded-t-lg rounded-b-sm border px-3.5 py-1.5 text-sm font-semibold transition-all hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                  isActive
                    ? 'border-navy bg-butter text-navy shadow-sm dark:border-butter'
                    : `border-navy/20 dark:border-cream/20 text-navy dark:text-cream ${item.accent}`
                }`}
              >
                <span>{item.label}</span>
                {item.featured && (
                  <Sparkles className="h-3.5 w-3.5 text-coral" aria-hidden="true" />
                )}
              </a>
            );
          })}

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light scrapbook mode' : 'Switch to dark scrapbook mode'}
            className="ml-2 inline-flex items-center gap-1.5 rounded-full border-2 border-navy dark:border-cream/70 bg-paper-light dark:bg-paper-dark px-3 py-1.5 text-xs font-bold text-navy dark:text-cream shadow-sticker dark:shadow-sticker-dark transition-transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-coral"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-butter" />
                <span>Day</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-royalblue" />
                <span>Night</span>
              </>
            )}
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-navy dark:border-cream/70 bg-paper-light dark:bg-paper-dark text-navy dark:text-cream"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-butter" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border-2 border-navy dark:border-cream/70 bg-butter text-navy"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-navy/15 dark:border-cream/15 bg-paper-light dark:bg-paper-dark px-4 py-3 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg border border-navy/20 dark:border-cream/20 px-3.5 py-2.5 text-sm font-semibold text-navy dark:text-cream ${
                  item.featured ? 'bg-butter/75 dark:bg-butter/85 dark:text-navy font-bold' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
