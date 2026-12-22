import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { publicApi } from '../../services/api';
import { useScrollReveal } from '../../hooks/useAnimations';
import type { Notice, Program } from '../../types';
import { ProgramCard } from '../../components/ui/SharedCards';
import { RecruitmentTracksSection } from '../../components/notices/RecruitmentTracksSection';
import { FreeResourcesSection } from '../../components/notices/FreeResourcesSection';
import { BmiCalculator } from '../../components/tools/BmiCalculator';
import { IshiharaVisionTest } from '../../components/tools/IshiharaVisionTest';

export const ProgramsPage: React.FC = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [status, setStatus] = useState('ALL');
  const [query, setQuery] = useState('');

  useEffect(() => {
    publicApi.getPrograms().then(setPrograms).catch(() => {});
  }, []);
  useScrollReveal([programs]);

  const filtered = programs.filter((p) => {
    const okStatus = status === 'ALL' || p.batchStatus === status;
    const q = query.trim().toLowerCase();
    const okQuery = !q || `${p.title} ${p.category} ${p.shortDescription}`.toLowerCase().includes(q);
    return okStatus && okQuery;
  });

  return (
    <>
      <section className="bg-brand-surface text-white py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">Training Catalog</div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-2">All Pre-Recruitment Programs</h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-base sm:text-lg">
            Choose from full 6-month British Army &amp; SPF tracks or specialized physical, academic, interview, and pre-medical bootcamps.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {['ALL', 'ONGOING', 'UPCOMING'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatus(st)}
                className={`px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider ${
                  status === st ? 'bg-brand-surface text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                {st === 'ALL' ? 'All Programs' : st}
              </button>
            ))}
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search programs..."
            className="w-full lg:w-72 rounded-sm border border-slate-300 px-4 py-2.5 text-sm focus:border-brand-crimson focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filtered.map((p, idx) => (
            <ProgramCard key={p.id} program={p} delay={idx * 80} />
          ))}
        </div>
      </section>
    </>
  );
};

export const ProgramDetailPage: React.FC<{ onOpenInquiry: () => void }> = ({ onOpenInquiry }) => {
  const { slug } = useParams<{ slug: string }>();
  const [program, setProgram] = useState<Program | null>(null);

  useEffect(() => {
    if (slug) publicApi.getProgram(slug).then(setProgram).catch(() => {});
  }, [slug]);

  if (!program) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-28 text-center text-muted">
        Loading program details...
      </div>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-24">
      <Link to="/programs" className="text-xs font-bold uppercase tracking-wider text-brand-crimson hover:underline">
        ← Back to Programs
      </Link>
      <div className="mt-6 bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm">
        {program.thumbnailUrl && (
          <img src={program.thumbnailUrl} alt={program.title} className="w-full h-72 sm:h-96 object-cover" />
        )}
        <div className="p-8 sm:p-10 space-y-6">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase">
            <span className="px-3 py-1 rounded-sm bg-brand-crimson text-white">{program.category}</span>
            <span className="px-3 py-1 rounded-sm bg-brand-surface text-white">{program.duration}</span>
            {program.feeLabel && <span className="text-muted">{program.feeLabel}</span>}
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink">{program.title}</h1>
          <p className="text-base text-muted leading-relaxed">{program.shortDescription}</p>
          {program.fullDescription && (
            <div
              className="prose max-w-none text-slate-700"
              dangerouslySetInnerHTML={{ __html: program.fullDescription }}
            />
          )}
          <div className="pt-4">
            <button
              type="button"
              onClick={onOpenInquiry}
              className="px-7 py-3.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-xs font-bold uppercase tracking-wider shadow transition"
            >
              Inquire About This Track →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

type HubTab = 'forces' | 'resources' | 'bmi' | 'vision';

const HUB_TABS: Array<{ id: HubTab; label: string; badge: string }> = [
  { id: 'forces', label: 'Force Info & Notices', badge: '01' },
  { id: 'resources', label: 'Free Downloadable Resources', badge: '02' },
  { id: 'bmi', label: 'BMI Calculator & Scale', badge: '03' },
  { id: 'vision', label: 'Color Vision Check (Ishihara)', badge: '04' }
];

export const NoticesPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<HubTab>('forces');
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    publicApi.getNotices().then(setNotices).catch(() => {});
  }, []);

  useScrollReveal([activeTab, notices]);

  return (
    <>
      {/* Hero Banner */}
      <section className="bg-brand-surface text-white py-16 sm:py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">
            GurkhaYouth Recruitment Hub
          </div>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold mt-2 leading-tight">
            Recruitment Info, Free Resources &amp; Pre-Medical Checks
          </h1>
          <p className="text-slate-300 mt-3 max-w-3xl text-sm sm:text-base">
            Explore official selection stages for British Army, Singapore Police Force &amp; Nepal Army, download free study PDFs, check your BMI, and run a preliminary Ishihara color vision test.
          </p>
        </div>
      </section>

      {/* 4 Top-Level Hub Tabs */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto no-scrollbar gap-2 py-3">
            {HUB_TABS.map((tab) => {
              const isActive = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-sm text-xs sm:text-sm font-bold transition border ${
                    isActive
                      ? 'bg-brand-crimson text-white border-brand-crimson shadow-sm'
                      : 'bg-subtle text-ink border-slate-200 hover:border-brand-crimson'
                  }`}
                >
                  <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-sm ${isActive ? 'bg-black/20 text-white' : 'bg-white text-brand-crimson'}`}>
                    {tab.badge}
                  </span>
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <section className="bg-subtle min-h-[60vh] py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          {activeTab === 'forces' && <RecruitmentTracksSection notices={notices} />}
          {activeTab === 'resources' && <FreeResourcesSection />}
          {activeTab === 'bmi' && <BmiCalculator />}
          {activeTab === 'vision' && <IshiharaVisionTest />}
        </div>
      </section>
    </>
  );
};

export const NoticeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    if (slug) publicApi.getNotice(slug).then(setNotice).catch(() => {});
  }, [slug]);

  if (!notice) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-28 text-center text-muted">
        Loading notice...
      </div>
    );
  }

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-24">
      <Link to="/notices" className="text-xs font-bold uppercase tracking-wider text-brand-crimson hover:underline">
        ← Back to Recruitment Hub
      </Link>
      <article className="mt-6 bg-white border border-slate-200 rounded-sm overflow-hidden shadow-sm">
        {notice.thumbnailUrl && (
          <img src={notice.thumbnailUrl} alt={notice.title} className="w-full h-72 object-cover" />
        )}
        <div className="p-8 sm:p-10 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase text-muted">
            <span className="px-3 py-1 rounded-sm bg-brand-crimson text-white">{notice.category}</span>
            <span>{new Date(notice.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            <span>·</span>
            <span>{notice.authorName || 'Admin'}</span>
          </div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink">{notice.title}</h1>
          <div
            className="prose max-w-none text-slate-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: notice.contentHtml }}
          />
          {notice.attachmentUrl && (
            <div className="pt-4">
              <a
                href={notice.attachmentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center px-6 py-3 rounded-sm bg-brand-surface hover:bg-brand-crimson text-white text-xs font-bold uppercase tracking-wider transition"
              >
                Download Attachment ↓
              </a>
            </div>
          )}
        </div>
      </article>
    </section>
  );
};
