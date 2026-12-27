import React, { useEffect, useState } from 'react';
import { publicApi } from '../../services/api';
import type { Testimonial } from '../../types';

const INITIAL_VISIBLE = 6;

function getInitials(name?: string): string {
  if (!name) return 'GY';
  const parts = name.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() || '')
    .join('') || 'GY';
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

export const TestimonialsSection: React.FC<{ initialTestimonials?: Testimonial[] }> = ({
  initialTestimonials = []
}) => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>(initialTestimonials);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    publicApi
      .getTestimonials()
      .then((list) => {
        if (Array.isArray(list)) {
          setTestimonials(list);
        }
      })
      .catch(() => {
        // Keep initialTestimonials fallback if offline
      });
  }, []);

  const visibleItems = showAll ? testimonials : testimonials.slice(0, INITIAL_VISIBLE);
  const hasMore = testimonials.length > INITIAL_VISIBLE;

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="bg-brand-surface/5 py-16 sm:py-20 lg:py-24 border-t border-slate-200/70">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-reveal="fade-up" className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson mb-2">
            SUCCESS STORIES & CANDIDATE VOICES
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-ink leading-tight">
            Selected Recruits Who Trained With Us
          </h2>
          <p className="text-muted text-sm sm:text-base mt-3">
            Real stories from trainees who built their physical stamina, written accuracy, and interview confidence at GurkhaYouth.
          </p>
        </div>

        {/* Auto-Expanding Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleItems.map((item) => {
            const programLabel = item.selectedProgram || item.roleOrSelectionTag || item.preparationLabel;
            const photo = item.photoUrl || item.avatarUrl;
            return (
              <article
                key={item.id}
                className="group bg-white rounded-xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <CandidatePhoto src={photo} name={item.authorName} />
                  <div className="p-6">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-brand-crimson/10 text-brand-crimson mb-3">
                      {programLabel}
                    </span>
                    <h3 className="font-heading text-xl font-extrabold text-ink">
                      {item.authorName || 'GurkhaYouth Trainee'}
                    </h3>
                    <p className="text-muted text-sm sm:text-[15px] leading-relaxed mt-3">
                      “{item.quoteText}”
                    </p>
                  </div>
                </div>
                <div className="px-6 py-3.5 bg-subtle/60 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-muted">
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
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#165B38] hover:bg-[#11472c] text-white font-semibold text-sm shadow-sm transition-colors"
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
