import React from 'react';
import { Link } from 'react-router-dom';
import { useCountUp } from '../../hooks/useAnimations';
import type { MediaAsset, Notice, PracticeSetSummary, Program, SiteSettings, Testimonial } from '../../types';
import { NoticeCard, ProgramCard, SectionHeader } from '../ui/SharedCards';

export const CtaStrip: React.FC<{ settings: SiteSettings; onOpenInquiry?: () => void }> = ({ settings }) => {
  const phone = settings.phone || '+977-9841704581';
  return (
    <section className="bg-[#FFFDF5] py-12 lg:py-16">
      <div data-reveal="zoom-in" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href={`tel:${phone.replace(/[^+\d]/g, '')}`}
          aria-label="Call GurkhaYouth to start your training"
          className="block overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
        >
          <img
            src="/logo/banner1.jpeg"
            alt="Call Us To Start Your Training"
            className="w-full h-auto object-cover block"
          />
        </a>
      </div>
    </section>
  );
};

const STRUCTURED_TRACKS: Program[] = [
  {
    id: 101,
    title: 'British Army (Brigade of Gurkhas)',
    slug: 'british-army',
    track: 'BRITISH_ARMY',
    category: 'BRITISH ARMY',
    batchStatus: 'ONGOING',
    shortDescription: 'Complete physical & academic prep covering 2.4km run, 25kg doko carry, heaves, English/Math tests, and Selection Board interviews.',
    fullDescription: '',
    duration: '6 Months',
    feeLabel: 'Full Track',
    thumbnailUrl: '/success/british1.jpg',
    iconName: '/logo/british.jpg',
    featured: true,
    archived: false
  },
  {
    id: 102,
    title: 'Singapore Police Force (Gurkha Contingent)',
    slug: 'singapore-police',
    track: 'SINGAPORE_POLICE',
    category: 'SINGAPORE POLICE FORCE',
    batchStatus: 'ONGOING',
    shortDescription: 'Structured conditioning for SPF agility & endurance tests alongside English comprehension, logical reasoning, and panel interview coaching.',
    fullDescription: '',
    duration: '6 Months',
    feeLabel: 'Full Track',
    thumbnailUrl: '/success/singapore.jpg',
    iconName: '/logo/singapore.png',
    featured: true,
    archived: false
  },
  {
    id: 103,
    title: 'Nepal Army',
    slug: 'nepal-army',
    track: 'NEPAL_ARMY',
    category: 'NEPAL ARMY',
    batchStatus: 'ONGOING',
    shortDescription: 'Dedicated training for Nepal Army physical standards (3.2km run, push-ups, sit-ups, chin-ups), Loksewa IQ/GK written exams, and TO/GTO/IO prep.',
    fullDescription: '',
    duration: '4 Months',
    feeLabel: 'Full Track',
    thumbnailUrl: '/success/nepal1.jpg',
    iconName: '/logo/nepal.png',
    featured: true,
    archived: false
  }
];

export const ProgramsSection: React.FC<{ programs: Program[] }> = ({ programs }) => {
  const cards = STRUCTURED_TRACKS.map((track) => {
    const match = programs.find((p) => p.slug === track.slug || p.track === track.track);
    return match ? { ...track, id: match.id } : track;
  });

  return (
    <section className="bg-subtle py-14 sm:py-20 lg:py-28">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="OUR PROGRAMS" title="We Offer Structured Training" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((p, idx) => (
            <ProgramCard key={p.id} program={p} delay={idx * 120} />
          ))}
        </div>
      </div>
    </section>
  );
};

export const StatsBand: React.FC<{ settings: SiteSettings }> = ({ settings }) => {
  const trainees = useCountUp(settings.statTraineesCount || 1480);
  const selections = useCountUp(settings.statSelectionsCount || 342);

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 overflow-hidden min-h-[420px]">
      <div className="lg:col-span-6 relative bg-brand-dark text-white p-12 sm:p-16 lg:p-20 flex items-center overflow-hidden">
        <img
          data-parallax="0.12"
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
          alt="GurkhaYouth Track"
          className="absolute inset-0 w-full h-[130%] -top-[15%] object-cover opacity-25"
        />
        <div data-reveal="fade-left" className="relative z-10 max-w-lg space-y-5">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">GURKHAYOUTH TRAINING CENTER</div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight">
            Best Pre-Recruitment Preparation in Nepal
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Every trainee receives measurable weekly progress tracking across 2.4km run timings, 25kg doko carry endurance, written Mathematics &amp; English mock scores, and board interview readiness.
          </p>
        </div>
      </div>

      <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2">
        <div ref={trainees.ref} data-reveal="fade-up" className="bg-brand-crimson text-white p-12 sm:p-16 flex flex-col justify-center items-center text-center">
          <div className="font-heading text-6xl sm:text-7xl font-black">{trainees.value.toLocaleString()}+</div>
          <div className="text-sm font-bold uppercase tracking-[0.18em] mt-4 text-white/95">{settings.statTraineesLabel || 'Trainees Trained'}</div>
        </div>
        <div ref={selections.ref} data-reveal="fade-up" data-delay={150} className="bg-brand-surface text-white p-12 sm:p-16 flex flex-col justify-center items-center text-center">
          <div className="font-heading text-6xl sm:text-7xl font-black text-brand-accent">{selections.value.toLocaleString()}+</div>
          <div className="text-sm font-bold uppercase tracking-[0.18em] mt-4 text-slate-300">{settings.statSelectionsLabel || 'Final Selections'}</div>
        </div>
      </div>
    </section>
  );
};

