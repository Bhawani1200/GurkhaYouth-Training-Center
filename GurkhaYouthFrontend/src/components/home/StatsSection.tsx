import React, { useState } from 'react';
import { useCountUp } from '../../hooks/useAnimations';
import type { SiteSettings } from '../../types';

interface StatsSectionProps {
  settings: SiteSettings;
  onOpenVideo: (url: string) => void;
}

const TABS = [
  {
    id: 'mission',
    label: 'Our Mission',
    tagline: 'Turning determination into real readiness.',
    content:
      'We prepare young Nepali men aged 18–21 for the British Army and Singapore Police Force through responsible daily conditioning, focused academic coaching, and authentic interview guidance.',
    points: [
      'Safe, structured daily physical routines',
      'Weekly English, Mathematics & reasoning mock tests',
      'Honest one-on-one interview & personality coaching'
    ]
  },
  {
    id: 'vision',
    label: 'Our Vision',
    tagline: 'Succeeding on the selection ground on merit alone.',
    content:
      'We envision dedicated youth from every corner of Nepal stepping forward with measurable fitness, strong character, and calm confidence—guided transparently without false promises.',
    points: [
      'Measurable weekly progress over guesswork',
      'Character, teamwork, and everyday leadership',
      'A trusted, transparent standard for pre-recruitment prep'
    ]
  },
  {
    id: 'value',
    label: 'Our Values',
    tagline: 'Discipline, honesty, and care in every session.',
    content:
      'Official British Army and Singapore Police Force recruitment is strictly free, fair, and transparent. Our role is simply to train you responsibly and back your hard work with real mentorship.',
    points: [
      '100% Transparency — zero shortcuts or false guarantees',
      'Responsible Coaching — balanced training that protects your health',
      'Daily Accountability — consistency on the ground and in class'
    ]
  }
] as const;

const PILLARS = [
  {
    title: 'Mentors Who Walked the Path',
    desc: 'Guided by experienced ex-servicemen and academic teachers who know the real standards of selection.',
    bg: 'bg-[#F5F6F8] text-ink',
    descCls: 'text-muted',
    icon: '🎖️'
  },
  {
    title: 'Responsible Daily Training',
    desc: 'Structured daily fitness, endurance building, and routines led with care, safety, and steady progression.',
    bg: 'bg-[#F7BC2A] text-ink',
    descCls: 'text-ink/80',
    icon: '🏋️'
  },
  {
    title: 'Guided Every Step',
    desc: 'Weekly mock tests, pre-medical awareness, and personal mentorship from day one to selection day.',
    bg: 'bg-brand-dark text-white',
    descCls: 'text-slate-300',
    icon: '🛡️'
  }
];


export const StatsSection: React.FC<StatsSectionProps> = ({ settings, onOpenVideo }) => {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision' | 'value'>('mission');
  const years = useCountUp(5);
  const trainees = useCountUp(1000);
  const instructors = useCountUp(3);
  const selections = useCountUp(7);

  const currentTab = TABS.find((t) => t.id === activeTab) || TABS[0];

  return (
    <section className="bg-white pt-10">
      {/* Top 3-Column Feature Strip */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div data-reveal="fade-up" className="grid grid-cols-1 md:grid-cols-3 shadow-sm">
          {PILLARS.map((item) => (
            <div key={item.title} className={`${item.bg} p-6 sm:p-8 lg:p-12 min-h-[150px] lg:min-h-[190px] flex items-start gap-4 sm:gap-6`}>
              <div className="text-3xl sm:text-4xl lg:text-5xl shrink-0">{item.icon}</div>
              <div>
                <h3 className="font-heading text-lg sm:text-xl lg:text-2xl font-extrabold leading-snug">{item.title}</h3>
                <p className={`text-sm sm:text-base mt-2 leading-relaxed ${item.descCls}`}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Middle Split: Left Photo + Center Play Button | Right Mission/Vision/Value Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div data-reveal="fade-left" className="lg:col-span-6 relative h-[280px] sm:h-[380px] lg:h-auto lg:min-h-[500px]">
            <img
              src="/images/field.jpg"
              alt="GurkhaYouth Training"
              className="w-full h-full object-cover object-center block"
            />
            <button
              type="button"
              onClick={() => onOpenVideo(settings.aboutVideoUrl || 'https://www.youtube.com/embed/dQw4w9WgXcQ')}
              aria-label="Watch training overview"
              className="flex absolute -bottom-7 left-1/2 -translate-x-1/2 lg:left-auto lg:bottom-auto lg:top-1/2 lg:-right-9 lg:translate-x-0 lg:-translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 lg:w-[72px] lg:h-[72px] rounded-full bg-[#FF0000] hover:bg-[#CC0000] text-white items-center justify-center shadow-xl z-20 transition-colors animate-yt-waves"
            >
              <svg className="w-6 h-6 lg:w-7 lg:h-7 ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
          </div>

          <div data-reveal="fade-right" className="lg:col-span-6 pt-12 pb-8 sm:py-12 lg:py-16 lg:pl-16 flex flex-col justify-center">
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#D99B00]">
              WELCOME TO GURKHAYOUTH
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink leading-tight mt-2">
              Best Pre-Recruitment Preparation in Nepal
            </h2>
            <p className="text-sm sm:text-base text-muted mt-4 leading-relaxed">
              Every trainee receives measurable weekly progress tracking across physical endurance, written Mathematics &amp; English mock scores, and board interview readiness.
            </p>

            {/* Mission / Vision / Value Tabs */}
            <div className="grid grid-cols-3 gap-2.5 mt-7">
              {TABS.map((tab) => {
                const isActive = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-3 px-3 rounded-sm text-xs sm:text-sm font-bold transition border ${isActive
                      ? 'bg-[#F7BC2A] text-white border-[#F7BC2A] shadow-sm'
                      : 'bg-white text-ink border-slate-200 hover:border-[#F7BC2A]'
                      }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 bg-[#F7F8FA] border border-slate-200/80 p-6 rounded-sm text-sm sm:text-base text-muted leading-relaxed min-h-[140px]">
              {currentTab.content}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 50/50 4-Counter Stats Band */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-6 bg-brand-crimson text-white py-8 sm:py-10 px-4 sm:px-12 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-end gap-6 sm:gap-10 lg:gap-16">
          <div ref={years.ref} className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white">{years.value}+</span>
            <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white/95 leading-tight">
              YEARS OF<br />EXPERIENCE
            </span>
          </div>
          <div ref={trainees.ref} className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white">{trainees.value.toLocaleString()}+</span>
            <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white/95 leading-tight">
              TRAINEES<br />TRAINED
            </span>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#165B38] text-white py-8 sm:py-10 px-4 sm:px-12 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-6 sm:gap-10 lg:gap-16">
          <div ref={instructors.ref} className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white">{instructors.value}+</span>
            <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white/95 leading-tight">
              EXPERT<br />INSTRUCTORS
            </span>
          </div>
          <div ref={selections.ref} className="flex items-center justify-center gap-3 sm:gap-4">
            <span className="font-heading text-3xl sm:text-4xl lg:text-5xl font-black text-white">{selections.value.toLocaleString()}+</span>
            <span className="text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white/95 leading-tight">
              SUCCESS<br />STORIES
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
