import React, { useEffect, useMemo, useState } from 'react';
import { publicApi } from '../../services/api';
import type { GalleryItem } from '../../types';

export const Gallery: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [lightbox, setLightbox] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    publicApi
      .getGallery()
      .then((data) => setItems(data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => {
      const cat = i.category || i.categoryLabel;
      if (cat) set.add(cat);
    });
    return ['ALL', ...Array.from(set)];
  }, [items]);

  const filtered = useMemo(() => {
    if (selectedCategory === 'ALL') return items;
    return items.filter(
      (i) => (i.category || i.categoryLabel || '').toLowerCase() === selectedCategory.toLowerCase()
    );
  }, [items, selectedCategory]);

  return (
    <section className="bg-[#F5F7FA] min-h-[60vh] py-12 sm:py-16 pt-24">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand-crimson">
              OUR TRAINING GROUND
            </span>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink mt-1">
              GurkhaYouth Photo Gallery
            </h1>
            <p className="text-sm text-muted mt-1">
              Daily physical conditioning, 25kg doko climbs, classroom sessions, and selection batches.
            </p>
          </div>

          {categories.length > 1 && (
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    selectedCategory === cat
                      ? 'bg-[#165B38] text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'ALL' ? 'All Photos' : cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {loading ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-sm text-muted">
            Loading gallery...
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-12 text-center text-sm text-muted">
            No gallery photos available right now.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const imgSrc = item.imageUrl || item.fileUrl || '';
              const titleText = item.caption || item.captionTitle || item.title;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: imgSrc,
                      caption: `${titleText}${item.locationOrBatch ? ` — ${item.locationOrBatch}` : ''}`
                    })
                  }
                  className="group bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition-all text-left flex flex-col"
                >
                  <div className="w-full h-64 overflow-hidden shrink-0 bg-brand-dark relative">
                    <img
                      src={imgSrc}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E7F8F0] text-[#165B38] text-[11px] font-bold">
                      {item.category || item.categoryLabel || 'Training Ground'}
                    </span>
                    <h2 className="font-heading text-base font-extrabold text-ink mt-1.5">
                      {titleText}
                    </h2>
                    {item.locationOrBatch && (
                      <p className="text-xs text-muted mt-0.5">{item.locationOrBatch}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full bg-white rounded-xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-slate-200">
              <span className="text-sm font-bold text-ink truncate">{lightbox.caption}</span>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                className="px-3 py-1 rounded-lg hover:bg-slate-100 text-sm font-bold text-slate-500"
              >
                ✕
              </button>
            </div>
            <div className="bg-black max-h-[75vh] flex items-center justify-center overflow-hidden">
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