export const PracticeCallout: React.FC<{ latestPracticeSet?: PracticeSetSummary }> = ({ latestPracticeSet }) => {
  if (!latestPracticeSet) return null;
  return (
    <section className="bg-white py-16 border-b border-slate-200">
      <div data-reveal="fade-up" className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded bg-subtle border-l-4 border-brand-crimson p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase">
              <span className="px-3 py-1 rounded-sm bg-brand-crimson text-white">Week {latestPracticeSet.weekNumber}</span>
              <span className="px-3 py-1 rounded-sm bg-brand-surface text-white">{latestPracticeSet.track.replace('_', ' ')}</span>
              <span className="text-muted text-sm">⏱ {latestPracticeSet.durationMinutes} Minutes</span>
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink">{latestPracticeSet.title}</h2>
            <p className="text-sm sm:text-base text-muted">{latestPracticeSet.description}</p>
          </div>
          <Link
            to={`/practice/${latestPracticeSet.slug}`}
            className="shrink-0 inline-flex items-center px-7 py-4 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-sm font-bold uppercase tracking-wider shadow transition transform hover:-translate-y-0.5"
          >
            Start Practice Now →
          </Link>
        </div>
      </div>
    </section>
  );
};

export const GalleryGrid: React.FC<{ items: MediaAsset[]; onSelect: (item: { src: string; caption: string }) => void }> = ({ items, onSelect }) => (
  <section className="bg-white w-full overflow-hidden pt-14 sm:pt-20 lg:pt-24">
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="OUR TRAINING GROUND" title="Latest Gallery & Batches" />
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 w-full">
      {items.slice(0, 6).map((item, idx) => (
        <button
          key={item.id}
          type="button"
          data-reveal="zoom-in"
          data-delay={(idx % 3) * 80}
          onClick={() => onSelect({ src: item.fileUrl, caption: `${item.captionTitle || item.title} — ${item.locationOrBatch || ''}` })}
          className="group relative w-full h-[240px] sm:h-[280px] lg:h-[340px] xl:h-[380px] overflow-hidden text-left bg-brand-dark focus:outline-none"
        >
          <img
            src={item.fileUrl}
            alt={item.title}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-500 block"
          />
          {/* Subtle bottom gradient + hover full dark overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent group-hover:bg-[#0D1B3E]/75 transition duration-300" />

          {/* Centered Circular Expand Button on Hover */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 pointer-events-none">
            <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#F7BC2A] text-white flex items-center justify-center shadow-xl">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="15 3 21 3 21 9" />
                <polyline points="9 21 3 21 3 15" />
                <line x1="21" y1="3" x2="14" y2="10" />
                <line x1="3" y1="21" x2="10" y2="14" />
              </svg>
            </span>
          </div>

          {/* Bottom-Left Category & Title */}
          <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 lg:p-8 text-white">
            <div className="text-xs sm:text-sm font-medium text-white/90">
              {item.categoryLabel || 'Training Ground'}
            </div>
            <h3 className="font-heading font-bold text-lg sm:text-xl lg:text-2xl leading-snug mt-0.5">
              {item.captionTitle || item.title}
            </h3>
          </div>
        </button>
      ))}
    </div>
  </section>
);

export const TestimonialsSlider: React.FC<{ testimonials: Testimonial[] }> = ({ testimonials }) => {
  const [idx, setIdx] = React.useState(0);

  React.useEffect(() => {
    if (testimonials.length <= 1) return;
    const t = window.setInterval(() => setIdx((i) => (i + 1) % testimonials.length), 6500);
    return () => window.clearInterval(t);
  }, [testimonials.length]);

  return (
    <section className="bg-brand-surface text-white py-20 lg:py-28 overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="CANDIDATE VOICES" title="Read Testimonials" light />
        <div className="overflow-hidden">
          <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${idx * 100}%)` }}>
            {testimonials.map((t) => (
              <div key={t.id} className="w-full shrink-0 px-2 sm:px-8">
                <div className="bg-white/5 border border-white/10 rounded p-10 sm:p-12 text-center max-w-3xl mx-auto">
                  <img
                    src={t.avatarUrl || 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'}
                    alt={t.authorName || 'Candidate'}
                    className="w-24 h-24 rounded-full object-cover mx-auto border-4 border-brand-crimson shadow-lg mb-6"
                  />
                  <p className="text-lg sm:text-xl lg:text-2xl text-slate-100 leading-relaxed italic">“{t.quoteText}”</p>
                  <div className="mt-6 font-heading font-bold text-white text-lg sm:text-xl">{t.authorName || 'GurkhaYouth Trainee'}</div>
                  <div className="text-sm font-bold uppercase tracking-wider text-brand-accent mt-1">{t.roleOrSelectionTag || t.preparationLabel}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        {testimonials.length > 1 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            <button type="button" onClick={() => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length)} className="w-11 h-11 rounded-sm bg-white/10 hover:bg-brand-crimson text-white font-bold text-lg transition">←</button>
            <button type="button" onClick={() => setIdx((i) => (i + 1) % testimonials.length)} className="w-11 h-11 rounded-sm bg-white/10 hover:bg-brand-crimson text-white font-bold text-lg transition">→</button>
          </div>
        )}
      </div>
    </section>
  );
};

export const NoticesSection: React.FC<{ notices: Notice[] }> = ({ notices }) => (
  <section className="bg-subtle py-20 lg:py-28">
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader eyebrow="OUR NOTICES" title="Latest Recruitment & Exam Updates" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {notices.slice(0, 3).map((n, idx) => (
          <NoticeCard key={n.id} notice={n} delay={idx * 120} />
        ))}
      </div>
    </div>
  </section>
);
