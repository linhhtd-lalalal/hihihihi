import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ExternalLink, FolderOpen, Image as ImageIcon, Wrench, X } from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { accentBgMap, accentSoftBgMap } from '../scrapbook/accentStyles';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus the dialog container for keyboard & screen-reader users
    requestAnimationFrame(() => {
      modalRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 backdrop-blur-sm p-4 overflow-y-auto"
        >
          <motion.div
            ref={modalRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-2xl border-2 border-navy dark:border-cream/80 bg-paper-light dark:bg-paper-dark p-6 sm:p-8 shadow-paper-lg focus:outline-none"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b-2 border-dashed border-navy/20 dark:border-cream/20 pb-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-hand text-xl font-bold text-coral">
                    {project.docCode}
                  </span>
                  <span
                    className={`rounded-full border border-navy/25 px-3 py-0.5 text-xs font-bold ${
                      accentBgMap[project.accent]
                    }`}
                  >
                    {project.category}
                  </span>
                  {project.isPlaceholder && (
                    <span className="rounded-full border border-dashed border-navy/40 dark:border-cream/40 px-2.5 py-0.5 text-[11px] font-semibold text-navy/75 dark:text-cream/75">
                      Ready for Upload
                    </span>
                  )}
                </div>
                <h3
                  id="project-modal-title"
                  className="mt-2 text-2xl sm:text-3xl font-extrabold text-navy dark:text-cream"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-xl border-2 border-navy dark:border-cream/70 bg-cream dark:bg-navy p-2 text-navy dark:text-cream hover:bg-coral hover:text-cream transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Gallery Area */}
            <div className="mt-6">
              {project.images.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.images.map((img, i) => (
                    <figure
                      key={i}
                      className="rounded-xl border-2 border-navy/20 dark:border-cream/20 overflow-hidden bg-cream dark:bg-navy"
                    >
                      <img src={img.src} alt={img.alt} className="w-full h-48 object-cover" />
                      {img.caption && (
                        <figcaption className="px-3 py-2 text-xs text-navy/75 dark:text-cream/75">
                          {img.caption}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              ) : (
                <div
                  className={`rounded-xl border-2 border-dashed p-6 text-center ${
                    accentSoftBgMap[project.accent]
                  }`}
                >
                  <ImageIcon className="h-8 w-8 text-coral mx-auto" />
                  <p className="mt-2 font-hand text-2xl font-bold">
                    Case Study Visuals Coming Soon
                  </p>
                  <p className="mt-1 text-xs sm:text-sm opacity-80 max-w-md mx-auto">
                    This folder is reserved for final deliverables, process wireframes, and campaign snapshots.
                  </p>
                </div>
              )}
            </div>

            {/* Description & Details */}
            <div className="mt-6 space-y-5">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-coral">
                  Overview
                </h4>
                <p className="mt-1.5 text-sm sm:text-base text-navy/90 dark:text-cream/90 leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl border border-navy/20 dark:border-cream/20 bg-cream/70 dark:bg-navy/60 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
                    <FolderOpen className="h-4 w-4" />
                    <span>Role &amp; Responsibilities</span>
                  </div>
                  <p className="mt-1.5 text-sm font-bold text-navy dark:text-cream">
                    {project.role}
                  </p>
                  <ul className="mt-2 space-y-1.5 text-sm text-navy/85 dark:text-cream/85">
                    {project.responsibilities.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-coral shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-navy/20 dark:border-cream/20 bg-cream/70 dark:bg-navy/60 p-4">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-coral">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Project Results</span>
                  </div>
                  <ul className="mt-2 space-y-1.5 text-sm text-navy/85 dark:text-cream/85">
                    {project.results.map((res, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-royalblue dark:bg-skyblue shrink-0" />
                        <span>{res}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 pt-3 border-t border-dashed border-navy/15 dark:border-cream/15">
                    <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-navy/70 dark:text-cream/70 mb-2">
                      <Wrench className="h-3.5 w-3.5 text-coral" />
                      <span>Tools Used</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.tools.map((tool) => (
                        <span
                          key={tool}
                          className="rounded-md border border-navy/25 dark:border-cream/25 bg-paper-light dark:bg-paper-dark px-2.5 py-0.5 text-xs font-semibold text-navy dark:text-cream"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* External Links */}
              {project.externalLinks.length > 0 && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.externalLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border-2 border-navy bg-butter px-4 py-2 text-sm font-bold text-navy shadow-sticker hover:-translate-y-0.5 transition-transform"
                    >
                      <span>{link.label}</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
