import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, ExternalLink, FolderOpen, Layers, TrendingUp } from 'lucide-react';
import { experienceData } from '../../data/experience';
import { accentFolderTabMap, accentSoftBgMap } from '../scrapbook/accentStyles';
import { WashiTape } from '../scrapbook/WashiTape';

export const ExperienceSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(experienceData.roles[0].id);
  const [showAll, setShowAll] = useState<boolean>(false);

  const visibleRoles = showAll
    ? experienceData.roles
    : experienceData.roles.filter((r) => r.id === activeId);

  return (
    <section
      id="experience"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-transparent border-y-2 border-navy/10 dark:border-star/20 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-hand text-4xl sm:text-5xl font-bold text-navy dark:text-cream">
              My Journey So Far
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="self-start md:self-auto inline-flex items-center gap-2 rounded-xl border-2 border-navy dark:border-cream/75 bg-paper-light dark:bg-paper-dark px-4 py-2 text-xs sm:text-sm font-bold text-navy dark:text-cream shadow-sticker dark:shadow-sticker-dark hover:-translate-y-0.5 transition-transform"
          >
            <Layers className="h-4 w-4 text-coral" />
            <span>{showAll ? 'Switch to Folder Tabs' : 'Open All Folders at Once'}</span>
          </button>
        </div>

        {/* Organization Header Card */}
        <div className="mb-8 rounded-2xl border-2 border-navy dark:border-star/75 bg-paper p-5 sm:p-6 shadow-paper flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl sm:text-2xl font-extrabold text-navy dark:text-cream">
                {experienceData.organization}
              </h3>
              <a
                href={experienceData.websiteUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-navy/25 dark:border-cream/25 bg-skyblue/45 dark:bg-skyblue/20 px-2.5 py-0.5 text-xs font-bold text-navy dark:text-skyblue hover:underline"
              >
                <span>{experienceData.websiteLabel}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <p className="mt-1 text-sm sm:text-base font-semibold text-coral">
              {experienceData.department}
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start sm:self-center rounded-xl border-2 border-navy/20 dark:border-cream/20 bg-cream dark:bg-navy px-3.5 py-2 text-xs sm:text-sm font-bold text-navy dark:text-cream">
            <Calendar className="h-4 w-4 text-coral" />
            <span>{experienceData.overallPeriod}</span>
          </div>
        </div>

        {/* Clickable Folder Tabs */}
        {!showAll && (
          <div
            role="tablist"
            aria-label="HRC Experience Roles"
            className="flex flex-wrap gap-2 sm:gap-3 px-2 sm:px-4"
          >
            {experienceData.roles.map((role) => {
              const isSelected = role.id === activeId;
              return (
                <button
                  key={role.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(role.id)}
                  className={`group relative inline-flex items-center gap-2 rounded-t-2xl border-2 border-b-0 px-4 py-3 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                    accentFolderTabMap[role.accent]
                  } ${
                    isSelected
                      ? 'translate-y-0.5 z-20 font-extrabold shadow-sm'
                      : 'opacity-80 hover:opacity-100 hover:-translate-y-0.5 z-10 font-semibold'
                  }`}
                >
                  <FolderOpen className="h-4 w-4 shrink-0" />
                  <span className="text-xs sm:text-sm">
                    <span className="font-hand text-base mr-1.5">{role.docCode}</span>
                    {role.tabLabel}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* Active Folder Content(s) */}
        <div className="space-y-6">
          <AnimatePresence mode="wait">
            {visibleRoles.map((role) => (
              <motion.article
                key={role.id}
                role={showAll ? undefined : 'tabpanel'}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className={`relative rounded-2xl ${
                  !showAll ? 'rounded-tl-none' : ''
                } border-2 border-navy dark:border-star/75 bg-paper p-6 sm:p-8 shadow-paper-lg`}
              >
                <WashiTape
                  color={role.accent}
                  className="hidden sm:block absolute -top-3 right-10 rotate-2 w-24"
                />

                {/* Role Header */}
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4 border-b-2 border-dashed border-navy/15 dark:border-cream/15 pb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-block rounded-md border px-2.5 py-0.5 font-hand text-base font-bold ${
                          accentSoftBgMap[role.accent]
                        }`}
                      >
                        {role.docCode}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-navy/70 dark:text-cream/75">
                        <Calendar className="h-3.5 w-3.5 text-coral" />
                        {role.period}
                      </span>
                    </div>
                    <h4 className="mt-2 text-xl sm:text-2xl font-extrabold text-navy dark:text-cream">
                      {role.title}
                    </h4>
                  </div>

                  {role.links && role.links.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {role.links.map((link) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-navy/25 dark:border-cream/25 bg-cream dark:bg-navy px-3 py-1.5 text-xs font-bold text-navy dark:text-cream hover:border-coral transition-colors"
                        >
                          <span>{link.label}</span>
                          <ExternalLink className="h-3 w-3 text-coral" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* Prominent Floating Metric Badges */}
                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {role.metrics.map((metric, mIdx) => (
                    <motion.div
                      key={`${role.id}-${metric.label}`}
                      initial={{ opacity: 0, y: 20, scale: 0.92 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.35,
                        delay: mIdx * 0.07,
                        ease: 'easeOut',
                      }}
                      whileHover={{ y: -4, scale: 1.03 }}
                      className={`${
                        mIdx % 2 === 0 ? 'rounded-2xl' : 'rounded-3xl'
                      } border-2 p-4 shadow-sticker ${accentSoftBgMap[role.accent]}`}
                    >
                      <div className="flex items-center gap-1.5">
                        <TrendingUp className="h-4 w-4 text-flame shrink-0" />
                        <span className="font-hand text-3xl sm:text-4xl font-bold leading-none">
                          {metric.value}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs font-semibold opacity-85 leading-snug">
                        {metric.label}
                      </p>
                    </motion.div>
                  ))}
                </div>

                {/* Key Contributions & Execution */}
                <ul className="mt-6 space-y-3">
                  {role.bullets.map((bullet, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm sm:text-base text-navy/90 dark:text-cream/90 leading-relaxed"
                    >
                      <span className="mt-2 h-2.5 w-2.5 rounded-full bg-coral shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
