import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { publicApi } from '../../services/api';
import { useScrollReveal } from '../../hooks/useAnimations';
import type { Notice, Program } from '../../types';
import { ProgramCard } from '../../components/ui/SharedCards';
import { RecruitmentTracksSection } from '../../components/notices/RecruitmentTracksSection';
import { FreeResourcesSection } from '../../components/notices/FreeResourcesSection';
import { BmiCalculator } from '../../components/tools/BmiCalculator';
import { IshiharaBook } from '../../components/tools/IshiharaBook';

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

type ToolModalKey = 'forces' | 'resources' | 'bmi' | 'vision';

const TOOL_CARDS: Array<{
  id: ToolModalKey;
  title: string;
  subtitle: string;
  icon: string;
}> = [
  {
    id: 'forces',
    title: 'Selection Guides',
    subtitle: 'British Army, SPF & Nepal Army criteria',
    icon: '🎖️'
  },
  {
    id: 'resources',
    title: 'Study Papers (PDF)',
    subtitle: 'Free English, Math & IQ practice sets',
    icon: '📄'
  },
  {
    id: 'bmi',
    title: 'BMI Calculator',
    subtitle: 'Check height & weight against standards',
    icon: '⚖️'
  },
  {
    id: 'vision',
    title: 'Color Vision Test',
    subtitle: 'Interactive 8-plate Ishihara book',
    icon: '👁️'
  }
];

const NOTICE_FILTERS = [
  { key: 'ALL', label: 'All' },
  { key: 'BRITISH_ARMY', label: 'British Army' },
  { key: 'SINGAPORE_POLICE', label: 'SPF' },
  { key: 'NEPAL_ARMY', label: 'Nepal Army' }
];

function formatForceLabel(category?: string): string {
  if (!category) return 'General';
  const upper = category.toUpperCase();
  if (upper.includes('BRITISH')) return 'British Army';
  if (upper.includes('SINGAPORE') || upper.includes('SPF')) return 'SPF';
  if (upper.includes('NEPAL')) return 'Nepal Army';
  return category;
}

