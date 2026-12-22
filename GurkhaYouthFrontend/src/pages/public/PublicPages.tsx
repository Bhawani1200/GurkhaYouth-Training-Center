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
    publicApi.getPrograms().then(setPrograms).catch(() => { });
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
                className={`px-5 py-2.5 rounded-sm text-xs font-bold uppercase tracking-wider ${status === st ? 'bg-brand-surface text-white' : 'bg-slate-100 text-slate-700'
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
    if (slug) publicApi.getProgram(slug).then(setProgram).catch(() => { });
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

interface HubCardMeta {
  id: HubTab;
  label: string;
  desc: string;
  cta: string;
  icon: string;
  badge: string;
  borderCls: string;
}

const HUB_TABS: HubCardMeta[] = [
  {
    id: 'forces',
    label: 'Force Info & Notices',
    desc: 'Eligibility, age limits, selection stages, and official notices for British Army, SPF & Nepal Army.',
    cta: 'Open Force Guides →',
    icon: '🎖️',
    badge: '01 / RECRUITMENT',
    borderCls: 'border-t-brand-crimson'
  },
  {
    id: 'resources',
    label: 'Free Study PDFs',
    desc: 'View online or download free English, Math, IQ, physical conditioning, and interview PDFs.',
    cta: 'Browse Free PDFs →',
    icon: '📚',
    badge: '02 / RESOURCES',
    borderCls: 'border-t-[#165B38]'
  },
  {
    id: 'bmi',
    label: 'BMI Calculator',
    desc: 'Calculate your Body Mass Index in cm or ft/in with live military & police weight guidance.',
    cta: 'Check Your BMI →',
    icon: '⚖️',
    badge: '03 / PRE-MEDICAL',
    borderCls: 'border-t-brand-accent'
  },
  {
    id: 'vision',
    label: 'Color Vision Check',
    desc: 'Run a quick 6-plate Ishihara dot-matrix self-check for red-green color discrimination.',
    cta: 'Start Vision Check →',
    icon: '👁️',
    badge: '04 / PRE-MEDICAL',
    borderCls: 'border-t-brand-surface'
  }
];

export const RecruitmentHubSection: React.FC<{ notices: Notice[] }> = ({ notices }) => {
  const [openModal, setOpenModal] = useState<HubTab | null>(null);
  useScrollReveal([notices]);

  useEffect(() => {
    if (!openModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenModal(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openModal]);

  const activeMeta = HUB_TABS.find((t) => t.id === openModal) || null;

  return (
    <section className="bg-subtle py-14 sm:py-20">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-brand-crimson">
            OUR NOTICES &amp; CANDIDATE SUITE
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-ink mt-2">
            Recruitment Hub &amp; Pre-Medical Checks
          </h2>
          <p className="text-sm sm:text-base text-muted mt-3">
            Select any module below to explore force-specific notices, free study PDFs, or pre-medical self-checks.
          </p>
        </div>

        {/* 4 Clickable Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HUB_TABS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setOpenModal(card.id)}
              className={`group bg-white border border-slate-200 border-t-4 ${card.borderCls} rounded-md p-6 text-left shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-brand-crimson">
                    {card.badge}
                  </span>
                  <span className="w-10 h-10 rounded-md bg-subtle border border-slate-200 flex items-center justify-center text-xl shrink-0">
                    {card.icon}
                  </span>
                </div>
                <h3 className="font-heading text-lg sm:text-xl font-extrabold text-ink leading-snug group-hover:text-brand-crimson transition-colors">
                  {card.label}
                </h3>
                <p className="text-sm text-muted mt-2.5 leading-relaxed line-clamp-2">
                  {card.desc}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 text-xs font-bold uppercase tracking-wider text-brand-surface group-hover:text-brand-crimson transition-colors">
                {card.cta}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Pop-In Modal */}
      {activeMeta && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeMeta.label}
          onClick={() => setOpenModal(null)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-subtle rounded-md w-full max-w-6xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden animate-modal-in border border-slate-700/40"
          >
            {/* Sticky Dark Modal Header */}
            <div className="sticky top-0 z-10 bg-brand-surface text-white px-5 sm:px-7 py-4 flex items-center justify-between gap-4 border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-md bg-white/10 border border-white/15 flex items-center justify-center text-xl shrink-0">
                  {activeMeta.icon}
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">
                    {activeMeta.badge}
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-extrabold truncate">
                    {activeMeta.label}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setOpenModal(null)}
                className="shrink-0 px-4 py-2 rounded-sm bg-white/10 hover:bg-brand-crimson text-white text-xs font-bold uppercase tracking-wider transition"
              >
                ✕ Close
              </button>
            </div>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto p-5 sm:p-8">
              {openModal === 'forces' && <RecruitmentTracksSection notices={notices} />}
              {openModal === 'resources' && <FreeResourcesSection />}
              {openModal === 'bmi' && <BmiCalculator />}
              {openModal === 'vision' && <IshiharaVisionTest />}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const NoticesPage: React.FC = () => {
  const [notices, setNotices] = useState<Notice[]>([]);

  useEffect(() => {
    publicApi.getNotices().then(setNotices).catch(() => { });
  }, []);

  return (
    <>
      <section className="bg-gradient-to-br from-brand-dark via-[#165B38] to-brand-dark text-white py-14 sm:py-16 pt-20 sm:pt-24 border-b-4 border-brand-crimson">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3 py-1 rounded-sm bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-[0.2em] text-brand-accent">
            GurkhaYouth Candidate Suite
          </span>
          <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-tight mt-3">
            Recruitment Hub &amp; Pre-Medical Self-Check
          </h1>
          <p className="text-slate-200 max-w-2xl text-sm sm:text-base leading-relaxed mt-3">
            Everything candidates aged 18–21 need in one workspace: official selection breakdowns, free downloadable PDFs, BMI screening, and color vision checks.
          </p>
        </div>
      </section>
      <RecruitmentHubSection notices={notices} />
    </>
  );
};

export const NoticeDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [notice, setNotice] = useState<Notice | null>(null);

  useEffect(() => {
    if (slug) publicApi.getNotice(slug).then(setNotice).catch(() => { });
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
