import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';

interface WeeklyPaper {
  id: number;
  title: string;
  weekLabel: string;
  targetForce: string;
  durationMinutes: number;
  paperPdfUrl: string;
  answerPdfUrl?: string;
  answerReleaseAt: string;
  published: boolean;
}

const EMPTY_PAPER = {
  title: '',
  weekLabel: 'Week 15',
  targetForce: 'BRITISH_ARMY',
  durationMinutes: 40,
  paperPdfUrl: '',
  answerPdfUrl: '',
  answerReleaseAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().slice(0, 16),
  published: true
};

export const AdminWeeklyPapersPage: React.FC = () => {
  const [papers, setPapers] = useState<WeeklyPaper[]>([]);
  const [editing, setEditing] = useState<WeeklyPaper | null>(null);
  const [form, setForm] = useState(EMPTY_PAPER);
  const [msg, setMsg] = useState<string | null>(null);

  const load = () => {
    adminApi.listWeeklyPapers().then(setPapers).catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      ...form,
      durationMinutes: Number(form.durationMinutes),
      answerReleaseAt: new Date(form.answerReleaseAt).toISOString()
    };
    if (editing) {
      await adminApi.updateWeeklyPaper(editing.id, payload);
      setMsg('Weekly paper updated.');
    } else {
      await adminApi.createWeeklyPaper(payload);
      setMsg('Weekly paper published to public hub.');
    }
    setEditing(null);
    setForm(EMPTY_PAPER);
    load();
  };

  const startEdit = (p: WeeklyPaper) => {
    setEditing(p);
    setForm({
      title: p.title,
      weekLabel: p.weekLabel,
      targetForce: p.targetForce,
      durationMinutes: p.durationMinutes,
      paperPdfUrl: p.paperPdfUrl,
      answerPdfUrl: p.answerPdfUrl || '',
      answerReleaseAt: p.answerReleaseAt ? new Date(p.answerReleaseAt).toISOString().slice(0, 16) : EMPTY_PAPER.answerReleaseAt,
      published: p.published
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl font-extrabold text-ink">Weekly Papers Manager</h1>
        <p className="text-sm sm:text-base text-slate-500 mt-1">
          Post weekly practice PDFs and schedule automatic model answer release times for the public frontend.
        </p>
      </div>

      {msg && <div className="p-4 rounded-xl bg-[#E7F8F0] text-[#165B38] text-sm font-bold">{msg}</div>}

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 sm:p-8 space-y-4 text-sm">
        <h2 className="font-heading font-extrabold text-lg text-ink">
          {editing ? 'Edit Weekly Paper' : '+ Post New Weekly Paper'}
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="lg:col-span-2">
            <label className="block text-xs font-bold text-slate-500 mb-1">Paper Title *</label>
            <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Week 15 — British Army English & Math" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Week Label *</label>
            <input required value={form.weekLabel} onChange={(e) => setForm({ ...form, weekLabel: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Target Force</label>
            <select value={form.targetForce} onChange={(e) => setForm({ ...form, targetForce: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5">
              <option value="BRITISH_ARMY">British Army</option>
              <option value="SINGAPORE_POLICE">Singapore Police</option>
              <option value="NEPAL_ARMY">Nepal Army</option>
              <option value="ALL">All Forces</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Duration (mins)</label>
            <input type="number" min={5} required value={form.durationMinutes} onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Answer Release DateTime *</label>
            <input type="datetime-local" required value={form.answerReleaseAt} onChange={(e) => setForm({ ...form, answerReleaseAt: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
          </div>
          <div className="lg:col-span-2">
            <label className="block text-xs font-bold text-slate-500 mb-1">Question Paper PDF URL *</label>
            <input required value={form.paperPdfUrl} onChange={(e) => setForm({ ...form, paperPdfUrl: e.target.value })} placeholder="https://..." className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
          </div>
          <div className="lg:col-span-2">
            <label className="block text-xs font-bold text-slate-500 mb-1">Answer Key PDF URL</label>
            <input value={form.answerPdfUrl} onChange={(e) => setForm({ ...form, answerPdfUrl: e.target.value })} placeholder="https://..." className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
          </div>
          <div className="flex items-center gap-3 pt-4">
            <label className="inline-flex items-center gap-2 font-bold text-ink cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => setForm({ ...form, published: e.target.checked })} className="accent-[#165B38] w-4 h-4" />
              <span>Published Live</span>
            </label>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            {editing && (
              <button type="button" onClick={() => { setEditing(null); setForm(EMPTY_PAPER); }} className="px-4 py-2.5 rounded-xl bg-slate-100 text-xs font-bold text-slate-600">
                Cancel
              </button>
            )}
            <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#165B38] hover:bg-[#00B074] text-white text-xs font-bold uppercase tracking-wider">
              {editing ? 'Update Paper' : 'Publish Paper'}
            </button>
          </div>
        </div>
      </form>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100">
        {papers.map((p) => (
          <div key={p.id} className="p-5 flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-[#E7F8F0] text-[#165B38] text-xs font-bold">{p.weekLabel}</span>
                <span className="px-2.5 py-0.5 rounded-md bg-[#E8F4FD] text-[#2563EB] text-xs font-bold">{p.targetForce.replace('_', ' ')}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${p.published ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-500'}`}>
                  {p.published ? 'Published' : 'Draft'}
                </span>
              </div>
              <div className="font-heading font-bold text-base text-ink mt-1.5">{p.title}</div>
              <div className="text-xs text-slate-400 mt-0.5">
                {p.durationMinutes} mins · Answers unlock: {new Date(p.answerReleaseAt).toLocaleString()}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => startEdit(p)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-ink">
                Edit
              </button>
              <button
                type="button"
                onClick={async () => {
                  await adminApi.deleteWeeklyPaper(p.id);
                  load();
                }}
                className="px-4 py-2 rounded-xl bg-[#FDECEC] text-[#C81E2B] text-xs font-bold"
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
