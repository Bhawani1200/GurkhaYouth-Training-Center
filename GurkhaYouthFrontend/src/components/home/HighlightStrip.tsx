import React from 'react';
import type { HighlightPillar } from '../../types';

const HL_ICONS: Record<string, string> = { shield: '🛡️', dumbbell: '🏋️', clipboard: '📋' };

export const HighlightStrip: React.FC<{ highlights: HighlightPillar[] }> = ({ highlights }) => (
  <section className="relative z-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 -mt-20 lg:-mt-24">
    <div className="grid grid-cols-1 md:grid-cols-3 shadow-2xl">
      {highlights.slice(0, 3).map((hl, idx) => {
        const isAccent = hl.themeVariant === 'ACCENT' || idx === 1;
        return (
          <div
            key={hl.id}
            data-reveal="fade-up"
            data-delay={idx * 100}
            className={`${isAccent ? 'bg-brand-crimson text-white' : 'bg-brand-surface text-white'} min-h-[220px] h-full p-9 sm:p-11 flex items-start gap-5 border-b md:border-b-0 md:border-r border-white/10 last:border-r-0 transition-transform duration-300 hover:-translate-y-1`}
          >
            <div className={`w-16 h-16 rounded-full ${isAccent ? 'bg-brand-surface' : 'bg-brand-crimson'} flex items-center justify-center text-3xl shrink-0 shadow-md`}>
              {HL_ICONS[hl.iconName] || '🎖️'}
            </div>
            <div>
              <h2 className="font-heading font-extrabold text-xl sm:text-2xl uppercase tracking-wide">{hl.title}</h2>
              <p className={`text-base mt-2.5 leading-relaxed ${isAccent ? 'text-white/95' : 'text-slate-300'}`}>{hl.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  </section>
);
