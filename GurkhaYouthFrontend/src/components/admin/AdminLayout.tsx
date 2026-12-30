import React, { useEffect, useState } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { adminApi } from '../../services/api';

interface SummarySnapshot {
  unreadMessages: number;
  totalPdfDownloads: number;
  activeMembers: number;
  latestMessages: Array<{
    id: number;
    fullName: string;
    phone: string;
    preferredTrack?: string;
    message?: string;
    read?: boolean;
  }>;
}

const NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: '⊞' },
  { to: '/admin/inquiries', label: 'Contact Messages', icon: '💬', badgeKey: 'unreadMessages' as const },
  { to: '/admin/members', label: 'Members', icon: '👥' },
  { to: '/admin/progress', label: '1-Month Progress', icon: '📈' },
  { to: '/admin/weekly-papers', label: 'Weekly Papers', icon: '📄' },
  { to: '/admin/weekly-tests', label: 'Weekly Questions', icon: '📝' },
  { to: '/admin/blogs', label: 'Blogs & Notices', icon: '📰' },
  { to: '/admin/testimonials', label: 'Testimonials', icon: '🏆' },
  { to: '/admin/gallery', label: 'Gallery', icon: '🖼️' },
  { to: '/admin/resources', label: 'Free Study PDFs', icon: '📚' },
  { to: '/admin/dynamic-content', label: 'Dynamic Site Info', icon: '✨' },
  { to: '/admin/settings', label: 'Settings & Auth', icon: '⚙️' }
];

