import React from 'react';
import { Award, BookOpen, Compass, GraduationCap } from 'lucide-react';
import { profileData } from '../../data/profile';
import { StarDoodle } from '../scrapbook/YellowStarMascot';
import { PaperClip } from '../scrapbook/PaperClip';
import { WashiTape } from '../scrapbook/WashiTape';

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h2 className="font-hand text-4xl sm:text-5xl font-bold text-navy dark:text-cream">
              A Little About Me
            </h2>
          </div>
          <p className="font-note text-base sm:text-lg text-navy/75 dark:text-cream/80 max-w-md">
            Curious mind, structured planner, and a big fan of projects where strategy meets visual storytelling.
          </p>
        </div>

        {/* Open Spiral Notebook Layout */}
        <div className="relative rounded-3xl border-2 border-navy dark:border-star/75 bg-navy/95 dark:bg-[#1E1642] p-3 sm:p-5 shadow-paper-lg">
          {/* Spiral Binding Rings (Desktop Center / Mobile Top) */}
          <div
            aria-hidden="true"
            className="hidden lg:flex flex-col justify-evenly absolute left-1/2 top-8 bottom-8 -translate-x-1/2 z-20"
          >
            {Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="w-8 h-3 rounded-full bg-butter border-2 border-navy shadow-sm"
              />
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            {/* Left Page: Education & Academic Highlights */}
            <div
              className="relative rounded-2xl border-2 border-navy dark:border-star/60 bg-paper bg-notebook-ruled p-6 sm:p-8 shadow-paper"
            >
              <WashiTape color="skyblue" className="absolute -top-3 left-8 -rotate-2 w-24" />
              <PaperClip color="#FFD66B" className="absolute -top-4 right-6 w-7 h-12 rotate-6" />

              <div className="flex items-center gap-2.5 text-coral font-bold text-xs uppercase tracking-wider">
                <GraduationCap className="h-4 w-4" />
                <span>Education &amp; Academic Track</span>
              </div>

              <h3 className="mt-2 text-2xl font-extrabold text-navy dark:text-cream">
                {profileData.education.school}
              </h3>
              <p className="text-base font-semibold text-royalblue dark:text-skyblue">
                {profileData.education.program} • {profileData.education.period}
              </p>

              {/* Prominent Highlight Stamps */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl border-2 border-navy bg-butter/85 p-3.5 shadow-sticker">
                  <p className="text-xs font-bold uppercase tracking-wider text-navy/75">
                    Cumulative GPA
                  </p>
                  <p className="font-hand text-3xl font-bold text-navy leading-none mt-1">
                    {profileData.education.gpa}
                  </p>
                </div>

                <div className="rounded-xl border-2 border-navy bg-skyblue/75 p-3.5 shadow-sticker">
                  <p className="text-xs font-bold uppercase tracking-wider text-navy/75">
                    English Proficiency
                  </p>
                  <p className="font-hand text-3xl font-bold text-navy leading-none mt-1">
                    {profileData.education.ielts}
                  </p>
                </div>
              </div>

              {/* Scholarship Callout */}
              <div className="mt-4 flex items-start gap-3 rounded-xl border-2 border-dashed border-coral bg-coral/10 dark:bg-coral/15 p-3.5">
                <Award className="h-5 w-5 text-coral shrink-0 mt-0.5" />
                <p className="text-sm font-semibold text-navy dark:text-cream">
                  {profileData.education.scholarship}
                </p>
              </div>

              {/* Relevant Courses */}
              <div className="mt-5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy/75 dark:text-cream/75 mb-2">
                  <BookOpen className="h-3.5 w-3.5 text-coral" />
                  <span>Relevant Coursework (4.0 / 4.0)</span>
                </div>
                <ul className="space-y-1.5">
                  {profileData.education.relevantCourses.map((course) => (
                    <li
                      key={course}
                      className="flex items-center gap-2 text-sm font-medium text-navy/90 dark:text-cream/90"
                    >
                      <span className="h-2 w-2 rounded-full bg-coral shrink-0" />
                      <span>{course}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Page: Interests & Career Goals */}
            <div
              className="relative rounded-2xl border-2 border-navy dark:border-star/60 bg-paper bg-notebook-ruled p-6 sm:p-8 shadow-paper flex flex-col justify-between"
            >
              <WashiTape color="pinky" className="absolute -top-3 right-10 rotate-3 w-24" />

              <div>
                <div className="flex items-center gap-2.5 text-coral font-bold text-xs uppercase tracking-wider">
                  <Compass className="h-4 w-4" />
                  <span>Focus Areas &amp; Curiosity</span>
                </div>

                <h3 className="mt-2 font-hand text-3xl font-bold text-navy dark:text-cream">
                  What gets me excited
                </h3>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  {profileData.interests.map((interest, idx) => {
                    const pillColors = [
                      'bg-pinky/60',
                      'bg-sage/80',
                      'bg-skyblue/65',
                      'bg-butter/75',
                    ];
                    return (
                      <span
                        key={interest}
                        className={`inline-block rounded-lg border-2 border-navy px-3 py-1.5 text-sm font-bold text-navy shadow-sm ${
                          pillColors[idx % pillColors.length]
                        }`}
                      >
                        {interest}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Notebook Corner Doodle */}
              <div className="mt-6 flex items-center justify-between pt-2 border-t border-navy/15 dark:border-cream/15">
                <span className="font-hand text-xl text-navy/75 dark:text-cream/75">
                  Analytical thinking × Creative ownership
                </span>
                <StarDoodle className="h-9 w-9 text-navy/85 dark:text-cream" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
