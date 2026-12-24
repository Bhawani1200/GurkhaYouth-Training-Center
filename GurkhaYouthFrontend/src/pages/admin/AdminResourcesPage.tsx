import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';

export const AdminResourcesPage: React.FC = () => {
  const [items, setItems] = useState<any[]>([]);
  const [form, setForm] = useState({
    title: '',
    description: '',
    track: 'BRITISH_ARMY',
    category: 'Mathematics',
    fileUrl: '',
    fileSizeLabel: '1.5 MB PDF',
    storageType: 'EXTERNAL_URL',
    active: true
  });

  const load = () => {
    adminApi.listResources().then(setItems).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    await adminApi.createResource(form);
    setForm({ ...form, title: '', description: '', fileUrl: '' });
    load();
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-ink">Free Study PDFs</h1>
        <p className="text-sm text-slate-500">Manage downloadable PDFs shown in the public Recruitment Hub.</p>
      </div>

      <form onSubmit={handleAdd} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm items-end">
        <div className="lg:col-span-2">
          <label className="block text-xs font-bold text-slate-500 mb-1">Resource Title *</label>
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Track</label>
          <select value={form.track} onChange={(e) => setForm({ ...form, track: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
            <option value="BRITISH_ARMY">British Army</option>
            <option value="SINGAPORE_POLICE">Singapore Police</option>
            <option value="NEPAL_ARMY">Nepal Army</option>
            <option value="ALL">All Tracks</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Category</label>
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
            <option value="English">English</option>
            <option value="Mathematics">Mathematics</option>
            <option value="IQ & Reasoning">IQ &amp; Reasoning</option>
            <option value="Interview Prep">Interview Prep</option>
            <option value="Physical Guide">Physical Guide</option>
          </select>
        </div>
        <div className="lg:col-span-2">
          <label className="block text-xs font-bold text-slate-500 mb-1">PDF URL / Google Drive Link *</label>
          <input required value={form.fileUrl} onChange={(e) => setForm({ ...form, fileUrl: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">File Size Label</label>
          <input value={form.fileSizeLabel} onChange={(e) => setForm({ ...form, fileSizeLabel: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
        </div>
        <button type="submit" className="py-2.5 rounded-xl bg-[#00B074] text-white text-xs font-bold uppercase tracking-wider">
          + Add Resource
        </button>
      </form>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100">
        {items.map((r) => (
          <div key={r.id} className="p-4 flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="font-bold text-ink">{r.title}</div>
              <div className="text-xs text-slate-400">{r.track} · {r.category} · {r.fileSizeLabel} · {r.downloadCount || 0} downloads</div>
            </div>
            <button
              type="button"
              onClick={async () => {
                await adminApi.deleteResource(r.id);
                load();
              }}
              className="px-3 py-1.5 rounded-lg bg-[#FDECEC] text-[#FF5B5B] text-xs font-bold"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
