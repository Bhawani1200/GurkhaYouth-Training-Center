import React, { useEffect, useRef, useState } from 'react';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  photoUrl?: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: 'Ex-Sgt. Ram Bahadur Gurung',
    role: 'Chief Physical Instructor',
    experience: '14+ Years Experience',
    specialty: '2.4km run pacing, 25kg doko carry endurance, heaves, and pre-selection conditioning.',
    photoUrl: '/team/team1.jpg'
  },
  {
    id: 2,
    name: 'Dipendra Thapa Magar',
    role: 'Academic & Reasoning Lead',
    experience: '9+ Years Experience',
    specialty: 'British Army & SPF English comprehension, arithmetic, IQ/logical reasoning, and mock tests.',
    photoUrl: '/team/team2.jpg'
  },
  {
    id: 3,
    name: 'Sub. Maj. (Retd.) Krishna Ale',
    role: 'Board & Interview Mentor',
    experience: '18+ Years Experience',
    specialty: 'Selection Board confidence, command tasks, Nepal Army TO/GTO/IO prep, and document checks.',
    photoUrl: '/team/team3.jpg'
  },
  {
    id: 4,
    name: 'Suman Pun Magar',
    role: 'Agility & Endurance Coach',
    experience: '8+ Years Experience',
    specialty: 'SPF agility circuits, sprint intervals, posture correction, and injury-free recovery drills.'
  },
  {
    id: 5,
    name: 'Bikram Limbu',
    role: 'Pre-Medical & Documentation Advisor',
    experience: '10+ Years Experience',
    specialty: 'BMI & eyesight readiness, dental/ear screening guidance, and official registration document checks.'
  }
];

export const TeamSection: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [perView, setPerView] = useState(3);
  const dragStartX = useRef<number | null>(null);

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 768) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    updatePerView();
    window.addEventListener('resize', updatePerView);
    return () => window.removeEventListener('resize', updatePerView);
  }, []);

  const maxIndex = Math.max(0, TEAM_MEMBERS.length - perView);
  const safeIndex = Math.min(index, maxIndex);

  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, maxIndex]);

  const handlePrev = () => setIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  const handleNext = () => setIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const onPointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const diff = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(diff) > 45) {
      if (diff < 0) handleNext();
      else handlePrev();
    }
  };

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-white py-14 sm:py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div data-reveal="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] italic flex items-center gap-2">
              <span className="text-brand-crimson">GURKHAYOUTH</span>
              <span className="text-brand-surface">OUR TEAM</span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-brand-surface mt-2">
              MEET OUR DEDICATED TEAM
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            {Array.from({ length: maxIndex + 1 }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Team slide ${idx + 1}`}
                  onClick={() => setIndex(idx)}
                  className={`transition-all rounded-full ${
                    safeIndex === idx
                      ? 'w-5 h-5 border-2 border-brand-crimson flex items-center justify-center'
                      : 'w-2.5 h-2.5 bg-brand-crimson/40 hover:bg-brand-crimson'
                  }`}
                >
                  {safeIndex === idx && <span className="w-2 h-2 rounded-full bg-brand-crimson block" />}
                </button>
              ))}
          </div>
        </div>

        {/* Slidable 3-Card Carousel with Drag/Swipe + Prev/Next Controls */}
        <div
          className="relative overflow-hidden select-none touch-pan-y"
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
        >
          {maxIndex > 0 && (
            <>
              <button
                type="button"
                aria-label="Previous team member"
                onClick={handlePrev}
                className="hidden sm:flex absolute left-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-brand-crimson text-white items-center justify-center text-xl shadow-lg transition-colors"
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next team member"
                onClick={handleNext}
                className="hidden sm:flex absolute right-2 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-brand-crimson text-white items-center justify-center text-xl shadow-lg transition-colors"
              >
                ›
              </button>
            </>
          )}
          <div
            className="flex transition-transform duration-700 ease-out cursor-grab active:cursor-grabbing"
            style={{ transform: `translateX(-${safeIndex * (100 / perView)}%)` }}
          >
            {TEAM_MEMBERS.map((member) => (
              <div
                key={member.id}
                className="shrink-0 px-3.5"
                style={{ width: `${100 / perView}%` }}
              >
                <article className="group relative h-[380px] sm:h-[420px] lg:h-[480px] bg-[#24262B] overflow-hidden shadow-md border border-slate-800/40 cursor-pointer">
                  {member.photoUrl ? (
                    <img
                      src={member.photoUrl}
                      alt={member.name}
                      className="w-full h-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                      <div className="w-36 h-36 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center">
                        <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/25">
                          Photo Coming Soon
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Hover Pop-up Details Card */}
                  <div className="absolute inset-x-4 bottom-4 p-5 rounded-sm bg-white/95 backdrop-blur-sm shadow-2xl border-l-4 border-brand-crimson opacity-0 translate-y-5 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-300 ease-out">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-crimson">
                        {member.role}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-500">
                        {member.experience}
                      </span>
                    </div>
                    <h3 className="font-heading text-lg font-extrabold text-ink leading-snug">
                      {member.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted mt-2 leading-relaxed">
                      {member.specialty}
                    </p>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
