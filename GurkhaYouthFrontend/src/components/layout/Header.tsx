import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { adminApi } from '../../services/api';
import type { SiteSettings } from '../../types';
import { SocialLinks } from '../ui/SocialLinks';

interface HeaderProps {
  settings: SiteSettings;
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/classes', label: 'Classes' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/notices', label: 'Notices' },
  { to: '/contact', label: 'Contact' }
];

export const Header: React.FC<HeaderProps> = ({ settings, onOpenInquiry }) => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [adminUser, setAdminUser] = useState<{ fullName?: string; email?: string } | null>(null);

  useEffect(() => {
    adminApi
      .me()
      .then((u) => setAdminUser(u))
      .catch(() => setAdminUser(null));
  }, [pathname]);

  const handleLogout = async () => {
    await adminApi.logout().catch(() => {});
    setAdminUser(null);
    setProfileMenuOpen(false);
    navigate('/');
  };

  return (
    <div className="relative z-40">
      {/* TIER 1: Top Dark Utility Bar */}
      <div className="bg-brand-dark text-slate-200 text-sm sm:text-base">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <a href={`mailto:${settings.email}`} className="hover:text-white transition flex items-center gap-2.5 font-medium">
            <span className="text-brand-accent text-lg">✉</span>
            <span>{settings.email}</span>
          </a>
          <div className="flex items-center gap-4">
            <SocialLinks settings={settings} size="sm" />
            <button
              type="button"
              onClick={onOpenInquiry}
              className="px-5 py-2.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white font-bold uppercase tracking-wider text-xs sm:text-sm transition"
            >
              Inquire Now
            </button>
          </div>
        </div>
      </div>

      {/* TIER 2: Brand & Contact Info Bar */}
      <div className="bg-white">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-6 md:pt-6 md:pb-12 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-6">
          <Link to="/" className="flex items-center gap-3.5 shrink-0">
            <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-sm bg-brand-crimson flex items-center justify-center shadow-sm">
              <svg className="w-7 h-7 sm:w-8 sm:h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 19l6-11 4 7 3-5 5 9H3z" />
              </svg>
            </div>
            <div>
              <div className="font-heading font-black text-ink text-xl sm:text-2xl lg:text-3xl tracking-tight leading-none uppercase">GurkhaYouth</div>
              <div className="text-[11px] sm:text-xs lg:text-sm text-brand-crimson font-bold uppercase tracking-widest mt-1">British Army &amp; SPF Training</div>
            </div>
          </Link>

          <div className="hidden md:flex items-center gap-6 lg:gap-12">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-sm border border-slate-200 bg-subtle flex items-center justify-center text-brand-crimson text-2xl shrink-0">📞</div>
              <div>
                <div className="text-base sm:text-lg font-extrabold text-ink">
                  <span className="text-brand-crimson">Free Call</span> {settings.hotlinePhone || settings.phone}
                </div>
                <div className="text-sm text-muted font-medium mt-0.5">{settings.supportHoursLabel || 'Call Us Now 24/7 Candidate Support'}</div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-sm border border-slate-200 bg-subtle flex items-center justify-center text-brand-crimson text-2xl shrink-0">📍</div>
              <div>
                <div className="text-base sm:text-lg font-extrabold text-ink">Our Location</div>
                <div className="text-sm text-muted font-medium mt-0.5 max-w-sm truncate">{settings.address}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TIER 3: Boxed Floating Dark Navbar (overlapping Hero top edge like Wilcon screenshot) */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 mt-0 md:-mt-8 md:-mb-8 relative z-30">
        <header className="bg-[#165B38] text-white shadow-xl h-16 flex items-center justify-between pr-4">
          <nav className="hidden lg:flex items-center h-full text-sm font-bold uppercase tracking-wider">
            {NAV_LINKS.map((item) => {
              const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`h-full inline-flex items-center px-7 transition ${active ? 'bg-brand-crimson text-white' : 'text-slate-200 hover:text-white hover:bg-white/5'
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
            className="lg:hidden inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-white px-5 py-2"
          >
            <span className="text-xl">☰</span> <span>Menu</span>
          </button>

          <div className="relative flex items-center gap-3 pr-2">
            {adminUser ? (
              <>
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((v) => !v)}
                  aria-label="Profile"
                  title="Admin Profile"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-crimson hover:bg-brand-accent border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <span className="hidden sm:inline">{adminUser.fullName || 'Admin'}</span>
                  <span className="text-[10px]">▾</span>
                </button>
                {profileMenuOpen && (
                  <div className="absolute right-2 top-12 w-56 bg-white text-ink rounded-md shadow-2xl border border-slate-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <div className="text-xs font-extrabold text-ink truncate">{adminUser.fullName || 'Admin'}</div>
                      <div className="text-[11px] text-muted truncate">{adminUser.email}</div>
                    </div>
                    <Link
                      to="/admin"
                      onClick={() => setProfileMenuOpen(false)}
                      className="block px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#165B38] hover:bg-slate-50"
                    >
                      ↗ Open Dashboard (/admin)
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-brand-crimson hover:bg-red-50"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </>
            ) : (
              <Link
                to="/admin/login"
                aria-label="Profile"
                title="Sign in as Admin"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-brand-crimson border border-white/20 text-white text-xs font-bold uppercase tracking-wider transition"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span className="hidden sm:inline">Profile</span>
              </Link>
            )}
          </div>
        </header>

        {mobileOpen && (
          <div className="lg:hidden bg-[#165B38] border-t border-white/10 px-4 py-4 space-y-1 text-sm font-bold uppercase tracking-wider shadow-xl">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded hover:bg-white/10 text-white"
              >
                {item.label}
              </Link>
            ))}
            <Link to="/admin/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2.5 rounded text-brand-accent hover:bg-white/10">
              Admin Login
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};
