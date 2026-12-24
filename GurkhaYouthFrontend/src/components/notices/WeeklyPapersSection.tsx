import React, { useEffect, useState } from 'react';
import { publicApi } from '../../services/api';

interface PublicWeeklyPaper {
  id: number;
  title: string;
  weekLabel: string;
  targetForce: string;
  durationMinutes: number;
  paperPdfUrl: string;
  answerPdfUrl?: string | null;
  answerReleaseAt: string;
  answersUnlocked: boolean;
}

const FORCE_FILTERS = [
  { key: 'ALL', label: 'All Forces' },
  { key: 'BRITISH_ARMY', label: 'British Army' },
  { key: 'SINGAPORE_POLICE', label: 'Singapore Police' },
  { key: 'NEPAL_ARMY', label: 'Nepal Army' }
];

export const WeeklyPapersSection: React.FC = () => {
  const [papers, setPapers] = useState<PublicWeeklyPaper[]>([]);
  const [force, setForce] = useState('ALL');
  const [modalPaper, setModalPaper] = useState<{ title: string; url: string } | null>(null);

  useEffect(() => {
    publicApi.getWeeklyPapers(force).then(setPapers).catch(() => {});
  }, [force]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
            LIVE WEEKLY PAPERS
          </div>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink mt-1">
            Downloadable Practice Papers &amp; Model Answers
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {FORCE_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setForce(f.key)}
              className={`px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition ${
                force === f.key ? 'bg-[#165B38] text-white' : 'bg-white border border-slate-200 text-ink hover:border-[#165B38]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {papers.map((p) => (
          <article key={p.id} className="bg-white border border-slate-200 rounded-md p-6 shadow-sm flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded-sm bg-[#165B38] text-white text-[11px] font-bold uppercase">
                  {p.weekLabel}
                </span>
                <span className="text-xs font-bold text-muted">⏱ {p.durationMinutes} mins</span>
              </div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-brand-crimson">
                {p.targetForce.replace('_', ' ')}
              </div>
              <h3 className="font-heading text-lg font-extrabold text-ink mt-1 leading-snug">
                {p.title}
              </h3>
            </div>

            <div className="space-y-2.5 pt-3 border-t border-slate-100">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setModalPaper({ title: p.title, url: p.paperPdfUrl })}
                  className="flex-1 py-2.5 px-3 rounded-sm bg-[#165B38] hover:bg-[#00B074] text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  View Paper
                </button>
                <a
                  href={p.paperPdfUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-sm border border-slate-300 hover:border-brand-crimson text-ink text-xs font-bold uppercase tracking-wider text-center transition"
                >
                  Download PDF ↓
                </a>
              </div>

              {p.answersUnlocked && p.answerPdfUrl ? (
                <button
                  type="button"
                  onClick={() => setModalPaper({ title: `${p.title} — Model Answers`, url: p.answerPdfUrl! })}
                  className="w-full py-2.5 px-3 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  View Model Answers
                </button>
              ) : (
                <div className="w-full py-2 px-3 rounded-sm bg-amber-50 border border-amber-200 text-amber-900 text-[11px] font-semibold text-center">
                  🔒 Answers unlock: {new Date(p.answerReleaseAt).toLocaleString()}
                </div>
              )}
            </div>
          </article>
        ))}

        {papers.length === 0 && (
          <div className="col-span-full bg-white border border-slate-200 rounded-md p-8 text-center text-sm text-muted">
            No published weekly papers for this force track yet.
          </div>
        )}
      </div>

      {modalPaper && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4">
          <div className="bg-white rounded-md w-full max-w-5xl h-[88vh] flex flex-col overflow-hidden shadow-2xl">
            <div className="px-5 py-4 bg-brand-surface text-white flex items-center justify-between gap-4">
              <h3 className="font-heading font-bold text-base sm:text-lg truncate">{modalPaper.title}</h3>
              <button
                type="button"
                onClick={() => setModalPaper(null)}
                className="px-3.5 py-1.5 rounded-sm bg-white/15 hover:bg-brand-crimson text-xs font-bold uppercase"
              >
                ✕ Close
              </button>
            </div>
            <iframe src={modalPaper.url} title={modalPaper.title} className="w-full flex-1 bg-slate-100" />
          </div>
        </div>
      )}
    </div>
  );
};
