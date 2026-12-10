import React, { useState } from 'react';
import { Check, Copy, ExternalLink, Mail, MapPin, Phone, Send } from 'lucide-react';
import { profileData } from '../../data/profile';
import { StarDoodle } from '../scrapbook/YellowStarMascot';
import { StampBadge } from '../scrapbook/StampBadge';
import { WashiTape } from '../scrapbook/WashiTape';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored if unavailable
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-28 px-4 sm:px-6 scroll-mt-24">
      <div className="mx-auto max-w-4xl">
        <div
          className="relative rounded-3xl border-2 border-navy dark:border-star/75 bg-paper p-6 sm:p-10 shadow-paper-lg overflow-hidden"
        >
          {/* Decorative Air-Mail Border Strip at Top */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-3 opacity-85"
            style={{
              backgroundImage:
                'repeating-linear-gradient(135deg, #F47750 0 18px, #FFF8E8 18px 30px, #3569C7 30px 48px, #FFF8E8 48px 60px)',
            }}
          />

          <WashiTape
            color="butter"
            className="hidden sm:block absolute top-5 right-8 rotate-6 w-24"
          />

          <div className="mt-3 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Left Side: Message & CTA */}
            <div className="md:col-span-7 space-y-4">
              <h2 className="font-hand text-4xl sm:text-5xl font-bold text-navy dark:text-cream leading-tight">
                Have a project in mind?
              </h2>

              <p className="text-sm sm:text-base text-navy/85 dark:text-cream/85 leading-relaxed">
                Whether you&apos;re hiring for marketing, UX/UI, or product roles—or just want to collaborate on a digital campaign—my inbox is always open.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profileData.email}?subject=Hello%20Linh!`}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-navy bg-coral px-5 py-3 text-sm sm:text-base font-bold text-cream shadow-sticker transition-transform hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" />
                  <span>Let&apos;s Connect!</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-navy dark:border-cream/75 bg-cream dark:bg-navy px-4 py-3 text-sm font-bold text-navy dark:text-cream shadow-sm hover:-translate-y-0.5 transition-transform"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span>Email Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-coral" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Side: Postcard Stamp & Contact Details */}
            <div className="md:col-span-5 relative rounded-2xl border-2 border-dashed border-navy/35 dark:border-cream/35 bg-cream/85 dark:bg-navy/75 p-5 space-y-4">
              <div className="flex items-center justify-between">
                <StarDoodle className="h-10 w-10 text-navy dark:text-cream" />
                <StampBadge
                  topText="Hanoi"
                  bottomText="Post"
                  className="w-16 h-16 !rotate-6"
                />
              </div>

              <div className="space-y-3 text-sm">
                <a
                  href={`mailto:${profileData.email}`}
                  className="flex items-center gap-2.5 font-semibold text-navy dark:text-cream hover:text-coral transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-coral shrink-0" />
                  <span>{profileData.email}</span>
                </a>

                <a
                  href={`tel:${profileData.phone.replace(/[^+\d]/g, '')}`}
                  className="flex items-center gap-2.5 font-semibold text-navy dark:text-cream hover:text-coral transition-colors"
                >
                  <Phone className="h-4 w-4 text-coral shrink-0" />
                  <span>{profileData.phone}</span>
                </a>

                <div className="flex items-center gap-2.5 font-semibold text-navy dark:text-cream">
                  <MapPin className="h-4 w-4 text-coral shrink-0" />
                  <span>{profileData.location}</span>
                </div>

                <a
                  href={profileData.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex w-full items-center justify-between rounded-xl border-2 border-navy dark:border-cream/70 bg-skyblue/75 dark:bg-skyblue/25 px-3.5 py-2.5 font-bold text-navy dark:text-cream hover:bg-skyblue transition-colors"
                >
                  <span>LinkedIn: {profileData.linkedinLabel}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
