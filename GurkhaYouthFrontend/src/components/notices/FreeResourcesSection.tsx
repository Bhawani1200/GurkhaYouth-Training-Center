import React, { useEffect, useState } from 'react';
import { publicApi } from '../../services/api';
import type { StudyResource } from '../../types';

const CATEGORIES = ['All', 'English', 'Mathematics', 'IQ & Reasoning', 'Interview Prep', 'Physical Guide'];

const FALLBACK_RESOURCES: StudyResource[] = [
  {
    id: 1,
    title: 'British Army Regional & Central English Comprehension Pack',
    description: 'Passage practice, vocabulary drills, and grammar exercises modeled on Pokhara written exams.',
    track: 'BRITISH_ARMY',
    category: 'English',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSizeLabel: '1.8 MB PDF',
    storageType: 'EXTERNAL_URL',
    downloadCount: 142
  },
  {
    id: 2,
    title: 'Gurkha Selection Arithmetic & Speed-Distance Formula Sheet',
    description: 'Solved ratios, percentages, averages, and time-distance problems with step-by-step shortcuts.',
    track: 'BRITISH_ARMY',
    category: 'Mathematics',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSizeLabel: '1.2 MB PDF',
    storageType: 'EXTERNAL_URL',
    downloadCount: 215
  },
  {
    id: 3,
    title: 'Singapore Police Force Logical & Pattern Reasoning Workbook',
    description: 'Number series, spatial pattern sequences, and timed aptitude drills for SPF GC candidates.',
    track: 'SINGAPORE_POLICE',
    category: 'IQ & Reasoning',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSizeLabel: '2.1 MB PDF',
    storageType: 'EXTERNAL_URL',
    downloadCount: 164
  },
  {
    id: 4,
    title: 'Selection Board Interview & Command Task Guide',
    description: 'Common board questions, self-introduction structure, and confidence tips from retired Gurkha mentors.',
    track: 'ALL',
    category: 'Interview Prep',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSizeLabel: '950 KB PDF',
    storageType: 'EXTERNAL_URL',
    downloadCount: 189
  },
  {
    id: 5,
    title: '2.4 km Run & 25 kg Doko Carry 8-Week Conditioning Plan',
    description: 'Progressive weekly running splits, hill endurance, heaves progression, and injury-prevention warm-ups.',
    track: 'NEPAL_ARMY',
    category: 'Physical Guide',
    fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
    fileSizeLabel: '1.5 MB PDF',
    storageType: 'EXTERNAL_URL',
    downloadCount: 230
  }
];

const TRACK_LABELS: Record<string, { label: string; cls: string }> = {
  BRITISH_ARMY: { label: 'British Army', cls: 'bg-brand-crimson text-white' },
  SINGAPORE_POLICE: { label: 'Singapore Police', cls: 'bg-[#1D4ED8] text-white' },
  NEPAL_ARMY: { label: 'Nepal Army', cls: 'bg-[#165B38] text-white' },
  ALL: { label: 'All Tracks', cls: 'bg-brand-surface text-white' }
};

export const FreeResourcesSection: React.FC = () => {
  const [resources, setResources] = useState<StudyResource[]>(FALLBACK_RESOURCES);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [previewItem, setPreviewItem] = useState<StudyResource | null>(null);

  useEffect(() => {
    publicApi
      .getResources()
      .then((rows) => {
        if (rows && rows.length > 0) setResources(rows);
      })
      .catch(() => {});
  }, []);

  const filtered = resources.filter((r) => {
    const okCat = category === 'All' || r.category.toLowerCase() === category.toLowerCase();
    const q = search.trim().toLowerCase();
    const okSearch = !q || `${r.title} ${r.description} ${r.category} ${r.track}`.toLowerCase().includes(q);
    return okCat && okSearch;
  });

  const getDownloadHref = (item: StudyResource) => {
    if (item.id && item.storageType === 'LOCAL_UPLOAD') {
      return `/api/bff/public/resources/${item.id}/download`;
    }
    return item.fileUrl;
  };

  return (
    <div className="space-y-8">
      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-sm p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition ${
                category === cat
                  ? 'bg-brand-crimson text-white shadow-sm'
                  : 'bg-subtle text-ink hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search PDFs, topics, or tracks..."
          className="w-full lg:w-72 rounded-sm border border-slate-300 px-4 py-2 text-sm focus:border-brand-crimson focus:outline-none"
        />
      </div>

      {/* Resource Cards */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => {
            const badge = TRACK_LABELS[item.track] || TRACK_LABELS.ALL;
            return (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-sm p-6 flex flex-col justify-between shadow-sm hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className={`px-2.5 py-1 rounded-sm text-[11px] font-bold uppercase tracking-wider ${badge.cls}`}>
                      {badge.label}
                    </span>
                    <span className="text-xs font-semibold text-muted">{item.fileSizeLabel}</span>
                  </div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-brand-crimson mb-1">
                    {item.category}
                  </div>
                  <h3 className="font-heading text-lg font-extrabold text-ink leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted mt-2 leading-relaxed">{item.description}</p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewItem(item)}
                    className="flex-1 px-4 py-2.5 rounded-sm border border-brand-surface text-brand-surface hover:bg-brand-surface hover:text-white text-xs font-bold uppercase tracking-wider transition"
                  >
                    View PDF
                  </button>
                  <a
                    href={getDownloadHref(item)}
                    download
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-xs font-bold uppercase tracking-wider text-center transition"
                  >
                    Download ↓
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-sm p-10 text-center text-sm text-muted">
          No study resources match your current filter.
        </div>
      )}

      {/* PDF Viewer Modal */}
      {previewItem && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-6">
          <div className="bg-white rounded-sm w-full max-w-5xl h-[88vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-5 py-4 bg-brand-surface text-white flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="text-[11px] font-bold uppercase tracking-wider text-brand-accent">
                  {previewItem.category} · {previewItem.fileSizeLabel}
                </div>
                <h3 className="font-heading font-bold text-base sm:text-lg truncate">
                  {previewItem.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={getDownloadHref(previewItem)}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  Download
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewItem(null)}
                  className="px-3 py-2 rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-bold uppercase"
                >
                  ✕ Close
                </button>
              </div>
            </div>
            <iframe
              src={previewItem.fileUrl}
              title={previewItem.title}
              className="w-full flex-1 bg-slate-100"
            />
          </div>
        </div>
      )}
    </div>
  );
};
