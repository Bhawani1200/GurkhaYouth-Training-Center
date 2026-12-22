import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Notice } from '../../types';
import { NoticeCard } from '../ui/SharedCards';

type ForceKey = 'BRITISH_ARMY' | 'SINGAPORE_POLICE' | 'NEPAL_ARMY';

interface ForceInfo {
  id: ForceKey;
  name: string;
  subtitle: string;
  badgeColor: string;
  age: string;
  education: string;
  height: string;
  stages: string[];
  note: string;
}

const FORCES: ForceInfo[] = [
  {
    id: 'BRITISH_ARMY',
    name: 'British Army (Brigade of Gurkhas)',
    subtitle: 'Annual Recruit Intake — Nepal',
    badgeColor: 'bg-brand-crimson text-white',
    age: '18 – 21 years (strictly as per intake cut-off date)',
    education: 'Minimum SEE / SLC with required English & Math grades',
    height: 'Minimum 158 cm (healthy BMI & clean medical)',
    stages: [
      'Regional Registration & Original Document Check',
      'Regional Selection (Heaves, 800m/2.4km Run, English & Math, Medical)',
      'Central Selection Pokhara (25kg Uphill Doko Race, 2.4km Run, Written Exam)',
      'Full Medical Screening & Final Selection Board Interview'
    ],
    note: 'Official British Army recruitment is 100% free, fair, and transparent.'
  },
  {
    id: 'SINGAPORE_POLICE',
    name: 'Singapore Police Force (Gurkha Contingent)',
    subtitle: 'SPF GC Recruitment Track',
    badgeColor: 'bg-[#1D4ED8] text-white',
    age: '18 – 21 years',
    education: 'Minimum SEE / +2 with strong English & logical aptitude',
    height: 'Strict height, BMI, unaided eyesight & normal color vision',
    stages: [
      'Initial Registration & Document Verification',
      'Physical Fitness Test (Running, Pull-ups/Heaves, Stamina)',
      'Written English, Mathematics & IQ / Aptitude Assessment',
      'Comprehensive Medical Check & Final Interview Board'
    ],
    note: 'Selection is strictly merit-based; never pay any agent or broker.'
  },
  {
    id: 'NEPAL_ARMY',
    name: 'Nepal Army (Sainya & Officer Cadet)',
    subtitle: 'National Defense Recruitment',
    badgeColor: 'bg-[#228B55] text-white',
    age: 'Sainya: 18–22 yrs | Officer Cadet: 18–21 (+2) / up to 24 (Bachelor)',
    education: 'Class 8 / SEE for Sainya; +2 or Bachelor for Officer Cadet',
    height: 'Min. 5 ft 3 in (Male) / 5 ft 0 in (Female) with chest & weight norms',
    stages: [
      'Bearing & Initial Physical Measurement (Height, Chest, Weight, Eyes)',
      'Physical Fitness (300m Sprint, 2-Mile Run, Push-ups, Sit-ups, Chin-ups)',
      'Lok Sewa Aayog Written Exam (Nepali, English, Math, GK)',
      'Detailed Medical Examination & Board Interview'
    ],
    note: 'Verify final vacancy dates on the official Nepal Army & PSC portals.'
  }
];

interface Props {
  notices: Notice[];
}

