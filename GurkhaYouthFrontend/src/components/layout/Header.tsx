import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import type { SiteSettings } from '../../types';

interface HeaderProps {
  settings: SiteSettings;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/programs', label: 'Programs' },
  { to: '/practice', label: 'Weekly Practice' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/notices', label: 'Notices' },
  { to: '/contact', label: 'Contact' }
];

export const Header: React.FC<HeaderProps> = ({ settings, onOpenInquiry }) => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* TIER 1: Top Dark Utility Bar */}
      <div className="bg-brand-dark text-slate-300 text-sm border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <a href={`mailto:${settings.email}`} className="hover:text-white transition flex items-center gap-2">
            <span className="text-brand-accent">✉</span>
            <span>{settings.email}</span>
          </a>
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3 text-slate-300 text-xs font-bold">
              {settings.facebookUrl && <a href={settings.facebookUrl} target="_blank" rel="noreferrer" className="hover:text-brand-accent transition">FB</a>}
              {settings.instagramUrl && <a href={settings.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-brand-accent transition">IG</a>}
              {settings.youtubeUrl && <a href={settings.youtubeUrl} target="_blank" rel="noreferrer" className="hover:text-brand-accent transition">YT</a>}
              {settings.tiktokUrl && <a href={settings.tiktokUrl} target="_blank" rel="noreferrer" className="hover:text-brand-accent transition">TT</a>}
            </div>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="px-4 py-1.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white font-bold uppercase tracking-wider text-xs transition"
            >
              Inquire Now
            </button>
          </div>
        </div>
      </div>

      {/* TIER 2: Brand & Contact Info Bar */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <Link to="/" className="flex items-center gap-3.5 shrink-0">
            <div className="w-12 h-12 rounded bg-brand-surface flex items-center justify-center border-b-4 border-brand-crimson shadow-sm">
              <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 19l6-11 4 7 3-5 5 9H3z" />
              </svg>
            </div>
            <div>
              <div className="font-heading font-black text-ink text-2xl tracking-tight leading-none uppercase">GurkhaYouth</div>
              <div className="text-xs text-brand-crimson font-bold uppercase tracking-widest mt-1.5">British Army &amp; SPF Training</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded bg-subtle border border-slate-200 flex items-center justify-center text-brand-crimson text-xl">📞</div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-muted">Free Call / Hotline</div>
                <a href={`tel:${settings.hotlinePhone || settings.phone}`} className="text-base font-extrabold text-ink hover:text-brand-crimson transition">
                  {settings.hotlinePhone || settings.phone}
                </a>
                <div className="text-xs text-muted">{settings.supportHoursLabel || 'Call Us Now — 7 Days Support'}</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded bg-subtle border border-slate-200 flex items-center justify-center text-brand-crimson text-xl">📍</div>
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-muted">Our Location</div>
                <div className="text-base font-extrabold text-ink max-w-xs truncate">{settings.address}</div>
                <div className="text-xs text-muted">Nepal Pre-Recruitment Hub</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TIER 3: Full-Width Dark Main Navigation Bar */}
      <header className="sticky top-0 z-40 bg-brand-surface text-white shadow-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <nav className="hidden lg:flex items-center h-full text-sm font-bold uppercase tracking-wider">
            {NAV_LINKS.map((item) => {
              const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`h-full inline-flex items-center px-4 border-b-2 transition ${
                    active ? 'border-brand-accent text-brand-accent bg-white/5' : 'border-transparent text-slate-200 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white py-2"
          >
            <span className="text-xl">☰</span> <span>Menu</span>
          </button>

          <div className="flex items-center gap-4">
            <Link to="/admin/login" className="text-xs sm:text-sm text-slate-300 hover:text-white font-semibold transition">
              Admin Login
            </Link>
            <button
              type="button"
              onClick={onOpenInquiry}
              className="px-5 py-2.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition shadow-sm"
            >
              Inquire Now
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div className="lg:hidden bg-brand-dark border-t border-white/10 px-4 py-4 space-y-1 text-sm font-bold uppercase tracking-wider">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded hover:bg-white/10"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/admin/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded text-brand-accent hover:bg-white/10">
              Admin Login
            </Link>
          </div>
        )}
      </header>
    </>
  );
};
