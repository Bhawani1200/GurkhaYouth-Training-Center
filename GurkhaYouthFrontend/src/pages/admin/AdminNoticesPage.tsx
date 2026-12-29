import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';
import type { Notice } from '../../types';

const CATEGORY_OPTIONS = [
  { value: 'BRITISH_ARMY', label: 'British Army' },
  { value: 'SINGAPORE_POLICE', label: 'Singapore Police Force' },
  { value: 'NEPAL_ARMY', label: 'Nepal Army' },
  { value: 'GENERAL', label: 'General / Center Update' }
];

interface NoticeFormState {
  title: string;
  category: string;
  excerpt: string;
  contentHtml: string;
  attachmentUrl: string;
  published: boolean;
}

const EMPTY_FORM: NoticeFormState = {
  title: '',
  category: 'BRITISH_ARMY',
  excerpt: '',
  contentHtml: '',
  attachmentUrl: '',
  published: true
};

export const AdminNoticesPage: React.FC = () => {
  const [items, setItems] = useState<Notice[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<NoticeFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.list<Notice>('notices');
      setItems(data || []);
    } catch {
      setFeedback({ type: 'err', text: 'Failed to load notices.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleEdit = (n: Notice) => {
    setEditingId(n.id);
    setForm({
      title: n.title || '',
      category: n.category || n.track || 'GENERAL',
      excerpt: n.excerpt || '',
      contentHtml: n.contentHtml || '',
      attachmentUrl: n.attachmentUrl || '',
      published: n.status !== 'DRAFT'
    });
    setFeedback(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.excerpt.trim() || !form.contentHtml.trim()) {
      setFeedback({ type: 'err', text: 'Title, 1-Line Summary, and Full Notice Content are required.' });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      const payload = {
        title: form.title.trim(),
        category: form.category,
        excerpt: form.excerpt.trim(),
        contentHtml: form.contentHtml.trim(),
        attachmentUrl: form.attachmentUrl.trim() || null,
        status: form.published ? 'PUBLISHED' : 'DRAFT'
      };

      if (editingId != null) {
        await adminApi.update('notices', editingId, payload);
        setFeedback({ type: 'ok', text: 'Notice updated successfully.' });
      } else {
        await adminApi.create('notices', payload);
        setFeedback({ type: 'ok', text: 'Notice published successfully.' });
      }
      resetForm();
      await load();
    } catch (err: any) {
      setFeedback({ type: 'err', text: err?.response?.data?.message || 'Failed to save notice.' });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (n: Notice) => {
    if (!window.confirm(`Delete notice "${n.title}"?`)) return;
    try {
      await adminApi.remove('notices', n.id);
      if (editingId === n.id) resetForm();
      setFeedback({ type: 'ok', text: 'Notice deleted.' });
      await load();
    } catch {
      setFeedback({ type: 'err', text: 'Failed to delete notice.' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink">
          Recruitment Notices Manager
        </h1>
        <p className="text-sm text-muted mt-1">
          Publish official intake updates and PDF attachments that appear in the public Candidate Desk drawer.
        </p>
      </div>

      {feedback && (
        <div
          className={`px-4 py-3 rounded-xl border text-sm font-medium ${
            feedback.type === 'ok'
              ? 'bg-[#E7F8F0] border-[#165B38]/20 text-[#165B38]'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Add / Edit Notice Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-lg font-bold text-ink">
            {editingId != null ? 'Edit Notice' : 'Create New Notice'}
          </h2>
          {editingId != null && (
            <button
              type="button"
              onClick={resetForm}
              className="text-xs font-semibold text-muted hover:text-ink underline"
            >
              Cancel Edit
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-ink mb-1">Notice Title *</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="e.g. British Army Intake 2027 Registration Dates"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1">Force / Category *</label>
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
            >
              {CATEGORY_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-ink mb-1">
              1-Line Summary (Outer UI) *
            </label>
            <input
              type="text"
              required
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              placeholder="Short summary shown in the notice list..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-ink mb-1">
              PDF Attachment URL (Optional)
            </label>
            <input
              type="text"
              value={form.attachmentUrl}
              onChange={(e) => setForm({ ...form, attachmentUrl: e.target.value })}
              placeholder="https://... or /uploads/notice.pdf"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-ink mb-1">
            Full Notice Content (Inner Slide-Over Drawer, HTML or Plain Text) *
          </label>
          <textarea
            required
            rows={5}
            value={form.contentHtml}
            onChange={(e) => setForm({ ...form, contentHtml: e.target.value })}
            placeholder="<p>Detailed recruitment schedule, required documents, and reporting times...</p>"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="w-4 h-4 accent-[#165B38] rounded"
            />
            <span className="text-sm font-medium text-ink">Published (Visible in Public Drawer)</span>
          </label>

          <div className="flex items-center gap-2.5">
            {editingId != null && (
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-muted hover:bg-slate-50"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-brand-crimson hover:bg-brand-crimson/90 disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-colors"
            >
              {saving ? 'Saving...' : editingId != null ? 'Update Notice' : 'Publish Notice'}
            </button>
          </div>
        </div>
      </form>

      {/* Existing Notices */}
      <div className="space-y-3">
        <h2 className="font-heading text-lg font-bold text-ink">
          All Notices ({items.length})
        </h2>

        {loading ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-muted">
            Loading notices...
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-sm text-muted">
            No notices published yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {items.map((n) => (
              <div
                key={n.id}
                className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-brand-crimson/10 text-brand-crimson">
                      {n.category}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        n.status !== 'DRAFT'
                          ? 'bg-[#E7F8F0] text-[#165B38]'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {n.status || 'PUBLISHED'}
                    </span>
                  </div>
                  <h3 className="font-heading text-base font-extrabold text-ink">{n.title}</h3>
                  <p className="text-sm text-muted mt-1 line-clamp-2">{n.excerpt}</p>
                  {n.attachmentUrl && (
                    <a
                      href={n.attachmentUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-block mt-2 text-xs font-semibold text-[#165B38] hover:underline"
                    >
                      📎 PDF Attachment
                    </a>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(n)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#165B38]/10 text-[#165B38] hover:bg-[#165B38] hover:text-white text-xs font-bold transition-colors"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(n)}
                    className="px-3.5 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-xs font-bold transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
