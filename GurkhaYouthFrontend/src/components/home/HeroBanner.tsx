import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { HeroSlide, SiteSettings } from '../../types';

interface HeroBannerProps {
  slides: HeroSlide[];
  settings: SiteSettings;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ slides, settings }) => {
  const activeSlides = slides.length
    ? slides
    : [
        {
          id: 1,
          title: 'WE BUILD FUTURE GURKHAS',
          subtitle: settings.heroSubheadline || '',
          imageUrl: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=1800&q=85',
          displayOrder: 1,
          active: true
        }
      ];

  const [idx, setIdx] = useState(0);

  useEffect(() => {
    if (activeSlides.length <= 1) return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % activeSlides.length), 6000);
    return () => window.clearInterval(t);
  }, [activeSlides.length]);

  return (
    <section className="relative bg-brand-dark overflow-hidden min-h-[660px] lg:min-h-[740px] flex items-center">
      {activeSlides.map((slide, i) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${i === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        >
          <img
            data-parallax="0.25"
            src={slide.imageUrl}
            alt={slide.title}
            className="w-full h-[115%] -top-[7%] relative object-cover object-center animate-ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0E1A16]/95 via-[#13221D]/75 to-[#13221D]/25" />
        </div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <div className="max-w-3xl space-y-6">
          <div className="hero-animate-1 inline-block text-sm font-bold uppercase tracking-[0.22em] text-brand-accent">
            {settings.heroKicker || 'PRE-RECRUITMENT ACADEMY • NEPAL'}
          </div>
          <h1 className="hero-animate-2 font-heading text-5xl sm:text-6xl lg:text-7xl xl:text-[5rem] font-black text-white uppercase tracking-tight leading-[1.03]">
            WE BUILD
            <br />
            <span className="text-brand-accent">FUTURE GURKHAS</span>
          </h1>
          <p className="hero-animate-2 text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed max-w-2xl">
            {settings.heroSubheadline || activeSlides[0].subtitle}
          </p>
          <div className="hero-animate-3 flex flex-wrap items-center gap-4 pt-3">
            <Link
              to="/programs"
              className="px-8 py-4 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-sm font-bold uppercase tracking-wider shadow-lg transition transform hover:-translate-y-0.5"
            >
              Our Programs
            </Link>
            <Link
              to="/practice"
              className="px-8 py-4 rounded-sm bg-white hover:bg-slate-100 text-brand-dark text-sm font-bold uppercase tracking-wider shadow-lg transition transform hover:-translate-y-0.5"
            >
              Start Weekly Practice
            </Link>
          </div>
        </div>

        {activeSlides.length > 1 && (
          <div className="mt-12 flex items-center gap-2.5">
            {activeSlides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setIdx(i)}
                className={`h-2 rounded-sm transition-all ${i === idx ? 'bg-brand-accent w-10' : 'bg-white/40 w-5'}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
