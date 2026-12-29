import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';
import type { Testimonial } from '../../types';

const PROGRAM_OPTIONS = [
  'British Army',
  'Singapore Police Force',
  'Nepal Army',
  'Bootcamp'
];

interface FormState {
  authorName: string;
  selectedProgram: string;
  batchOrRank: string;
  photoUrl: string;
  quoteText: string;
  isActive: boolean;
}

const EMPTY_FORM: FormState = {
  authorName: '',
  selectedProgram: PROGRAM_OPTIONS[0],
  batchOrRank: '',
  photoUrl: '',
  quoteText: '',
  isActive: true
};

function getInitials(name?: string): string {
  if (!name) return 'GY';
  const parts = name.trim().split(/\s+/);
  return (
    parts
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'GY'
  );
}

const FramedPhoto: React.FC<{ src?: string; name?: string; className?: string }> = ({
  src,
  name,
  className = 'w-20 h-20 rounded-xl'
}) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  return (
    <div className={`${className} overflow-hidden shrink-0 bg-slate-100 border border-slate-200`}>
      {src && !imgError ? (
        <img
          src={src}
          alt={name || 'Candidate'}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <div className="w-full h-full bg-[#165B38] text-white flex items-center justify-center font-heading font-bold text-lg">
          {getInitials(name)}
        </div>
      )}
    </div>
  );
};

