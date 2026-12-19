import React from 'react';
import type { SiteSettings } from '../../types';

interface AboutSectionProps {
  settings: SiteSettings;
  onOpenVideo: (url: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ settings }) => (
  <section className="bg-white py-12 sm:py-16 lg:py-28 overflow-x-hidden">
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
      {/* Left: Tall Card Aligned with Right Content + Top-Left Orange Triangle + Right-Edge Overlapping Icon Box */}
      <div data-reveal="fade-left" className="lg:col-span-5 relative flex">
        <div className="relative w-full h-[300px] sm:h-[380px] lg:h-full lg:min-h-[440px] overflow-hidden shadow-xl">
          {/* Top-left orange triangle accent */}
          <div
            className="absolute top-0 left-0 w-24 h-24 bg-brand-crimson z-10 pointer-events-none"
            style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
          />
          <img
            src="/images/field.jpg"
            alt="Welcome to GurkhaYouth"
            className="w-full h-full object-cover object-center block"
          />
        </div>
        {/* Overlapping Orange Square Icon Box on Right Edge */}
        <div className="hidden sm:flex absolute top-1/2 -right-8 -translate-y-1/2 w-20 h-20 bg-brand-crimson text-white items-center justify-center text-3xl shadow-xl z-20">
          🎖️
        </div>
      </div>

      {/* Right: Welcome Content + Video Thumbnail Card (Dragged from Right on Scroll) */}
      <div className="lg:col-span-7 space-y-6 lg:pl-8">
        <div data-reveal="drag-right" className="space-y-6">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-brand-crimson">WELCOME TO GURKHAYOUTH</div>
          <h2 className="font-heading text-2xl sm:text-4xl lg:text-5xl font-extrabold text-ink leading-[1.15]">
            {settings.aboutHeading || 'Disciplined Training for British Army & Singapore Police'}
          </h2>

          <div className="flex items-start gap-4 pt-1">
            <div className="text-3xl text-brand-crimson shrink-0">🛡️</div>
            <p className="text-base sm:text-lg font-bold text-ink leading-snug">
              Preparing disciplined Nepali youth aged 18–21 with authentic physical &amp; academic coaching
            </p>
          </div>
        </div>

        <p data-reveal="drag-right" data-reveal-delay="1" className="text-base text-muted leading-relaxed">
          {settings.aboutDescription || settings.heroSubheadline}
        </p>

        {/* Wilcon-style Video Thumbnail Card + Label */}
        <div data-reveal="drag-right" data-reveal-delay="2" className="pt-3 flex flex-wrap items-center gap-6">
          <a
            href="https://www.facebook.com/profile.php?id=100086789394536&sk=photos"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-48 h-28 rounded-sm overflow-hidden shadow-md shrink-0 block"
          >
            <img
              src="/images/link.jpg"
              alt="Watch Training Video"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="relative w-12 h-12 rounded-full bg-brand-crimson text-white flex items-center justify-center text-lg shadow-lg animate-pulse-ring">
                ▶
              </span>
            </div>
          </a>
          <span className="text-sm sm:text-base font-medium text-ink max-w-xs">
            This is how we train our candidates,{' '}
            <a
              href="https://www.facebook.com/profile.php?id=100086789394536&sk=photos"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-brand-crimson hover:underline"
            >
              Watch video
            </a>
          </span>
        </div>
      </div>
    </div>
  </section>
);
