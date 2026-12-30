import React from 'react';
import { Link } from 'react-router-dom';
import { publicApi } from '../../services/api';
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

const HOME_GALLERY_SECTIONS = ['Drill', 'Education', 'Test', 'Entertainment', 'Hike', 'Conditioning'] as const;

export const GalleryGrid: React.FC<{ items: MediaAsset[]; onSelect: (item: { src: string; caption: string }) => void }> = ({ items, onSelect }) => {
  if (!items || items.length === 0) return null;

  const sectionTiles = HOME_GALLERY_SECTIONS.map((sec, idx) => {
    const matched = items.find(
      (i) => (i.category || i.categoryLabel || '').toLowerCase() === sec.toLowerCase()
    );
    return {
      sectionName: sec,
      item: matched || items[idx % items.length]
    };
  });

  return (
    <section className="bg-white w-full overflow-hidden pt-14 sm:pt-20 lg:pt-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="OUR TRAINING GROUND" title="Life & Training at GurkhaYouth" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 w-full">
        {sectionTiles.map(({ sectionName, item }, idx) => {
          const imgSrc = (item as any).imageUrl || item.fileUrl;
          return (
            <button
              key={`${sectionName}-${item.id}`}
              type="button"
              data-reveal="zoom-in"
              data-delay={(idx % 3) * 80}
              onClick={() => onSelect({ src: imgSrc, caption: sectionName })}
              className="group relative w-full h-[240px] sm:h-[280px] lg:h-[340px] xl:h-[380px] overflow-hidden shrink-0 text-left bg-brand-dark focus:outline-none"
            >
              <img
                src={imgSrc}
                alt={sectionName}
                className="w-full h-full object-cover object-top group-hover:scale-105 transition duration-500 block"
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

              {/* Bottom-Left Big Section Heading */}
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 lg:p-8 text-white">
                <h3 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl uppercase tracking-wide leading-none drop-shadow-sm">
                  {sectionName}
                </h3>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};

const FeedbackKhukuri: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 140 100"
    className={`pointer-events-none select-none ${className}`}
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M18 16 C34 40, 56 62, 88 74 L96 86 L86 90 L70 76 C42 64, 22 42, 10 22 Z"
      stroke="#EAB923"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <path d="M88 74 L104 86" stroke="#EAB923" strokeWidth="2" strokeLinecap="round" />
    <path
      d="M48 22 C76 14, 106 28, 128 58 L118 66 C96 40, 72 30, 48 32 Z"
      fill="#EAB923"
    />
    <path d="M118 60 L132 80 L124 85 L110 65 Z" fill="#EAB923" />
  </svg>
);

const DEFAULT_STUDENT_FEEDBACKS: Testimonial[] = [
  {
    id: 901,
    authorName: 'Prakash Gurung',
    roleOrSelectionTag: 'Selected — British Army',
    quoteText:
      'When I joined, my 2.4km timing was over 10 minutes and I struggled with the 25kg doko climb. Daily morning hill runs and strict pacing here helped me pass comfortably.',
    avatarUrl: '/success/british1.jpg',
    preparationLabel: 'BRITISH ARMY PREPARATION',
    rating: 5,
    displayOrder: 1,
    active: true
  },
  {
    id: 902,
    authorName: 'Sudesh Rai',
    roleOrSelectionTag: 'Selected — Singapore Police',
    quoteText:
      'I used to lose marks in English comprehension and logical reasoning. Our instructors broke down every topic step by step and reviewed my weekly mock papers in person.',
    avatarUrl: '/success/singapore.jpg',
    preparationLabel: 'SINGAPORE POLICE PREPARATION',
    rating: 5,
    displayOrder: 2,
    active: true
  },
  {
    id: 903,
    authorName: 'Bishal Thapa Magar',
    roleOrSelectionTag: 'Selected — British Army',
    quoteText:
      'Living in the hostel taught me proper sleep, nutrition, and discipline. Practicing mock interviews with retired Gurkha mentors removed my hesitation in front of the board.',
    avatarUrl: '/success/british.jpg',
    preparationLabel: 'BRITISH ARMY PREPARATION',
    rating: 5,
    displayOrder: 3,
    active: true
  },
  {
    id: 904,
    authorName: 'Nabin Limbu',
    roleOrSelectionTag: 'Selected — Singapore Police',
    quoteText:
      'They spotted my flat-foot posture and breathing issue during the first week and gave me corrective drills. That early attention saved me during final physicals.',
    avatarUrl: '/success/sinpgaore1.jpg',
    preparationLabel: 'SINGAPORE POLICE PREPARATION',
    rating: 5,
    displayOrder: 4,
    active: true
  },
  {
    id: 905,
    authorName: 'Roshan Pun',
    roleOrSelectionTag: 'Selected — Nepal Army',
    quoteText:
      'Coming from a village school, I was nervous about the written IQ and GK test. Regular evening doubt-clearing classes at the center gave me the confidence to clear every stage.',
    avatarUrl: '/success/nepal1.jpg',
    preparationLabel: 'NEPAL ARMY PREPARATION',
    rating: 5,
    displayOrder: 5,
    active: true
  },
  {
    id: 906,
    authorName: 'Sujan Tamang',
    roleOrSelectionTag: 'Selected — British Army',
    quoteText:
      'What helped me most was honest feedback—no false promises. Every Saturday test showed exactly where I stood in heaves, sit-ups, and math so I could improve week by week.',
    avatarUrl: '/team/team1.jpg',
    preparationLabel: 'BRITISH ARMY PREPARATION',
    rating: 5,
    displayOrder: 6,
    active: true
  },
  {
    id: 907,
    authorName: 'Aashish Gharti',
    roleOrSelectionTag: 'Selected — Singapore Police',
    quoteText:
      'Before joining GurkhaYouth, I could barely do 6 clean heaves. Consistent strength circuits, proper technique coaching, and supportive batchmates pushed me past 15.',
    avatarUrl: '/team/team2.jpg',
    preparationLabel: 'SINGAPORE POLICE PREPARATION',
    rating: 5,
    displayOrder: 7,
    active: true
  }
];

export const TestimonialsSlider: React.FC<{
  testimonials: Testimonial[];
  backgroundImageUrl?: string;
}> = ({ testimonials, backgroundImageUrl = '/images/footee.jpeg' }) => {
  const [liveTestimonials, setLiveTestimonials] = React.useState<Testimonial[]>(testimonials);
  const [slideIndex, setSlideIndex] = React.useState(0);
  const [animateTransition, setAnimateTransition] = React.useState(true);
  const [paused, setPaused] = React.useState(false);

  React.useEffect(() => {
    setLiveTestimonials(testimonials);
  }, [testimonials]);

  React.useEffect(() => {
    publicApi
      .getTestimonials()
      .then((list) => {
        if (Array.isArray(list) && list.length > 0) {
          setLiveTestimonials(list);
        }
      })
      .catch(() => {});
  }, []);

  const items: Testimonial[] =
    liveTestimonials.length > 0
      ? liveTestimonials.length >= 2
        ? liveTestimonials
        : [
            ...liveTestimonials,
            ...DEFAULT_STUDENT_FEEDBACKS.filter(
              (fb) => !liveTestimonials.some((t) => t.authorName === fb.authorName)
            ).slice(0, 1)
          ]
      : DEFAULT_STUDENT_FEEDBACKS;

  // Build 7 overlapping pairs so every person appears smoothly from right to left
  const pairs: Array<[Testimonial, Testimonial]> = items.map((item, i) => [
    item,
    items[(i + 1) % items.length]
  ]);
  const slides = [...pairs, pairs[0]];

  React.useEffect(() => {
    if (paused || pairs.length <= 1) return;
    const timer = window.setInterval(() => {
      setAnimateTransition(true);
      setSlideIndex((prev) => prev + 1);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, pairs.length]);

  const handleTransitionEnd = () => {
    if (slideIndex >= pairs.length) {
      setAnimateTransition(false);
      setSlideIndex(0);
    }
  };

  const activeDot = slideIndex % pairs.length;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-[#222325] text-white py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Fixed-Background Parallax Layer (Zero Extra Height) */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {backgroundImageUrl && (
          <div
            className="w-full h-full bg-cover bg-center md:bg-fixed"
            style={{ backgroundImage: `url("${backgroundImageUrl}")` }}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#222325]/80 via-[#222325]/75 to-[#222325]/85" />
      </div>

      {/* Decorative Golden Khukuri Accents */}
      <FeedbackKhukuri className="hidden md:block absolute top-10 left-[8%] w-40 opacity-75" />
      <FeedbackKhukuri className="hidden md:block absolute bottom-10 right-[8%] w-24 opacity-75" />

      <div className="relative z-10 max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div data-reveal="fade-up" className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <div className="text-xs font-bold uppercase tracking-[0.2em] italic flex items-center justify-center gap-2">
            <span className="text-[#EAB923]">STUDENTS</span>
            <span className="text-white/90">FEEDBACKS</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-[2.75rem] font-black uppercase tracking-tight text-white leading-[1.12] mt-2">
            WHAT SATISFIED<br />STUDENTS ARE SAYING
          </h2>
        </div>

        {/* Continuous Right-to-Left Auto-Sliding Showcase */}
        <div className="relative overflow-hidden">
          {/* Prev / Next Navigation Arrows */}
          {pairs.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => {
                  setAnimateTransition(true);
                  setSlideIndex((prev) => (prev <= 0 ? pairs.length - 1 : prev - 1));
                }}
                className="hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 hover:bg-[#EAB923] text-white hover:text-[#222325] items-center justify-center backdrop-blur-sm border border-white/15 transition-all duration-300 shadow-lg"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => {
                  setAnimateTransition(true);
                  setSlideIndex((prev) => prev + 1);
                }}
                className="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/50 hover:bg-[#EAB923] text-white hover:text-[#222325] items-center justify-center backdrop-blur-sm border border-white/15 transition-all duration-300 shadow-lg"
              >
                ›
              </button>
            </>
          )}

          <div
            onTransitionEnd={handleTransitionEnd}
            className={`flex ${
              animateTransition
                ? 'transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]'
                : ''
            }`}
            style={{ transform: `translateX(-${slideIndex * 100}%)` }}
          >
            {slides.map(([left, right], pairIdx) => {
              const isCurrent = pairIdx === slideIndex;
              return (
                <div key={`${left.id}-${right.id}-${pairIdx}`} className="w-full shrink-0 px-1">
                  <div className="flex flex-col md:flex-row items-stretch justify-center gap-6 lg:gap-8">
                    {/* Left Student Portrait (Fixed Frame + Smooth Scale Reveal) */}
                    <div
                      className={`w-full sm:w-4/5 mx-auto md:mx-0 md:w-[250px] lg:w-[290px] h-[340px] sm:h-[380px] lg:h-[420px] shrink-0 overflow-hidden shadow-2xl bg-black/40 group rounded-sm transition-all duration-700 ${
                        isCurrent ? 'opacity-100 scale-100' : 'opacity-70 scale-95'
                      }`}
                    >
                      {(left.photoUrl || left.avatarUrl) ? (
                        <img
                          src={left.photoUrl || left.avatarUrl}
                          alt={left.authorName || 'Student'}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#165B38] flex items-center justify-center font-heading text-4xl font-bold text-white">
                          {(left.authorName || 'GY').slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>

                    {/* Center White Dual-Quote Card (Fixed Layout for Words, Name & Intake) */}
                    <div
                      className={`w-full md:flex-1 max-w-2xl bg-white text-ink shadow-2xl rounded-sm p-7 sm:p-9 lg:p-10 grid grid-cols-1 sm:grid-cols-2 gap-7 sm:gap-8 transition-all duration-700 ${
                        isCurrent ? 'opacity-100 translate-y-0' : 'opacity-75 translate-y-2'
                      }`}
                    >
                      {[left, right].map((t, colIdx) => {
                        const programLabel =
                          t.selectedProgram || t.preparationLabel || 'GurkhaYouth Trainee';
                        const intakeLabel =
                          t.batchOrRank ||
                          (t.roleOrSelectionTag && t.roleOrSelectionTag !== programLabel
                            ? t.roleOrSelectionTag
                            : '');

                        return (
                          <div
                            key={`${t.id}-${colIdx}`}
                            className={`flex flex-col justify-between h-full ${
                              colIdx === 0
                                ? 'sm:border-r sm:border-slate-200 sm:pr-7 pb-6 sm:pb-0 border-b sm:border-b-0 border-slate-200'
                                : ''
                            }`}
                          >
                            {/* 1. Words Spoken */}
                            <div>
                              <div className="text-3xl font-serif text-[#2B666B] leading-none mb-3 select-none">
                                ❞
                              </div>
                              <p className="text-base sm:text-[17px] text-slate-600 leading-relaxed line-clamp-6">
                                {t.quoteText}
                              </p>
                            </div>

                            {/* 2. Fixed Bottom Block: Name + Program + Intake */}
                            <div className="mt-6 pt-4 border-t border-slate-100 space-y-1.5">
                              <h3 className="font-heading text-lg sm:text-xl font-extrabold text-[#0F172A] leading-tight">
                                {t.authorName || 'GurkhaYouth Trainee'}
                              </h3>
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide bg-[#EAB923]/20 text-[#9A6F00]">
                                  {programLabel}
                                </span>
                                {intakeLabel && (
                                  <span className="text-xs sm:text-sm font-medium text-slate-500">
                                    {intakeLabel}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Right Student Portrait (Fixed Frame + Smooth Scale Reveal) */}
                    <div
                      className={`w-full sm:w-4/5 mx-auto md:mx-0 md:w-[250px] lg:w-[290px] h-[340px] sm:h-[380px] lg:h-[420px] shrink-0 overflow-hidden shadow-2xl bg-black/40 group rounded-sm transition-all duration-700 ${
                        isCurrent ? 'opacity-100 scale-100' : 'opacity-70 scale-95'
                      }`}
                    >
                      {(right.photoUrl || right.avatarUrl) ? (
                        <img
                          src={right.photoUrl || right.avatarUrl}
                          alt={right.authorName || 'Student'}
                          className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full bg-[#165B38] flex items-center justify-center font-heading text-4xl font-bold text-white">
                          {(right.authorName || 'GY').slice(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Pagination Dots */}
        {pairs.length > 1 && (
          <div className="flex items-center justify-center gap-2.5 mt-9">
            {pairs.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                aria-label={`Feedback slide ${dotIdx + 1}`}
                onClick={() => {
                  setAnimateTransition(true);
                  setSlideIndex(dotIdx);
                }}
                className={`transition-all rounded-full ${
                  activeDot === dotIdx
                    ? 'w-5 h-5 border-2 border-[#EAB923] flex items-center justify-center'
                    : 'w-2 h-2 bg-[#EAB923]/60 hover:bg-[#EAB923]'
                }`}
              >
                {activeDot === dotIdx && <span className="w-2 h-2 rounded-full bg-[#EAB923] block" />}
              </button>
            ))}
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
