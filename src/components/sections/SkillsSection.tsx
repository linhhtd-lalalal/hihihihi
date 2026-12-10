import React from 'react';
import { Briefcase, Globe, HeartHandshake, Sparkles } from 'lucide-react';
import { skillsData } from '../../data/skills';
import { accentBgMap, accentSoftBgMap } from '../scrapbook/accentStyles';
import { PaperClip } from '../scrapbook/PaperClip';
import { WashiTape } from '../scrapbook/WashiTape';

const groupIcons: Record<string, React.ReactNode> = {
  technical: <Sparkles className="h-4 w-4" />,
  office: <Briefcase className="h-4 w-4" />,
  languages: <Globe className="h-4 w-4" />,
  interpersonal: <HeartHandshake className="h-4 w-4" />,
};

export const SkillsSection: React.FC = () => {
  return (
    <section
      id="skills"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-transparent border-y-2 border-navy/10 dark:border-star/20 scroll-mt-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-hand text-4xl sm:text-5xl font-bold text-navy dark:text-cream">
              My Toolbox
            </h2>
          </div>

          <p className="font-note text-base sm:text-lg text-navy/75 dark:text-cream/80 max-w-md">
            Analytics, design tools, languages, and team habits I reach for every day.
          </p>
        </div>

        {/* Stationery Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {skillsData.map((group, idx) => (
            <div
              key={group.id}
              className={`relative rounded-2xl border-2 border-navy dark:border-star/75 bg-paper p-6 shadow-paper-lg ${
                idx % 2 === 0 ? 'md:-rotate-[0.6deg]' : 'md:rotate-[0.6deg]'
              } hover:rotate-0 transition-transform duration-300`}
            >
              {idx % 2 === 0 ? (
                <WashiTape
                  color={group.accent}
                  className="absolute -top-3 left-8 -rotate-2 w-24"
                />
              ) : (
                <PaperClip
                  color="#3569C7"
                  className="w-7 h-12 absolute -top-5 right-6 rotate-12"
                />
              )}

              <div className="flex items-center gap-2.5">
                <span
                  className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-navy/30 ${
                    accentBgMap[group.accent]
                  }`}
                >
                  {groupIcons[group.id]}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-navy dark:text-cream">
                    {group.title}
                  </h3>
                  <p className="text-xs font-medium text-navy/65 dark:text-cream/70">
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className={`rounded-xl border-2 px-3.5 py-2 text-sm font-bold shadow-sm transition-transform hover:-translate-y-0.5 ${
                      accentSoftBgMap[group.accent]
                    }`}
                  >
                    <span>{item.name}</span>
                    {item.detail && (
                      <span className="ml-1.5 font-normal opacity-80 text-xs">
                        ({item.detail})
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
