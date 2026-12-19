import React, { useEffect, useRef, useState } from 'react';
import type { HighlightPillar } from '../../types';

const CARD_ICONS = [
  '/icon/icon1.jpeg',
  '/icon/icon2.webp',
  '/icon/icon3.jpeg'
];

const CARD_CONTENT = [
  {
    title: 'Veteran Mentorship',
    description: 'Real guidance from those who have stood on the selection ground and earned the cap.'
  },
  {
    title: 'Disciplined Daily Routine',
    description: 'Safe, structured daily physical activities designed to build lasting strength and responsibility.'
  },
  {
    title: 'Sharpened Every Week',
    description: 'Free weekly mock papers and answer reviews to keep your mind as ready as your body.'
  }
];

export const HighlightStrip: React.FC<{ highlights: HighlightPillar[] }> = ({ highlights }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const triggerIfScrolledIntoView = () => {
      const rect = el.getBoundingClientRect();
      if ((window.scrollY > 40 || rect.top < window.innerHeight * 0.85) && rect.top < window.innerHeight - 60) {
        setVisible(true);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && window.scrollY > 20) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25, rootMargin: '0px 0px -60px 0px' }
    );

    observer.observe(el);
    window.addEventListener('scroll', triggerIfScrolledIntoView, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', triggerIfScrolledIntoView);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative z-20 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-6 sm:-mt-10 md:-mt-16 lg:-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-3 shadow-2xl">
        {CARD_CONTENT.map((card, idx) => {
          const hl = highlights[idx];
          const isAccent = hl?.themeVariant === 'ACCENT' || idx === 1;
          const iconSrc = CARD_ICONS[idx % CARD_ICONS.length];
          return (
            <div
              key={card.title}
              style={{ transitionDelay: `${idx * 150}ms` }}
              className={`${isAccent ? 'bg-brand-crimson text-white' : 'bg-brand-surface text-white'} min-h-[160px] md:min-h-[220px] h-full p-6 sm:p-8 lg:p-11 flex items-start gap-4 sm:gap-5 border-b md:border-b-0 md:border-r border-white/10 last:border-r-0 transition-all duration-700 ease-out hover:-translate-y-1.5 ${
                visible
                  ? 'opacity-100 translate-y-0 scale-100'
                  : 'opacity-0 translate-y-12 scale-95'
              }`}
            >
              <div className={`w-16 h-16 rounded-full ${isAccent ? 'bg-brand-surface' : 'bg-brand-crimson'} p-1 shrink-0 shadow-md overflow-hidden border-2 border-white/25`}>
                <img
                  src={iconSrc}
                  alt={card.title}
                  className="w-full h-full rounded-full object-cover object-center"
                />
              </div>
              <div>
                <h2 className="font-heading font-extrabold text-xl sm:text-2xl uppercase tracking-wide">{card.title}</h2>
                <p className={`text-base mt-2.5 leading-relaxed ${isAccent ? 'text-white/95' : 'text-slate-300'}`}>{card.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
