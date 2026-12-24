import React, { useEffect, useState } from 'react';
import { Link, Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { adminApi } from '../../services/api';
import type { DashboardStats, Inquiry, MediaAsset, SiteSettings } from '../../types';

export const AdminLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('admin@gurkhayouth.com.np');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      await adminApi.login(email, password);
      const redirectTo = (location.state as { from?: string } | null)?.from || '/';
      navigate(redirectTo, { replace: true });
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-brand-surface flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden border border-slate-200">
        <div className="bg-brand-dark text-white px-6 py-7 text-center">
          <div className="w-11 h-11 rounded bg-brand-crimson flex items-center justify-center mx-auto mb-3 font-extrabold">GY</div>
          <h1 className="font-heading text-xl font-extrabold">GurkhaYouth Admin Workspace</h1>
          <p className="text-xs text-slate-300 mt-1">Staff Only</p>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && <div className="p-3 rounded bg-red-50 border border-red-200 text-red-700 text-xs">{error}</div>}
          <div>
            <label className="block text-xs font-semibold text-ink mb-1">Email</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-ink mb-1">Password</label>
            <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <button type="submit" disabled={loading} className="w-full py-3 rounded bg-brand-crimson hover:bg-brand-accent text-white font-bold text-sm transition">
            {loading ? 'Signing in...' : 'Sign in to workspace →'}
          </button>
          <div className="text-center pt-1">
            <Link to="/" className="text-xs text-muted hover:text-brand-crimson">← Back to public website</Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export const AdminLayout: React.FC = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const [authState, setAuthState] = useState<'loading' | 'ok' | 'unauth'>('loading');
  const [adminName, setAdminName] = useState('Admin');

  useEffect(() => {
    adminApi.me()
      .then((a) => { setAdminName(a.fullName || a.email); setAuthState('ok'); })
      .catch(() => setAuthState('unauth'));
  }, []);

  if (authState === 'loading') return <div className="min-h-screen flex items-center justify-center text-sm text-muted">Loading workspace...</div>;
  if (authState === 'unauth') return <Navigate to="/admin/login" state={{ from: pathname }} replace />;

  const nav = [
    { to: '/admin', label: 'Overview' },
    { to: '/admin/hero-slides', label: 'Homepage & carousel' },
    { to: '/admin/highlight-pillars', label: 'Highlight pillars' },
    { to: '/admin/programs', label: 'Training programs' },
    { to: '/admin/testimonials', label: 'Testimonials' },
    { to: '/admin/notices', label: 'Notices & guides' },
    { to: '/admin/inquiries', label: 'Contact inbox' },
    { to: '/admin/media', label: 'Gallery & media' },
    { to: '/admin/settings', label: 'Site settings' }
  ];

  const handleLogout = async () => {
    await adminApi.logout();
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen flex bg-[#FAF8F4]">
      <aside className="w-60 bg-brand-surface text-slate-200 hidden md:flex flex-col shrink-0">
        <div className="px-5 py-5 flex items-center gap-3 border-b border-white/10">
          <div className="w-8 h-8 rounded bg-brand-crimson flex items-center justify-center font-bold text-white">GY</div>
          <div>
            <div className="font-bold text-white text-sm">GurkhaYouth</div>
            <div className="text-[10px] tracking-widest uppercase text-slate-400">ADMIN WORKSPACE</div>
          </div>
        </div>
        <nav className="flex-1 p-3 space-y-1 text-sm">
          {nav.map((n) => {
            const active = n.to === '/admin' ? pathname === '/admin' : pathname.startsWith(n.to);
            return (
              <Link key={n.to} to={n.to} className={`block px-3 py-2 rounded-lg transition ${active ? 'bg-white/15 text-white font-semibold' : 'text-slate-300 hover:bg-white/5'}`}>
                {n.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-3 border-t border-white/10 space-y-2">
          <Link to="/" className="block text-center py-2 rounded bg-white/10 text-xs text-white font-semibold">↗ View website</Link>
          <button type="button" onClick={handleLogout} className="w-full py-2 rounded bg-brand-crimson text-xs text-white font-semibold">Sign out</button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 bg-white border-b border-slate-200 px-6 flex items-center justify-between">
          <div className="text-xs sm:text-sm text-muted">Workspace / <strong className="text-ink">{pathname}</strong></div>
          <div className="text-xs font-semibold text-ink">{adminName}</div>
        </header>
        <main className="p-6 lg:p-8 flex-1 max-w-[1320px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export const AdminDashboardPage: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  useEffect(() => { adminApi.dashboard().then(setStats).catch(() => {}); }, []);
  if (!stats) return <div className="text-sm text-muted">Loading overview...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-brand-crimson">SITE MANAGEMENT</div>
          <h1 className="font-heading text-3xl font-extrabold text-ink">Website overview</h1>
        </div>
        <Link to="/admin/programs" className="px-4 py-2 rounded bg-brand-crimson text-white text-sm font-semibold">+ Add content</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          ['Training programs', stats.totalPrograms],
          ['Practice papers', stats.publishedPracticeSets],
          ['Media files', stats.mediaFiles],
          ['Unread messages', stats.unreadInquiries]
        ].map(([lbl, val]) => (
          <div key={String(lbl)} className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
            <div className="text-xs text-muted">{lbl}</div>
            <div className="text-3xl font-extrabold text-ink mt-2">{val}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-ink">Recent Candidate Inquiries</h2>
          <Link to="/admin/inquiries" className="text-xs font-semibold text-brand-crimson">Open inbox →</Link>
        </div>
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-muted border-b"><th className="pb-2">Name</th><th className="pb-2">Phone</th><th className="pb-2">Track</th><th className="pb-2">Status</th></tr></thead>
          <tbody className="divide-y">
            {stats.recentInquiries.map((i) => (
              <tr key={i.id}>
                <td className="py-2.5 font-semibold">{i.fullName}</td>
                <td className="py-2.5 text-muted">{i.phone}</td>
                <td className="py-2.5 text-muted">{i.selectedProgram || i.preferredTrack}</td>
                <td className="py-2.5"><span className="px-2 py-0.5 rounded bg-slate-100 text-xs font-bold">{i.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminInquiriesPage: React.FC = () => {
  const [items, setItems] = useState<Inquiry[]>([]);
  const load = () => adminApi.listInquiries().then(setItems).catch(() => {});
  useEffect(() => { load(); }, []);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="font-heading text-2xl font-extrabold text-ink">Contact Inbox</h1>
        <a href="/api/bff/admin/inquiries/export" className="px-4 py-2 rounded bg-emerald-700 text-white text-xs font-bold">⬇ Export CSV</a>
      </div>
      <div className="bg-white rounded-xl border border-slate-200 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-slate-50 border-b text-xs text-muted text-left">
            <tr><th className="p-3">Student</th><th className="p-3">Track</th><th className="p-3">Message</th><th className="p-3">Status</th></tr>
          </thead>
          <tbody className="divide-y">
            {items.map((i) => (
              <tr key={i.id}>
                <td className="p-3"><div className="font-bold">{i.fullName}</div><div className="text-xs text-muted">{i.phone}</div></td>
                <td className="p-3 text-xs">{i.selectedProgram || i.preferredTrack}</td>
                <td className="p-3 text-xs max-w-xs">{i.message}</td>
                <td className="p-3">
                  <select
                    value={i.status}
                    onChange={async (e) => { await adminApi.updateInquiry(i.id, e.target.value, i.adminNotes || ''); load(); }}
                    className="rounded border border-slate-300 px-2 py-1 text-xs bg-white"
                  >
                    {['NEW', 'CONTACTED', 'ENROLLED', 'ARCHIVED'].map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const AdminMediaPage: React.FC = () => {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [title, setTitle] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [categoryLabel, setCategoryLabel] = useState('PHYSICAL DRILL');
  const [showOnHome, setShowOnHome] = useState(true);

  const load = () => adminApi.listMedia().then(setAssets).catch(() => {});
  useEffect(() => { load(); }, []);

  const addDrive = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminApi.addDriveMedia({ title, category: 'Gallery', categoryLabel, captionTitle: title, locationOrBatch: 'Pokhara Campus', showOnHome, fileUrl });
    setTitle(''); setFileUrl('');
    load();
  };

  return (
    <div className="space-y-6">
      <form onSubmit={addDrive} className="bg-white rounded-xl border border-slate-200 p-5 space-y-3 max-w-xl">
        <h2 className="font-bold text-ink">Add Gallery / Google Drive Media</h2>
        <input required placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
        <input required type="url" placeholder="Image or Drive URL" value={fileUrl} onChange={(e) => setFileUrl(e.target.value)} className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
        <div className="flex items-center gap-4">
          <input placeholder="Badge (e.g. DOKO CARRY)" value={categoryLabel} onChange={(e) => setCategoryLabel(e.target.value)} className="rounded border border-slate-300 px-3 py-2 text-sm" />
          <label className="text-xs font-semibold flex items-center gap-2"><input type="checkbox" checked={showOnHome} onChange={(e) => setShowOnHome(e.target.checked)} /> Show on Home</label>
        </div>
        <button type="submit" className="px-5 py-2 rounded bg-brand-crimson text-white text-xs font-bold">Save Media</button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {assets.map((a) => (
          <div key={a.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
            <img src={a.fileUrl} alt={a.title} className="h-36 w-full object-cover" />
            <div className="p-3 flex justify-between items-center text-xs">
              <span className="font-bold truncate">{a.captionTitle || a.title}</span>
              <button type="button" onClick={async () => { await adminApi.deleteMedia(a.id); load(); }} className="text-red-600 font-semibold">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const AdminSettingsPage: React.FC = () => {
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => { adminApi.getSettings().then(setSettings).catch(() => {}); }, []);
  if (!settings) return <div className="text-sm text-muted">Loading settings...</div>;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminApi.saveSettings(settings);
    setSaved(true);
  };

  return (
    <form onSubmit={submit} className="bg-white rounded-xl border border-slate-200 p-6 max-w-3xl space-y-4">
      <h1 className="font-heading text-2xl font-extrabold text-ink">Site Settings</h1>
      {saved && <div className="p-3 rounded bg-emerald-50 text-emerald-800 text-xs font-bold">Settings saved!</div>}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div><label className="block text-xs font-bold mb-1">Center Name</label><input value={settings.centerName} onChange={(e) => setSettings({ ...settings, centerName: e.target.value })} className="w-full rounded border px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-bold mb-1">Hotline Phone</label><input value={settings.hotlinePhone || ''} onChange={(e) => setSettings({ ...settings, hotlinePhone: e.target.value })} className="w-full rounded border px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-bold mb-1">Trainees Trained</label><input type="number" value={settings.statTraineesCount} onChange={(e) => setSettings({ ...settings, statTraineesCount: Number(e.target.value) })} className="w-full rounded border px-3 py-2 text-sm" /></div>
        <div><label className="block text-xs font-bold mb-1">Final Selections</label><input type="number" value={settings.statSelectionsCount} onChange={(e) => setSettings({ ...settings, statSelectionsCount: Number(e.target.value) })} className="w-full rounded border px-3 py-2 text-sm" /></div>
        <div className="sm:col-span-2"><label className="block text-xs font-bold mb-1">About Video Embed URL</label><input value={settings.aboutVideoUrl || ''} onChange={(e) => setSettings({ ...settings, aboutVideoUrl: e.target.value })} className="w-full rounded border px-3 py-2 text-sm" /></div>
      </div>
      <button type="submit" className="px-6 py-2.5 rounded bg-brand-crimson text-white text-sm font-bold">Save Settings</button>
    </form>
  );
};

export const AdminCrudPage: React.FC<{ resource: string; title: string }> = ({ resource, title }) => {
  const [items, setItems] = useState<Array<Record<string, any>>>([]);
  useEffect(() => { adminApi.list<Record<string, any>>(resource).then(setItems).catch(() => {}); }, [resource]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
      <h1 className="font-heading text-2xl font-extrabold text-ink mb-4">{title} ({items.length})</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-xs text-muted border-b"><th className="pb-2">ID</th><th className="pb-2">Title / Name</th><th className="pb-2 text-right">Action</th></tr></thead>
          <tbody className="divide-y">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="py-2.5 text-xs text-muted">#{item.id}</td>
                <td className="py-2.5 font-semibold">{item.title || item.authorName || item.fullName || item.quoteText}</td>
                <td className="py-2.5 text-right">
                  <button type="button" onClick={async () => { await adminApi.remove(resource, item.id); setItems(items.filter((x) => x.id !== item.id)); }} className="text-xs text-red-600 font-semibold">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