export const AdminTestimonialsPage: React.FC = () => {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [bgUrl, setBgUrl] = useState('/images/field.jpg');
  const [bgSaving, setBgSaving] = useState(false);
  const [bgUploading, setBgUploading] = useState(false);
  const [bgToast, setBgToast] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  // Inline editing state inside Existing Testimonials cards
  const [inlineId, setInlineId] = useState<number | null>(null);
  const [inlineForm, setInlineForm] = useState<FormState>(EMPTY_FORM);
  const [inlineSaving, setInlineSaving] = useState(false);
  const [inlineUploading, setInlineUploading] = useState(false);

  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.listTestimonials();
      setItems(data || []);
    } catch {
      setFeedback({ type: 'err', text: 'Failed to load testimonials.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    adminApi
      .getSettings()
      .then((s) => {
        if (s?.testimonialsBgUrl !== undefined && s?.testimonialsBgUrl !== null) {
          setBgUrl(s.testimonialsBgUrl);
        }
      })
      .catch(() => {});
  }, []);

  const uploadPhoto = async (file: File, titleHint: string): Promise<string | null> => {
    const fd = new FormData();
    fd.append('file', file);
    fd.append('title', titleHint || file.name);
    fd.append('category', 'Testimonials');
    const uploaded = await adminApi.uploadMedia(fd);
    return uploaded?.fileUrl || null;
  };

  const handleBgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBgUploading(true);
    try {
      const url = await uploadPhoto(file, 'Testimonials Section Background');
      if (url) {
        setBgUrl(url);
        setBgToast('Background image uploaded. Click "Save Background" to apply.');
      }
    } catch {
      setFeedback({ type: 'err', text: 'Background upload failed. You can paste a direct image URL instead.' });
    } finally {
      setBgUploading(false);
      e.target.value = '';
    }
  };

  const handleSaveBackground = async (e: React.FormEvent) => {
    e.preventDefault();
    setBgSaving(true);
    setBgToast(null);
    try {
      const current = await adminApi.getSettings();
      await adminApi.saveSettings({ ...current, testimonialsBgUrl: bgUrl.trim() || '' });
      setBgToast('Testimonials background image saved!');
      window.setTimeout(() => setBgToast(null), 4000);
    } catch {
      setFeedback({ type: 'err', text: 'Failed to save background image.' });
    } finally {
      setBgSaving(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadPhoto(file, form.authorName);
      if (url) {
        setForm((prev) => ({ ...prev, photoUrl: url }));
        setFeedback({ type: 'ok', text: 'Photo uploaded successfully.' });
      }
    } catch {
      setFeedback({ type: 'err', text: 'Upload failed. You can paste a direct image URL instead.' });
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleInlineFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setInlineUploading(true);
    try {
      const url = await uploadPhoto(file, inlineForm.authorName);
      if (url) {
        setInlineForm((prev) => ({ ...prev, photoUrl: url }));
        setFeedback({ type: 'ok', text: 'Photo uploaded successfully.' });
      }
    } catch {
      setFeedback({ type: 'err', text: 'Upload failed. You can paste a direct image URL instead.' });
    } finally {
      setInlineUploading(false);
      e.target.value = '';
    }
  };

  const buildPayload = (f: FormState, displayOrder?: number) => ({
    authorName: f.authorName.trim(),
    selectedProgram: f.selectedProgram,
    preparationLabel: f.selectedProgram,
    roleOrSelectionTag: f.batchOrRank.trim()
      ? `${f.selectedProgram} • ${f.batchOrRank.trim()}`
      : f.selectedProgram,
    batchOrRank: f.batchOrRank.trim() || null,
    photoUrl: f.photoUrl.trim() || null,
    avatarUrl: f.photoUrl.trim() || null,
    quoteText: f.quoteText.trim(),
    rating: 5,
    displayOrder: displayOrder ?? 0,
    featured: true,
    active: f.isActive,
    isActive: f.isActive
  });

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.authorName.trim() || !form.quoteText.trim()) {
      setFeedback({ type: 'err', text: 'Full Name and Words Spoken are required.' });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      await adminApi.createTestimonial(buildPayload(form, items.length + 1));
      setFeedback({ type: 'ok', text: 'Testimonial added successfully.' });
      setForm(EMPTY_FORM);
      await load();
    } catch (err: any) {
      setFeedback({ type: 'err', text: err?.response?.data?.message || 'Failed to add testimonial.' });
    } finally {
      setSaving(false);
    }
  };

  const startInlineEdit = (t: Testimonial) => {
    const prog = t.selectedProgram || t.roleOrSelectionTag || t.preparationLabel || PROGRAM_OPTIONS[0];
    setInlineId(t.id);
    setInlineForm({
      authorName: t.authorName || '',
      selectedProgram: PROGRAM_OPTIONS.includes(prog) ? prog : PROGRAM_OPTIONS[0],
      batchOrRank: t.batchOrRank || '',
      photoUrl: t.photoUrl || t.avatarUrl || '',
      quoteText: t.quoteText || '',
      isActive: t.isActive ?? t.active ?? true
    });
    setFeedback(null);
  };

  const handleInlineSave = async (t: Testimonial) => {
    if (!inlineForm.authorName.trim() || !inlineForm.quoteText.trim()) {
      setFeedback({ type: 'err', text: 'Full Name and Words Spoken are required.' });
      return;
    }

    setInlineSaving(true);
    setFeedback(null);
    try {
      await adminApi.updateTestimonial(t.id, buildPayload(inlineForm, t.displayOrder));
      setInlineId(null);
      setFeedback({ type: 'ok', text: `Updated testimonial for ${inlineForm.authorName.trim()}.` });
      await load();
    } catch (err: any) {
      setFeedback({ type: 'err', text: err?.response?.data?.message || 'Failed to update testimonial.' });
    } finally {
      setInlineSaving(false);
    }
  };

  const handleDelete = async (t: Testimonial) => {
    if (!window.confirm(`Delete testimonial by ${t.authorName || 'this candidate'}?`)) return;
    try {
      await adminApi.deleteTestimonial(t.id);
      if (inlineId === t.id) setInlineId(null);
      setFeedback({ type: 'ok', text: 'Testimonial deleted.' });
      await load();
    } catch {
      setFeedback({ type: 'err', text: 'Failed to delete testimonial.' });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink">
          Testimonials Manager
        </h1>
        <p className="text-base text-muted mt-1">
          Add new candidate success stories or edit any existing testimonial directly below.
        </p>
      </div>

      {feedback && (
        <div
          className={`px-4 py-3 rounded-xl border text-base font-medium ${
            feedback.type === 'ok'
              ? 'bg-[#E7F8F0] border-[#165B38]/20 text-[#165B38]'
              : 'bg-red-50 border-red-200 text-red-700'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Section Background Image Card */}
      <form
        onSubmit={handleSaveBackground}
        className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h2 className="font-heading text-xl font-bold text-ink">Section Background Image</h2>
            <p className="text-sm text-muted">
              This image stays fixed behind the Testimonials section while cards scroll over it.
            </p>
          </div>
          {bgToast && (
            <span className="px-3 py-1.5 rounded-lg bg-[#E7F8F0] text-[#165B38] text-xs font-bold">
              {bgToast}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
          <div className="lg:col-span-7 space-y-3">
            <label className="block text-sm font-semibold text-ink">Background Image URL</label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={bgUrl}
                onChange={(e) => setBgUrl(e.target.value)}
                placeholder="/images/field.jpg or https://..."
                className="flex-1 min-w-0 px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
              />
              <label className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-ink text-xs font-bold cursor-pointer shrink-0 flex items-center justify-center">
                {bgUploading ? 'Uploading...' : 'Upload Image'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleBgUpload}
                  disabled={bgUploading}
                  className="hidden"
                />
              </label>
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="submit"
                disabled={bgSaving}
                className="px-5 py-2.5 rounded-xl bg-[#165B38] hover:bg-[#11472c] disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-colors"
              >
                {bgSaving ? 'Saving...' : 'Save Background'}
              </button>
              {bgUrl && (
                <button
                  type="button"
                  onClick={() => setBgUrl('')}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-muted hover:bg-slate-50"
                >
                  Remove Image
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-32 w-full rounded-lg overflow-hidden relative bg-slate-900 border border-slate-200">
              {bgUrl ? (
                <img
                  src={bgUrl}
                  alt="Testimonials background preview"
                  className="absolute inset-0 w-full h-full object-cover object-center"
                />
              ) : null}
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-900/75 to-slate-950/85" />
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#EAB923]">
                  SUCCESS STORIES
                </span>
                <p className="font-heading text-base font-extrabold text-white mt-0.5">
                  Selected Recruits Who Trained With Us
                </p>
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Top Add New Testimonial Form Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6 shadow-sm">
        <h2 className="font-heading text-xl font-bold text-ink mb-4">Add New Testimonial</h2>

        <form onSubmit={handleCreate} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div className="lg:col-span-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-semibold text-ink mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  value={form.authorName}
                  onChange={(e) => setForm({ ...form, authorName: e.target.value })}
                  placeholder="e.g. Rohan Gurung"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                />
              </div>
              <div>
                <label className="block text-base font-semibold text-ink mb-1.5">Selected Program / Force *</label>
                <select
                  value={form.selectedProgram}
                  onChange={(e) => setForm({ ...form, selectedProgram: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base bg-white focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                >
                  {PROGRAM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-base font-semibold text-ink mb-1.5">
                  Batch / Intake / Credential
                </label>
                <input
                  type="text"
                  value={form.batchOrRank}
                  onChange={(e) => setForm({ ...form, batchOrRank: e.target.value })}
                  placeholder="Intake 2026 • Pokhara Batch"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                />
              </div>
              <div>
                <label className="block text-base font-semibold text-ink mb-1.5">Photo (URL or Upload)</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={form.photoUrl}
                    onChange={(e) => setForm({ ...form, photoUrl: e.target.value })}
                    placeholder="https://... or /uploads/..."
                    className="flex-1 min-w-0 px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
                  />
                  <label className="px-4 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-ink text-sm font-bold cursor-pointer shrink-0 flex items-center">
                    {uploading ? '...' : 'Upload'}
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      disabled={uploading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-base font-semibold text-ink mb-1.5">Words Spoken *</label>
              <textarea
                required
                rows={3}
                value={form.quoteText}
                onChange={(e) => setForm({ ...form, quoteText: e.target.value })}
                placeholder="Write the candidate's words..."
                className="w-full px-4 py-3 rounded-xl border border-slate-200 text-base focus:outline-none focus:ring-2 focus:ring-brand-accent/40"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="w-5 h-5 accent-[#165B38] rounded"
                />
                <span className="text-base font-medium text-ink">Display on Public Website</span>
              </label>

              <button
                type="submit"
                disabled={saving}
                className="px-6 py-3 rounded-xl bg-brand-crimson hover:bg-brand-crimson/90 disabled:opacity-60 text-white text-base font-bold shadow-sm transition-colors"
              >
                {saving ? 'Adding...' : 'Add Testimonial'}
              </button>
            </div>
          </div>

          {/* Live Fixed-Size Preview */}
          <div className="lg:col-span-4 bg-slate-50 rounded-xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-muted block mb-3">
                Live Photo & Card Preview
              </span>
              <div className="flex items-center gap-3.5 mb-3">
                <FramedPhoto src={form.photoUrl} name={form.authorName} className="w-20 h-20 rounded-xl" />
                <div className="min-w-0">
                  <div className="font-heading text-lg font-bold text-ink truncate">
                    {form.authorName || 'Candidate Name'}
                  </div>
                  <div className="text-sm font-semibold text-brand-crimson truncate">
                    {form.selectedProgram}
                  </div>
                  {form.batchOrRank && (
                    <div className="text-xs text-muted truncate mt-0.5">{form.batchOrRank}</div>
                  )}
                </div>
              </div>
              <p className="text-sm text-muted leading-relaxed line-clamp-4">
                “{form.quoteText || 'Words spoken by the candidate will appear here...'}”
              </p>
            </div>
            <div className="mt-3 pt-2 border-t border-slate-200 text-xs font-semibold text-muted">
              Visibility: {form.isActive ? 'Visible on Public Site' : 'Hidden'}
            </div>
          </div>
        </form>
      </div>

      {/* Existing Testimonials List (Inline Editable Cards) */}
      <div>
        <h2 className="font-heading text-xl font-bold text-ink mb-4">
          Existing Testimonials ({items.length})
        </h2>

        {loading ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-base text-muted">
            Loading testimonials...
          </div>
        ) : items.length === 0 ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 text-center text-base text-muted">
            No testimonials yet. Use the form above to add one.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((t) => {
              const photo = t.photoUrl || t.avatarUrl;
              const program = t.selectedProgram || t.preparationLabel;
              const visible = t.isActive ?? t.active;
              const isEditingThis = inlineId === t.id;

              if (isEditingThis) {
                return (
                  <div
                    key={t.id}
                    className="bg-white rounded-xl border-2 border-[#165B38] p-5 shadow-md flex flex-col justify-between h-full space-y-3"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <FramedPhoto
                          src={inlineForm.photoUrl}
                          name={inlineForm.authorName}
                          className="w-16 h-16 rounded-xl"
                        />
                        <div className="flex-1 min-w-0">
                          <label className="block text-xs font-bold text-muted mb-1">Full Name *</label>
                          <input
                            type="text"
                            value={inlineForm.authorName}
                            onChange={(e) => setInlineForm({ ...inlineForm, authorName: e.target.value })}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Selected Program *</label>
                        <select
                          value={inlineForm.selectedProgram}
                          onChange={(e) => setInlineForm({ ...inlineForm, selectedProgram: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
                        >
                          {PROGRAM_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Batch / Intake</label>
                        <input
                          type="text"
                          value={inlineForm.batchOrRank}
                          onChange={(e) => setInlineForm({ ...inlineForm, batchOrRank: e.target.value })}
                          placeholder="Intake 2026 • Pokhara Batch"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Photo (URL or Upload)</label>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={inlineForm.photoUrl}
                            onChange={(e) => setInlineForm({ ...inlineForm, photoUrl: e.target.value })}
                            placeholder="https://... or /uploads/..."
                            className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
                          />
                          <label className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-ink text-xs font-bold cursor-pointer shrink-0 flex items-center">
                            {inlineUploading ? '...' : 'Upload'}
                            <input
                              type="file"
                              accept="image/*"
                              onChange={handleInlineFileUpload}
                              disabled={inlineUploading}
                              className="hidden"
                            />
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-muted mb-1">Words Spoken *</label>
                        <textarea
                          rows={3}
                          value={inlineForm.quoteText}
                          onChange={(e) => setInlineForm({ ...inlineForm, quoteText: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
                        />
                      </div>

                      <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={inlineForm.isActive}
                          onChange={(e) => setInlineForm({ ...inlineForm, isActive: e.target.checked })}
                          className="w-4 h-4 accent-[#165B38] rounded"
                        />
                        <span className="text-sm font-medium text-ink">Display on Public Website</span>
                      </label>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setInlineId(null)}
                        className="px-3.5 py-2 rounded-lg border border-slate-200 text-sm font-semibold text-muted hover:bg-slate-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={inlineSaving}
                        onClick={() => handleInlineSave(t)}
                        className="px-4 py-2 rounded-lg bg-[#165B38] hover:bg-[#11472c] disabled:opacity-60 text-white text-sm font-bold transition-colors"
                      >
                        {inlineSaving ? 'Saving...' : 'Save Changes'}
                      </button>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={t.id}
                  className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <FramedPhoto src={photo} name={t.authorName} className="w-16 h-16 rounded-xl" />
                        <div className="min-w-0">
                          <h3 className="font-heading text-lg font-bold text-ink truncate">
                            {t.authorName || 'Candidate'}
                          </h3>
                          <span className="inline-block text-sm font-semibold text-brand-crimson truncate max-w-full">
                            {program}
                          </span>
                          {t.batchOrRank && (
                            <p className="text-xs text-muted truncate">{t.batchOrRank}</p>
                          )}
                        </div>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-bold shrink-0 ${
                          visible
                            ? 'bg-[#E7F8F0] text-[#165B38]'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {visible ? 'Visible' : 'Hidden'}
                      </span>
                    </div>

                    <p className="text-base text-muted leading-relaxed line-clamp-4">
                      “{t.quoteText}”
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                    <button
                      type="button"
                      onClick={() => startInlineEdit(t)}
                      className="px-4 py-2 rounded-lg bg-[#165B38]/10 text-[#165B38] hover:bg-[#165B38] hover:text-white text-sm font-bold transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(t)}
                      className="px-4 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-sm font-bold transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