export const AdminLayout: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [authState, setAuthState] = useState<'loading' | 'ok' | 'unauth'>('loading');
  const [adminName, setAdminName] = useState('Admin');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [msgDropdownOpen, setMsgDropdownOpen] = useState(false);
  const [summary, setSummary] = useState<SummarySnapshot>({
    unreadMessages: 0,
    totalPdfDownloads: 0,
    activeMembers: 0,
    latestMessages: []
  });

  useEffect(() => {
    const token = localStorage.getItem('gy_admin_token');
    if (token) {
      setAdminName(localStorage.getItem('gy_admin_user') || 'Admin');
      setAuthState('ok');
      adminApi.summary().then(setSummary).catch(() => {});
      return;
    }

    adminApi
      .me()
      .then((a) => {
        setAdminName(a.fullName || a.email || 'Admin');
        setAuthState('ok');
        adminApi.summary().then(setSummary).catch(() => {});
      })
      .catch(() => setAuthState('unauth'));
  }, [pathname]);

  if (authState === 'loading') {
    return (
      <div className="min-h-screen bg-[#F3F2F7] flex items-center justify-center text-sm font-semibold text-slate-500">
        Loading GurkhaYouth Admin...
      </div>
    );
  }
  if (authState === 'unauth') {
    return <Navigate to="/admin/login" state={{ from: pathname }} replace />;
  }

  const handleLogout = async () => {
    localStorage.removeItem('gy_admin_token');
    localStorage.removeItem('gy_admin_user');
    await adminApi.logout().catch(() => {});
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen flex bg-[#F3F2F7] text-ink">
      {/* Mobile Sidebar Backdrop */}
      {mobileNavOpen && (
        <div
          onClick={() => setMobileNavOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
        />
      )}

      {/* Fixed White Left Sidebar (Larger & Enlarged Text) */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-[290px] lg:w-[300px] bg-white border-r border-slate-100 flex flex-col justify-between transition-transform duration-300 shrink-0 ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="overflow-y-auto">
          {/* Brand Header */}
          <div className="px-7 py-7 flex items-center justify-between">
            <Link to="/admin" className="block">
              <div className="font-heading text-3xl font-black text-ink tracking-tight flex items-center">
                <span>GurkhaYouth</span>
                <span className="text-[#00B074]">.</span>
              </div>
              <div className="text-xs font-medium text-slate-400 mt-1">
                Pre-Recruitment Admin
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMobileNavOpen(false)}
              className="lg:hidden text-slate-400 hover:text-ink text-xl"
            >
              ✕
            </button>
          </div>

          {/* Nav Links */}
          <nav className="px-4 py-2 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const active = item.to === '/admin' ? pathname === '/admin' : pathname.startsWith(item.to);
              const badgeCount = item.badgeKey ? summary[item.badgeKey] : 0;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileNavOpen(false)}
                  className={`relative flex items-center justify-between px-5 py-3.5 rounded-xl text-base transition ${
                    active
                      ? 'bg-[#E7F8F0] text-[#00B074] font-bold'
                      : 'text-slate-600 hover:bg-slate-50 font-medium'
                  }`}
                >
                  {active && (
                    <span className="absolute left-0 top-2 bottom-2 w-1.5 rounded-r-full bg-[#00B074]" />
                  )}
                  <span className="flex items-center gap-3.5">
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.label}</span>
                  </span>
                  {badgeCount > 0 && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#FF5B5B] text-white text-xs font-bold">
                      {badgeCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="p-5 border-t border-slate-100 space-y-2.5">
          <Link
            to="/"
            className="block text-center py-3 rounded-xl bg-[#E7F8F0] hover:bg-[#d2f3e4] text-[#00B074] text-sm font-bold transition"
          >
            ↗ View Public Website
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full py-3 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-[#FF5B5B] text-slate-600 text-sm font-bold transition"
          >
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar (Sedap-inspired) */}
        <header className="sticky top-0 z-30 bg-[#F3F2F7]/95 backdrop-blur-sm px-4 sm:px-8 py-4 flex items-center justify-between gap-4 border-b border-slate-200/60">
          <div className="flex items-center gap-3 flex-1 max-w-xl">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              className="lg:hidden w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-ink"
              aria-label="Open menu"
            >
              ☰
            </button>
            <div className="relative flex-1">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && searchQuery.trim()) {
                    navigate(`/admin/members?q=${encodeURIComponent(searchQuery.trim())}`);
                  }
                }}
                placeholder="Search here..."
                className="w-full bg-white border border-slate-200/80 rounded-xl pl-4 pr-10 py-2.5 text-sm text-ink focus:outline-none focus:border-[#00B074] shadow-sm"
              />
              <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm pointer-events-none">
                🔍
              </span>
            </div>
          </div>

          {/* Right Utility Icons + Admin Profile */}
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2.5 relative">
              <Link
                to="/admin/progress"
                title="1-Month Progress"
                className="relative w-10 h-10 rounded-xl bg-[#E7F8F0] text-[#00B074] flex items-center justify-center text-base hover:scale-105 transition"
              >
                🔔
                {summary.activeMembers > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#2D9CDB] text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#F3F2F7]">
                    {summary.activeMembers}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={() => setMsgDropdownOpen((v) => !v)}
                title="Contact Messages"
                className="relative w-10 h-10 rounded-xl bg-[#E8F4FD] text-[#2D9CDB] flex items-center justify-center text-base hover:scale-105 transition"
              >
                💬
                {summary.unreadMessages > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-[#FF5B5B] text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#F3F2F7]">
                    {summary.unreadMessages}
                  </span>
                )}
              </button>

              <Link
                to="/admin/resources"
                title="Free Study PDFs"
                className="relative w-10 h-10 rounded-xl bg-[#FFF4E5] text-[#F2994A] flex items-center justify-center text-base hover:scale-105 transition"
              >
                📥
                <span className="absolute -top-1.5 -right-1.5 px-1.5 h-5 rounded-full bg-[#00B074] text-white text-[10px] font-bold flex items-center justify-center border-2 border-[#F3F2F7]">
                  {summary.totalPdfDownloads}
                </span>
              </Link>

              <Link
                to="/admin/settings"
                title="Settings"
                className="w-10 h-10 rounded-xl bg-[#FDECEC] text-[#FF5B5B] flex items-center justify-center text-base hover:scale-105 transition"
              >
                ⚙️
              </Link>

              {msgDropdownOpen && (
                <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-xl border border-slate-100 p-4 z-50">
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-100">
                    <span className="font-heading font-bold text-sm text-ink">Latest Messages</span>
                    <Link
                      to="/admin/inquiries"
                      onClick={() => setMsgDropdownOpen(false)}
                      className="text-xs font-bold text-[#00B074] hover:underline"
                    >
                      View all →
                    </Link>
                  </div>
                  <div className="space-y-2.5 max-h-64 overflow-y-auto">
                    {summary.latestMessages.slice(0, 5).map((m) => (
                      <Link
                        key={m.id}
                        to="/admin/inquiries"
                        onClick={() => setMsgDropdownOpen(false)}
                        className="block p-2.5 rounded-xl hover:bg-slate-50 border border-slate-100"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs text-ink">{m.fullName}</span>
                          {!m.read && (
                            <span className="px-1.5 py-0.5 rounded bg-[#FF5B5B] text-white text-[9px] font-bold">
                              NEW
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {m.message || m.preferredTrack || m.phone}
                        </p>
                      </Link>
                    ))}
                    {summary.latestMessages.length === 0 && (
                      <div className="text-xs text-slate-400 text-center py-4">No messages yet.</div>
                    )}
                  </div>
                </div>
              )}
            </div>

            <div className="hidden sm:block h-8 w-px bg-slate-200" />

            <div className="flex items-center gap-3">
              <div className="hidden md:block text-right">
                <div className="text-xs text-slate-500">
                  Hello, <strong className="text-ink">{adminName}</strong>
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#165B38] text-white font-bold text-sm flex items-center justify-center shadow-sm">
                {adminName.slice(0, 2).toUpperCase()}
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 px-5 sm:px-8 py-6 w-full">
          <Outlet context={{ adminName, searchQuery }} />
        </main>
      </div>
    </div>
  );
};