export const RecruitmentHubSection: React.FC<{ notices: Notice[] }> = ({ notices }) => {
  const [filter, setFilter] = useState('ALL');
  const [openModal, setOpenModal] = useState<ToolModalKey | null>(null);
  const [drawerNotice, setDrawerNotice] = useState<Notice | null>(null);

  useEffect(() => {
    if (!openModal && !drawerNotice) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenModal(null);
        setDrawerNotice(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [openModal, drawerNotice]);

  const filteredNotices = notices.filter((n) => {
    if (filter === 'ALL') return true;
    const cat = (n.track || n.category || '').toUpperCase();
    if (filter === 'SINGAPORE_POLICE') return cat.includes('SINGAPORE') || cat.includes('SPF');
    return cat.includes(filter);
  });

  const activeTool = TOOL_CARDS.find((t) => t.id === openModal) || null;

  return (
    <section className="bg-[#F5F7FA] py-8 sm:py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Clean Notice Board */}
        <div className="lg:col-span-8">
          <div className="bg-white rounded-xl border border-slate-200/80 overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <h2 className="text-base font-bold text-[#0F172A]">Recent Notices</h2>
              <div className="flex flex-wrap items-center gap-1.5">
                {NOTICE_FILTERS.map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setFilter(tab.key)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                      filter === tab.key
                        ? 'bg-[#E7F8F0] text-[#165B38]'
                        : 'text-slate-500 hover:text-[#0F172A] hover:bg-slate-100'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {filteredNotices.length === 0 ? (
              <div className="p-8 text-center text-sm text-slate-500">
                No notices found for this filter.
              </div>
            ) : (
              <div className="divide-y divide-slate-100">
                {filteredNotices.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => setDrawerNotice(n)}
                    className="w-full text-left px-5 py-4 hover:bg-slate-50/70 transition-colors flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <span className="bg-slate-100 text-slate-700 text-xs font-medium px-2 py-0.5 rounded">
                          {formatForceLabel(n.track || n.category)}
                        </span>
                        {n.publishedAt && (
                          <span className="text-xs text-slate-400">
                            {new Date(n.publishedAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                      <div className="font-semibold text-[#0F172A] text-sm sm:text-base truncate">
                        {n.title}
                      </div>
                      <p className="text-xs sm:text-sm text-[#64748B] mt-0.5 line-clamp-1">
                        {n.excerpt}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#165B38] shrink-0">
                      Read →
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Candidate Tools Stack */}
        <div className="lg:col-span-4">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
            Candidate Tools
          </h2>
          <div className="space-y-3">
            {TOOL_CARDS.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setOpenModal(tool.id)}
                className="w-full text-left bg-white rounded-xl border border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/70 p-4 transition-colors flex items-center justify-between gap-3.5"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-lg bg-[#E7F8F0] text-[#165B38] flex items-center justify-center text-lg shrink-0">
                    {tool.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm text-[#0F172A]">{tool.title}</div>
                    <div className="text-xs text-[#64748B] truncate mt-0.5">{tool.subtitle}</div>
                  </div>
                </div>
                <span className="text-slate-400 text-lg leading-none shrink-0">›</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Right-Side Slide-Over Notice Drawer */}
      {drawerNotice && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={drawerNotice.title}
          onClick={() => setDrawerNotice(null)}
          className="fixed inset-0 z-50 bg-black/40 flex justify-end"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full h-full bg-white border-l border-slate-200 shadow-xl flex flex-col"
          >
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 min-w-0">
                <span className="bg-slate-100 text-slate-700 text-xs font-medium px-2 py-0.5 rounded">
                  {formatForceLabel(drawerNotice.track || drawerNotice.category)}
                </span>
                {drawerNotice.publishedAt && (
                  <span className="text-xs text-slate-400">
                    {new Date(drawerNotice.publishedAt).toLocaleDateString()}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDrawerNotice(null)}
                aria-label="Close notice"
                className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center text-sm font-semibold"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <h3 className="text-xl font-bold text-[#0F172A] leading-snug">
                {drawerNotice.title}
              </h3>
              <div
                className="prose prose-sm max-w-none text-[#0F172A] leading-relaxed"
                dangerouslySetInnerHTML={{ __html: drawerNotice.contentHtml }}
              />
              {drawerNotice.attachmentUrl && (
                <div className="pt-4 border-t border-slate-200">
                  <a
                    href={drawerNotice.attachmentUrl}
                    target="_blank"
                    rel="noreferrer"
                    download
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#165B38] hover:bg-[#11472c] text-white text-xs font-semibold transition-colors"
                  >
                    Download PDF
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Clean Centered Tool Modal */}
      {activeTool && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeTool.title}
          onClick={() => setOpenModal(null)}
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-xl border border-slate-200 shadow-lg max-w-4xl w-full max-h-[88vh] flex flex-col overflow-hidden"
          >
            <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
              <h3 className="text-lg font-bold text-[#0F172A] truncate">{activeTool.title}</h3>
              <button
                type="button"
                onClick={() => setOpenModal(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center text-sm font-semibold shrink-0"
              >
                ✕
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6">
              {activeTool.id === 'forces' && <RecruitmentTracksSection notices={notices} />}
              {activeTool.id === 'resources' && <FreeResourcesSection />}
              {activeTool.id === 'bmi' && <BmiCalculator />}
              {activeTool.id === 'vision' && <IshiharaBook />}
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
    publicApi.getNotices().then(setNotices).catch(() => {});
  }, []);

  return (
    <>
      <section className="bg-white border-b border-slate-200 py-8 pt-20 sm:pt-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A]">
            Notices &amp; Resources
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Latest intake announcements, selection guides, study papers, and pre-medical checks.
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
