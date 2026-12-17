import React from 'react';
import type { SiteSettings } from '../../types';

interface AboutSectionProps {
  settings: SiteSettings;
  onOpenVideo: (url: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ settings, onOpenVideo }) => (
  <section className="bg-white py-20 lg:py-28">
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
      {/* Left: Tall Portrait Photo with Top-Left Orange Triangle + Right-Edge Overlapping Icon Box */}
      <div data-reveal="fade-left" className="lg:col-span-5 relative">
        <div className="relative overflow-hidden shadow-xl">
          {/* Top-left orange triangle accent */}
          <div
            className="absolute top-0 left-0 w-24 h-24 bg-brand-crimson z-10 pointer-events-none"
            style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
          />
          <img
            src={settings.aboutImageUrl || 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80'}
            alt="Welcome to GurkhaYouth"
            className="w-full h-[540px] lg:h-[620px] object-cover"
          />
        </div>
        {/* Overlapping Orange Square Icon Box on Right Edge */}
        <div className="hidden sm:flex absolute top-1/2 -right-8 -translate-y-1/2 w-20 h-20 bg-brand-crimson text-white items-center justify-center text-3xl shadow-xl z-20">
          🎖️
        </div>
      </div>

      {/* Right: Welcome Content + Video Thumbnail Card */}
      <div data-reveal="fade-right" className="lg:col-span-7 space-y-6 lg:pl-8">
        <div className="text-xs font-bold uppercase tracking-[0.22em] text-brand-crimson">WELCOME TO GURKHAYOUTH</div>
        <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-ink leading-[1.15]">
          {settings.aboutHeading || 'Disciplined Training for British Army & Singapore Police'}
        </h2>

        <div className="flex items-start gap-4 pt-1">
          <div className="text-3xl text-brand-crimson shrink-0">🛡️</div>
          <p className="text-base sm:text-lg font-bold text-ink leading-snug">
            Preparing disciplined Nepali youth aged 18–21 with authentic physical &amp; academic coaching
          </p>
        </div>

        <p className="text-base text-muted leading-relaxed">
          {settings.aboutDescription || settings.heroSubheadline}
        </p>

        {/* Wilcon-style Video Thumbnail Card + Label */}
        <div className="pt-3 flex flex-wrap items-center gap-6">
          <button
            type="button"
            onClick={() => onOpenVideo(settings.aboutVideoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ')}
            className="group relative w-48 h-28 rounded-sm overflow-hidden shadow-md shrink-0"
          >
            <img
              src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=500&q=80"
              alt="Watch Training Video"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <span className="relative w-12 h-12 rounded-full bg-brand-crimson text-white flex items-center justify-center text-lg shadow-lg animate-pulse-ring">
                ▶
              </span>
            </div>
          </button>
          <span className="text-sm sm:text-base font-medium text-ink max-w-xs">
            This is how we train our candidates, <strong className="text-brand-crimson">Watch video</strong>
          </span>
        </div>
      </div>
    </div>
  </section>
);