export const RecruitmentTracksSection: React.FC<Props> = ({ notices }) => {
  const [activeForce, setActiveForce] = useState<ForceKey>('BRITISH_ARMY');
  const current = FORCES.find((f) => f.id === activeForce) || FORCES[0];

  const forceNotices = notices.filter((n) => {
    if (n.track && n.track.toUpperCase() === activeForce) return true;
    const text = `${n.category} ${n.title}`.toLowerCase();
    if (activeForce === 'BRITISH_ARMY') return text.includes('british') || text.includes('gurkha');
    if (activeForce === 'SINGAPORE_POLICE') return text.includes('singapore') || text.includes('spf');
    return text.includes('nepal army') || text.includes('sainya') || text.includes('cadet');
  });

  return (
    <div className="space-y-8">
      {/* Mandatory Recruitment Disclaimer Banner */}
      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 sm:p-5 rounded-sm text-xs sm:text-sm text-amber-950 shadow-sm">
        <strong className="uppercase tracking-wider">Recruitment Notice:</strong> GurkhaYouth is an independent training center. Official British Army, SPF, and Nepal Army recruitment is strictly free, fair, and transparent.
      </div>

      {/* Force Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {FORCES.map((force) => {
          const isActive = force.id === activeForce;
          return (
            <button
              key={force.id}
              type="button"
              onClick={() => setActiveForce(force.id)}
              className={`p-4 text-left rounded-sm border transition ${
                isActive
                  ? 'bg-brand-surface text-white border-brand-surface shadow-md'
                  : 'bg-white text-ink border-slate-200 hover:border-brand-crimson'
              }`}
            >
              <div className={`text-[11px] font-bold uppercase tracking-wider ${isActive ? 'text-brand-accent' : 'text-brand-crimson'}`}>
                {force.subtitle}
              </div>
              <div className="font-heading font-extrabold text-base sm:text-lg mt-1">
                {force.name}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Force Current Info Card */}
      <div className="bg-white border border-slate-200 rounded-sm shadow-sm overflow-hidden">
        <div className="bg-[#F7F8FA] border-b border-slate-200 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className={`inline-block px-3 py-1 rounded-sm text-[11px] font-bold uppercase tracking-wider ${current.badgeColor}`}>
              Current Eligibility &amp; Process
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink mt-2">
              {current.name}
            </h2>
          </div>
          <Link
            to="/practice"
            className="px-5 py-2.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white font-bold text-xs uppercase tracking-wider text-center transition shrink-0"
          >
            Practice Weekly Papers →
          </Link>
        </div>

        <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-muted">
              Basic Requirements
            </h3>
            <div className="space-y-3 text-sm">
              <div className="p-3.5 bg-subtle rounded-sm border border-slate-200/80">
                <span className="font-bold text-ink block">Age Limit</span>
                <span className="text-muted">{current.age}</span>
              </div>
              <div className="p-3.5 bg-subtle rounded-sm border border-slate-200/80">
                <span className="font-bold text-ink block">Education</span>
                <span className="text-muted">{current.education}</span>
              </div>
              <div className="p-3.5 bg-subtle rounded-sm border border-slate-200/80">
                <span className="font-bold text-ink block">Physical &amp; Medical</span>
                <span className="text-muted">{current.height}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h3 className="font-heading font-bold text-sm uppercase tracking-wider text-muted mb-4">
              Selection Stages
            </h3>
            <ol className="space-y-3">
              {current.stages.map((stage, idx) => (
                <li key={stage} className="flex items-start gap-3.5 p-3.5 rounded-sm border border-slate-200 bg-white">
                  <span className="w-6 h-6 rounded-full bg-brand-surface text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="text-sm text-ink font-medium leading-relaxed">{stage}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs bg-amber-50 border border-amber-200/80 text-amber-900 p-3 rounded-sm">
              <strong>Note:</strong> {current.note}
            </p>
          </div>
        </div>
      </div>

      {/* Latest Notices for Selected Force */}
      <div>
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-ink">
            Latest {current.name.split(' (')[0]} Notices
          </h3>
          <span className="text-xs font-bold uppercase tracking-wider text-muted">
            {forceNotices.length} Update{forceNotices.length === 1 ? '' : 's'}
          </span>
        </div>

        {forceNotices.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {forceNotices.map((n, idx) => (
              <NoticeCard key={n.id} notice={n} delay={idx * 60} />
            ))}
          </div>
        ) : (
          <div className="bg-subtle border border-slate-200 rounded-sm p-8 text-center text-sm text-muted">
            No specific notices posted for {current.name.split(' (')[0]} yet. Check back soon for intake updates.
          </div>
        )}
      </div>
    </div>
  );
};
