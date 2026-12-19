import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

interface TeamMember {
  id: number;
  name: string;
  role: string;
  experience: string;
  specialty: string;
}

const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: 'Ex-Sgt. Ram Bahadur Gurung',
    role: 'Chief Physical Instructor',
    experience: '14+ Years Experience',
    specialty: '2.4km run pacing, 25kg doko carry endurance, heaves, and pre-selection conditioning.'
  },
  {
    id: 2,
    name: 'Dipendra Thapa Magar',
    role: 'Academic & Reasoning Lead',
    experience: '9+ Years Experience',
    specialty: 'British Army & SPF English comprehension, arithmetic, IQ/logical reasoning, and mock tests.'
  },
  {
    id: 3,
    name: 'Sub. Maj. (Retd.) Krishna Ale',
    role: 'Board & Interview Mentor',
    experience: '18+ Years Experience',
    specialty: 'Selection Board confidence, command tasks, Nepal Army TO/GTO/IO prep, and document checks.'
  },
  {
    id: 4,
    name: 'Suman Pun Magar',
    role: 'Agility & Endurance Coach',
    experience: '8+ Years Experience',
    specialty: 'SPF agility circuits, sprint intervals, posture correction, and injury-free recovery drills.'
  }
];

export const TeamSection: React.FC = () => {
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);
  const totalPages = 2;
  const visible = page === 0 ? TEAM_MEMBERS.slice(0, 3) : TEAM_MEMBERS.slice(1, 4);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setPage((prev) => (prev + 1) % totalPages);
    }, 5000);
    return () => clearInterval(timer);
  }, [paused, totalPages]);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-white py-20 lg:py-24 border-b border-slate-200/80"
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row matching screenshot */}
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

          <div className="flex items-center gap-8">
            <Link
              to="/about"
              className="inline-flex items-center gap-2.5 text-sm font-bold text-brand-surface hover:text-brand-crimson transition"
            >
              <span className="w-6 h-6 rounded-sm border border-brand-surface/40 flex items-center justify-center text-xs">
                →
              </span>
              <span>About us</span>
            </Link>

            <div className="flex items-center gap-2.5">
              {Array.from({ length: totalPages }).map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Team slide ${idx + 1}`}
                  onClick={() => setPage(idx)}
                  className={`transition-all rounded-full ${
                    page === idx
                      ? 'w-5 h-5 border-2 border-brand-crimson flex items-center justify-center'
                      : 'w-2.5 h-2.5 bg-brand-crimson/40 hover:bg-brand-crimson'
                  }`}
                >
                  {page === idx && <span className="w-2 h-2 rounded-full bg-brand-crimson block" />}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3-Column Dark Blank Photo Cards with Hover Pop-up Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visible.map((member, idx) => (
            <article
              key={member.id}
              data-reveal="fade-up"
              data-delay={idx * 100}
              className="group relative h-[420px] bg-[#24262B] overflow-hidden shadow-md border border-slate-800/40 cursor-pointer"
            >
              {/* Blank Photo Area with subtle watermark ring */}
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none select-none">
                <div className="w-40 h-40 rounded-full border-2 border-dashed border-white/10 flex items-center justify-center">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/25">
                    Photo Coming Soon
                  </span>
                </div>
              </div>

              {/* Hover Pop-up Details Card */}
              <div className="absolute inset-x-4 bottom-4 p-6 rounded-sm bg-white/95 backdrop-blur-sm shadow-2xl border-l-4 border-brand-crimson opacity-0 translate-y-5 scale-95 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-300 ease-out">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-crimson">
                    {member.role}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {member.experience}
                  </span>
                </div>
                <h3 className="font-heading text-xl font-extrabold text-ink leading-snug">
                  {member.name}
                </h3>
                <p className="text-sm text-muted mt-2 leading-relaxed">
                  {member.specialty}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
