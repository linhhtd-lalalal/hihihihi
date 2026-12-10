import React, { useState } from 'react';
import { ArrowUpRight, FolderPlus, LayoutGrid } from 'lucide-react';
import { projectCategories, projectsData } from '../../data/projects';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { accentBgMap, accentSoftBgMap } from '../scrapbook/accentStyles';
import { WashiTape } from '../scrapbook/WashiTape';
import { ProjectModal } from './ProjectModal';

export const PortfolioSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData
      : projectsData.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="py-20 sm:py-28 px-4 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        {/* Prominent Section Header */}
        <div className="mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 className="font-hand text-4xl sm:text-5xl font-bold text-navy dark:text-cream">
              Things I&apos;ve Made
            </h2>
          </div>

          <p className="font-note text-base sm:text-lg text-navy/80 dark:text-cream/80 max-w-lg">
            Four curated scrapbook folders ready for real case studies, design boards, and campaign breakdowns — click any folder to preview its full template.
          </p>
        </div>

        {/* Category Filters */}
        <div
          role="group"
          aria-label="Filter projects by category"
          className="mb-9 flex flex-wrap items-center gap-2.5"
        >
          {projectCategories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-full border-2 px-4 py-2 text-xs sm:text-sm font-bold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-coral ${
                  isActive
                    ? 'border-navy bg-navy text-cream dark:border-butter dark:bg-butter dark:text-navy shadow-sticker'
                    : 'border-navy/25 dark:border-cream/25 bg-paper-light dark:bg-paper-dark text-navy dark:text-cream hover:-translate-y-0.5 hover:border-navy dark:hover:border-cream/60'
                }`}
              >
                {category === 'All' && <LayoutGrid className="h-3.5 w-3.5" />}
                <span>{category}</span>
              </button>
            );
          })}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group relative flex flex-col rounded-2xl border-2 border-navy dark:border-star/75 bg-paper p-5 sm:p-6 shadow-paper-lg transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <WashiTape
                color={project.accent}
                className="absolute -top-3 left-6 -rotate-2 w-24"
              />

              {/* Top Row: Doc Code + Category Badge */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                <span className="font-hand text-xl font-bold text-navy/70 dark:text-cream/75">
                  {project.docCode}
                </span>
                <span
                  className={`rounded-full border border-navy/25 px-3 py-1 text-xs font-bold ${
                    accentBgMap[project.accent]
                  }`}
                >
                  {project.category}
                </span>
              </div>

              {/* Thumbnail or Blank Design Canvas Mockup */}
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                className="mt-4 block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-coral rounded-xl"
              >
                {project.thumbnail ? (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border-2 border-navy/20 dark:border-cream/20">
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} preview`}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <div
                    className={`aspect-[16/10] w-full rounded-xl border-2 border-dashed p-5 flex flex-col items-center justify-center text-center transition-colors ${
                      accentSoftBgMap[project.accent]
                    }`}
                  >
                    <div className="rounded-xl border-2 border-navy/25 dark:border-cream/25 bg-paper-light/90 dark:bg-navy/90 p-3 shadow-sm">
                      <FolderPlus className="h-7 w-7 text-coral mx-auto" />
                    </div>
                    <p className="mt-3 font-hand text-2xl font-bold leading-tight">
                      Blank Scrapbook Canvas
                    </p>
                    <p className="mt-1 text-xs font-medium opacity-80 max-w-xs">
                      Template ready for your real screenshots, Figma links &amp; results
                    </p>
                  </div>
                )}
              </button>

              {/* Card Body */}
              <div className="mt-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-extrabold text-navy dark:text-cream group-hover:text-coral transition-colors">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm text-navy/80 dark:text-cream/80 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>

                {/* Tools + Open Button */}
                <div className="mt-5 pt-4 border-t border-dashed border-navy/20 dark:border-cream/20 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-md border border-navy/20 dark:border-cream/20 bg-cream dark:bg-navy px-2.5 py-0.5 text-xs font-semibold text-navy/85 dark:text-cream/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-lg border-2 border-navy dark:border-cream/80 bg-butter px-3.5 py-1.5 text-xs font-bold text-navy shadow-sm transition-transform hover:-translate-y-0.5 active:scale-[0.97]"
                  >
                    <span>Open Case Study</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Expandable Case-Study Modal */}
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
};
