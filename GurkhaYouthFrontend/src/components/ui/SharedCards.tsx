import React from 'react';
import { Link } from 'react-router-dom';
import type { Notice, Program } from '../../types';

export const SectionHeader: React.FC<{ eyebrow: string; title: string; light?: boolean }> = ({ eyebrow, title, light }) => (
  <div data-reveal="fade-up" className="text-center max-w-2xl mx-auto mb-14">
    <div className={`text-sm font-bold uppercase tracking-[0.2em] ${light ? 'text-brand-accent' : 'text-brand-crimson'}`}>{eyebrow}</div>
    <h2 className={`font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold mt-2 ${light ? 'text-white' : 'text-ink'}`}>{title}</h2>
  </div>
);

const PROG_ICONS: Record<string, string> = { shield: '🛡️', badge: '🎖️', dumbbell: '🏋️', book: '📖' };

export const ProgramCard: React.FC<{ program: Program; delay?: number }> = ({ program, delay = 0 }) => (
  <article
    data-reveal="fade-up"
    data-delay={delay}
    className="bg-white rounded shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden flex flex-col border border-slate-200/80"
  >
    <div className="relative h-64 bg-slate-200 overflow-hidden">
      <img src={program.thumbnailUrl} alt={program.title} className="w-full h-full object-cover transition duration-500 hover:scale-105" />
      <div className="absolute -bottom-6 left-7 w-14 h-14 rounded-sm bg-brand-crimson text-white flex items-center justify-center text-2xl shadow-md">
        {PROG_ICONS[program.iconName || 'shield'] || '🎖️'}
      </div>
    </div>
    <div className="p-7 pt-10 flex-1 flex flex-col">
      <div className="text-xs font-bold uppercase tracking-wider text-brand-crimson mb-1.5">{program.category}</div>
      <h3 className="font-heading font-bold text-xl sm:text-2xl text-ink leading-snug">{program.title}</h3>
      <p className="text-sm sm:text-base text-muted mt-2.5 leading-relaxed flex-1">{program.shortDescription}</p>
      <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-600">⏱ {program.duration}</span>
        <Link to={`/programs/${program.slug}`} className="px-5 py-2.5 rounded-sm bg-brand-surface hover:bg-brand-crimson text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition">
          Read more
        </Link>
      </div>
    </div>
  </article>
);

export const NoticeCard: React.FC<{ notice: Notice; delay?: number }> = ({ notice, delay = 0 }) => (
  <article
    data-reveal="fade-up"
    data-delay={delay}
    className="bg-white rounded shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden border border-slate-200/80 flex flex-col"
  >
    <img
      src={notice.thumbnailUrl || 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80'}
      alt={notice.title}
      className="h-56 sm:h-60 w-full object-cover"
    />
    <div className="p-7 flex-1 flex flex-col">
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-muted uppercase tracking-wider mb-3">
        <span>📅 {new Date(notice.publishedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
        <span>|</span>
        <span>👤 {notice.authorName || 'Admin'}</span>
        <span>|</span>
        <span className="text-brand-crimson font-bold">{notice.category}</span>
      </div>
      <h3 className="font-heading font-bold text-ink text-xl leading-snug">{notice.title}</h3>
      <p className="text-sm sm:text-base text-muted mt-2.5 line-clamp-3 flex-1">{notice.excerpt}</p>
      <div className="mt-6">
        <Link to={`/notices/${notice.slug}`} className="inline-flex items-center px-5 py-2.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition">
          Read more
        </Link>
      </div>
    </div>
  </article>
);
