import React, { useEffect, useRef, useState } from 'react';
import { publicApi } from '../../services/api';
import type { SiteSettings, Testimonial } from '../../types';

const INITIAL_VISIBLE = 6;

function getInitials(name?: string): string {
  if (!name) return 'GY';
  const parts = name.trim().split(/\s+/);
  return (
    parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'GY'
  );
}

const CandidatePhoto: React.FC<{ src?: string; name?: string }> = ({ src, name }) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  return (
    <div className="w-full h-56 overflow-hidden shrink-0 bg-slate-100 relative">
      {src && !failed ? (
        <img
          src={src}
          alt={name || 'Selected Recruit'}
          onError={() => setFailed(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-[#165B38] to-slate-800 flex flex-col items-center justify-center text-white">
          <span className="font-heading text-3xl font-black tracking-wider">{getInitials(name)}</span>
          <span className="text-[11px] uppercase tracking-widest text-white/75 mt-1">Selected Candidate</span>
        </div>
      )}
    </div>
  );
};

interface TestimonialsSectionProps {
  initialTestimonials?: Testimonial[];
  settings?: SiteSettings;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  initialTestimonials = [],
  settings
}) => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [bgImageUrl, setBgImageUrl] = useState<string>(
    settings?.testimonialsBgUrl || '/images/field.jpg'
  );
  const [showAll, setShowAll] = useState(false);
  const [visibleCards, setVisibleCards] = useState<Record<number, boolean>>({});
  const cardRefs = useRef<Array<HTMLElement | null>>([]);

  useEffect(() => {
    if (settings?.testimonialsBgUrl !== undefined) {
      setBgImageUrl(settings.testimonialsBgUrl || '');
    }
  }, [settings?.testimonialsBgUrl]);

  useEffect(() => {
    publicApi
      .getTestimonials()
      .then((list) => {
        if (Array.isArray(list)) {
          setTestimonials(list);
        }
      })
      .catch(() => {});

    if (!settings) {
      publicApi
        .getSettings()
        .then((s) => {
          if (s?.testimonialsBgUrl !== undefined) {
            setBgImageUrl(s.testimonialsBgUrl || '');
          }
        })
        .catch(() => {});
    }
  }, [settings]);

  const visibleItems = showAll ? testimonials : testimonials.slice(0, INITIAL_VISIBLE);
  const hasMore = testimonials.length > INITIAL_VISIBLE;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idxAttr = entry.target.getAttribute('data-card-index');
            if (idxAttr !== null) {
              const idx = Number(idxAttr);
              setVisibleCards((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
              observer.unobserve(entry.target);
            }
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [visibleItems.length, showAll]);

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="relative overflow-hidden py-20 sm:py-28 bg-brand-dark">
      {/* Mobile / iOS Safari-safe sticky fixed backdrop + desktop bg-fixed */}
      <div aria-hidden="true" className="sticky top-0 h-screen -mb-[100vh] pointer-events-none">
        {bgImageUrl && (
          <div
            className="w-full h-full bg-cover bg-center md:bg-fixed"
            style={{ backgroundImage: `url("${bgImageUrl}")` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/80 via-brand-dark/75 to-brand-dark/85" />
      </div>

      {/* Scrollable Foreground Content */}
      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-reveal="fade-up" className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#EAB923] mb-2">
            SUCCESS STORIES & CANDIDATE VOICES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-white leading-tight drop-shadow-sm">
            Selected Recruits Who Trained With Us
          </h2>
          <p className="text-white/85 text-sm sm:text-base mt-3">
            Real stories from trainees who built their physical stamina, written accuracy, and interview confidence at GurkhaYouth.
          </p>
        </div>

        {/* Staggered Scroll-Reveal Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleItems.map((item, idx) => {
            const programLabel = item.selectedProgram || item.roleOrSelectionTag || item.preparationLabel;
            const intakeLabel = item.batchOrRank;
            const photo = item.photoUrl || item.avatarUrl;
            const isShown = !!visibleCards[idx];

            return (
              <article
                key={item.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                data-card-index={idx}
                style={{ transitionDelay: `${(idx % 6) * 90}ms` }}
                className={`group bg-white/95 backdrop-blur-sm rounded-xl border border-white/20 shadow-xl hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-700 ease-out overflow-hidden flex flex-col justify-between h-full ${
                  isShown ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-[0.98]'
                }`}
              >
                <div>
                  <CandidatePhoto src={photo} name={item.authorName} />
                  <div className="p-6">
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-crimson/10 text-brand-crimson">
                        {programLabel}
                      </span>
                      {intakeLabel && (
                        <span className="text-xs font-semibold text-muted">{intakeLabel}</span>
                      )}
                    </div>
                    <h3 className="font-heading text-xl font-extrabold text-ink">
                      {item.authorName || 'GurkhaYouth Trainee'}
                    </h3>
                    <p className="text-muted text-sm sm:text-[15px] leading-relaxed mt-3">
                      “{item.quoteText}”
                    </p>
                  </div>
                </div>
                <div className="px-6 py-3.5 bg-subtle/80 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-muted">
                  <span>GurkhaYouth Alumni</span>
                  <span className="text-[#165B38] font-bold">Verified Selection</span>
                </div>
              </article>
            );
          })}
        </div>

        {/* Show All / Show Less Toggle when > 6 testimonials */}
        {hasMore && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#EAB923] hover:bg-[#d6a718] text-brand-dark font-bold text-sm shadow-lg transition-colors"
            >
              {showAll
                ? 'Show Less'
                : `Show All Success Stories (${testimonials.length})`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
