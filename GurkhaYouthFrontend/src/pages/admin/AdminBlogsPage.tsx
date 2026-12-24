import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';

export const AdminBlogsPage: React.FC = () => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: '',
    track: 'BRITISH_ARMY',
    category: 'Intake Notice',
    excerpt: '',
    contentHtml: '',
    attachmentUrl: '',
    status: 'PUBLISHED'
  });

  const load = () => {
    adminApi.listBlogs().then(setBlogs).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminApi.createBlog(form);
    setForm({ ...form, title: '', excerpt: '', contentHtml: '', attachmentUrl: '' });
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-ink">Blogs &amp; Recruitment Notices</h1>
        <p className="text-sm text-slate-500">Publish force-tagged notices, guides, and downloadable PDFs.</p>
      </div>

      <form onSubmit={handleCreate} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4 text-sm">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Notice / Blog Title *" className="rounded-xl border border-slate-200 px-3 py-2" />
          <select value={form.track} onChange={(e) => setForm({ ...form, track: e.target.value })} className="rounded-xl border border-slate-200 px-3 py-2">
            <option value="BRITISH_ARMY">British Army</option>
            <option value="SINGAPORE_POLICE">Singapore Police</option>
            <option value="NEPAL_ARMY">Nepal Army</option>
            <option value="GENERAL">General</option>
          </select>
          <input required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Category" className="rounded-xl border border-slate-200 px-3 py-2" />
        </div>
        <input required value={form.excerpt} onChange={(e) => setForm({ ...form, excerpt: e.target.value })} placeholder="Short summary excerpt *" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
        <textarea required rows={3} value={form.contentHtml} onChange={(e) => setForm({ ...form, contentHtml: e.target.value })} placeholder="Full HTML/text body *" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
        <div className="flex flex-wrap gap-3 items-center justify-between">
          <input value={form.attachmentUrl} onChange={(e) => setForm({ ...form, attachmentUrl: e.target.value })} placeholder="Optional PDF attachment URL" className="flex-1 min-w-[240px] rounded-xl border border-slate-200 px-3 py-2" />
          <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#00B074] text-white text-xs font-bold uppercase tracking-wider">
            + Publish Notice
          </button>
        </div>
      </form>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100">
        {blogs.map((b) => (
          <div key={b.id} className="p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="font-bold text-ink">{b.title}</div>
              <div className="text-xs text-slate-400">{b.track} · {b.category} · {b.status}</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={async () => {
                  await adminApi.toggleBlogPublish(b.id);
                  load();
                }}
                className="px-3 py-1.5 rounded-lg bg-[#E7F8F0] text-[#00B074] text-xs font-bold"
              >
                {b.status === 'PUBLISHED' ? 'Set Draft' : 'Publish'}
              </button>
              <button
                type="button"
                onClick={async () => {
                  await adminApi.deleteBlog(b.id);
                  load();
                }}
                className="px-3 py-1.5 rounded-lg bg-[#FDECEC] text-[#FF5B5B] text-xs font-bold"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
