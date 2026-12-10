import React from 'react';

const ROW_1 = [
  'Analytical',
  'Creative Execution',
  'Data-Driven',
  'Ownership',
  'Curious',
  'Performance Marketing',
];

const ROW_2 = [
  'UX/UI Thinker',
  'Problem-Solving',
  'Product Owner',
  'Adaptable',
  'Storyteller',
  'Project Management',
];

const ROW_3 = [
  'Leadership',
  'Teamwork',
  'Market Research',
  'Detail-Oriented',
  'E-Commerce',
  'Continuous Learner',
];

const MarqueeRow: React.FC<{ items: string[]; reverse?: boolean }> = ({
  items,
  reverse = false,
}) => {
  const doubled = [...items, ...items];
  return (
    <div className="flex overflow-hidden select-none">
      <div
        className={`flex shrink-0 gap-3 py-1.5 ${
          reverse ? 'animate-marquee-reverse' : 'animate-marquee'
        }`}
      >
        {doubled.map((label, idx) => (
          <span
            key={`${label}-${idx}`}
            className="inline-flex items-center gap-2 rounded-full border-2 border-navy/25 dark:border-star/40 bg-paper/90 px-4 py-1.5 text-xs sm:text-sm font-bold text-ink shadow-sm whitespace-nowrap"
          >
            <span className="text-flame">✦</span>
            <span>{label}</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export const TraitsMarquee: React.FC = () => {
  return (
    <section
      aria-label="Personal traits and strengths"
      className="py-8 sm:py-10 border-b-2 border-navy/10 dark:border-star/20 bg-band/30 overflow-hidden"
    >
      <div className="space-y-2.5">
        <MarqueeRow items={ROW_1} />
        <MarqueeRow items={ROW_2} reverse />
        <MarqueeRow items={ROW_3} />
      </div>
    </section>
  );
};
