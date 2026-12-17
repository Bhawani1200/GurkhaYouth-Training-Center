import React from 'react';
import { Link } from 'react-router-dom';
import type { SiteSettings } from '../../types';

interface AboutSectionProps {
  settings: SiteSettings;
  onOpenVideo: (url: string) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ settings, onOpenVideo }) => (
  <section className="bg-white py-20 lg:py-28">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      <div data-reveal="fade-left" className="lg:col-span-5">
        <div className="relative rounded overflow-hidden shadow-xl border-b-4 border-brand-crimson">
          <img
            src={settings.aboutImageUrl || 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=900&q=80'}
            alt="Welcome to GurkhaYouth"
            className="w-full h-[480px] lg:h-[540px] object-cover"
          />
        </div>
      </div>

      <div data-reveal="fade-right" className="lg:col-span-7 space-y-6">
        <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-crimson">WELCOME TO GURKHAYOUTH</div>
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink leading-tight">
          {settings.aboutHeading || 'Disciplined Training for British Army & Singapore Police'}
        </h2>
        <p className="text-base sm:text-lg text-muted leading-relaxed">
          {settings.aboutDescription || settings.heroSubheadline}
        </p>

        <div className="pt-3 flex flex-wrap items-center gap-7">
          <button
            type="button"
            onClick={() => onOpenVideo(settings.aboutVideoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ')}
            className="group inline-flex items-center gap-4 text-sm font-bold text-ink hover:text-brand-crimson transition"
          >
            <span className="relative w-16 h-16 rounded-full bg-brand-crimson text-white flex items-center justify-center text-xl shadow-md animate-pulse-ring group-hover:scale-105 transition">
              ▶
            </span>
            <span className="uppercase tracking-wider text-sm font-extrabold">Watch Training Video</span>
          </button>

          <Link to="/about" className="text-sm font-bold uppercase tracking-wider text-brand-surface underline hover:text-brand-crimson">
            Learn About Our Center →
          </Link>
        </div>
      </div>
    </div>
  </section>
);
