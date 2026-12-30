import React, { useEffect, useMemo, useRef, useState } from 'react';
import { adminApi } from '../../services/api';
import type { GalleryItem } from '../../types';

const GALLERY_SECTIONS = [
  'Drill',
  'Education',
  'Test',
  'Entertainment',
  'Hike',
  'Conditioning'
] as const;

interface GalleryFormState {
  title: string;
  caption: string;
  category: string;
  locationOrBatch: string;
  imageUrl: string;
  sortOrder: number;
  showOnHome: boolean;
  active: boolean;
}

const EMPTY_FORM: GalleryFormState = {
  title: '',
  caption: '',
  category: GALLERY_SECTIONS[0],
  locationOrBatch: '',
  imageUrl: '',
  sortOrder: 1,
  showOnHome: true,
  active: true
};

export const AdminGalleryPage: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterSection, setFilterSection] = useState<string>('ALL');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<GalleryFormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const data = await adminApi.listGallery();
      setItems(data || []);
    } catch {
      setFeedback({ type: 'err', text: 'Failed to load gallery photos.' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setForm({ ...EMPTY_FORM, sortOrder: items.length + 1 });
  };

  const selectSectionForUpload = (sectionName: string, existing?: GalleryItem) => {
    if (existing) {
      handleEdit(existing);
      return;
    }
    setEditingId(null);
    setForm({
      ...EMPTY_FORM,
      category: sectionName,
      title: `${sectionName} Session`,
      sortOrder: GALLERY_SECTIONS.indexOf(sectionName as any) + 1 || items.length + 1,
      showOnHome: true,
      active: true
    });
    setFeedback({ type: 'ok', text: `Ready to add photo for "${sectionName}" section.` });
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleEdit = (item: GalleryItem) => {
    setEditingId(item.id);
    setForm({
      title: item.title || '',
      caption: item.caption || item.captionTitle || '',
      category: item.category || item.categoryLabel || GALLERY_SECTIONS[0],
      locationOrBatch: item.locationOrBatch || '',
      imageUrl: item.imageUrl || item.fileUrl || '',
      sortOrder: item.sortOrder ?? item.displayOrder ?? 1,
      showOnHome: item.showOnHome ?? true,
      active: item.active ?? true
    });
    setFeedback(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const fileToCompressedDataUrl = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Read failed'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => resolve(String(reader.result || ''));
        img.onload = () => {
          const maxDim = 1280;
          const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          if (!ctx) return resolve(String(reader.result || ''));
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.85));
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setSelectedFileName(file.name);
    setFeedback(null);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('title', form.title.trim() || form.category || file.name);
      fd.append('category', form.category || 'Drill');
      const uploaded = await adminApi.uploadMedia(fd);
      if (uploaded?.fileUrl) {
        setForm((prev) => ({
          ...prev,
          imageUrl: uploaded.fileUrl,
          title: prev.title.trim() || prev.category
        }));
        setFeedback({ type: 'ok', text: `Photo "${file.name}" selected and ready. Click Add/Update Photo to save.` });
      }
    } catch {
      try {
        const dataUrl = await fileToCompressedDataUrl(file);
        setForm((prev) => ({
          ...prev,
          imageUrl: dataUrl,
          title: prev.title.trim() || prev.category
        }));
        setFeedback({ type: 'ok', text: `Photo "${file.name}" loaded from device. Click Add/Update Photo to save.` });
      } catch {
        setFeedback({ type: 'err', text: 'Could not read selected image file.' });
      }
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.imageUrl.trim()) {
      setFeedback({ type: 'err', text: 'Please choose a photo from your device storage (or paste an image URL).' });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      const sectionCat = form.category.trim() || 'Drill';
      const payload = {
        title: form.title.trim() || sectionCat,
        caption: form.caption.trim() || null,
        category: sectionCat,
        locationOrBatch: form.locationOrBatch.trim() || null,
        imageUrl: form.imageUrl.trim(),
        sortOrder: Number(form.sortOrder) || 0,
        showOnHome: form.showOnHome,
        active: form.active
      };

      if (editingId != null) {
        await adminApi.updateGalleryItem(editingId, payload);
        setFeedback({ type: 'ok', text: `Updated "${payload.category}" gallery photo.` });
      } else {
        await adminApi.createGalleryItem(payload);
        setFeedback({ type: 'ok', text: `Added photo to "${payload.category}" section.` });
      }
      resetForm();
      await load();
    } catch (err: any) {
      setFeedback({ type: 'err', text: err?.response?.data?.message || 'Failed to save gallery photo.' });
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (item: GalleryItem) => {
    try {
      await adminApi.updateGalleryItem(item.id, {
        title: item.title,
        caption: item.caption || item.captionTitle || null,
        category: item.category || item.categoryLabel || 'Drill',
        locationOrBatch: item.locationOrBatch || null,
        imageUrl: item.imageUrl || item.fileUrl || '',
        sortOrder: item.sortOrder ?? item.displayOrder ?? 0,
        showOnHome: item.showOnHome,
        active: !item.active
      });
      await load();
    } catch {
      setFeedback({ type: 'err', text: 'Could not update visibility status.' });
    }
  };

  const handleDelete = async (item: GalleryItem) => {
    if (!window.confirm(`Delete gallery photo "${item.title}"?`)) return;
    try {
      await adminApi.deleteGalleryItem(item.id);
      if (editingId === item.id) resetForm();
      setFeedback({ type: 'ok', text: 'Gallery photo deleted.' });
      await load();
    } catch {
      setFeedback({ type: 'err', text: 'Failed to delete gallery photo.' });
    }
  };

  const filteredItems = useMemo(() => {
    if (filterSection === 'ALL') return items;
    return items.filter(
      (i) => (i.category || i.categoryLabel || '').toLowerCase() === filterSection.toLowerCase()
    );
  }, [items, filterSection]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink">
          Gallery Manager
        </h1>
        <p className="text-sm text-muted mt-1">
          Manage the 6 Training Ground sections (Drill, Education, Test, Entertainment, Hike, Conditioning) shown on the Homepage and Public Gallery.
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

      {/* 6 Homepage Gallery Section Slots */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 sm:p-6 shadow-sm space-y-4">
        <div>
          <h2 className="font-heading text-lg font-bold text-ink">
            6 Public Gallery Sections
          </h2>
          <p className="text-xs text-muted mt-0.5">
            Click any section below to add or update its photo for the Homepage &amp; Gallery.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {GALLERY_SECTIONS.map((sec, idx) => {
            const matched = items.find(
              (i) =>
                (i.category || i.categoryLabel || '').toLowerCase() === sec.toLowerCase() &&
                i.active
            ) || items.find((i) => (i.category || i.categoryLabel || '').toLowerCase() === sec.toLowerCase());

            return (
              <button
                key={sec}
                type="button"
                onClick={() => selectSectionForUpload(sec, matched)}
                className="group text-left rounded-xl border border-slate-200 hover:border-[#165B38] overflow-hidden bg-slate-50 transition-all flex flex-col"
              >
                <div className="w-full h-24 overflow-hidden shrink-0 bg-slate-200 relative">
                  {matched ? (
                    <img
                      src={matched.imageUrl || matched.fileUrl}
                      alt={sec}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[11px] font-bold text-slate-400">
                      + Add Photo
                    </div>
                  )}
                  <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded bg-black/65 text-white text-[10px] font-bold">
                    0{idx + 1}
                  </span>
                </div>
                <div className="p-2.5">
                  <div className="text-xs font-extrabold text-ink group-hover:text-[#165B38]">
                    {sec}
                  </div>
                  <div className="text-[11px] text-muted truncate">
                    {matched ? matched.title : 'No photo set'}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Add / Edit Photo Card */}
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6"
      >
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-lg font-bold text-ink">
              {editingId != null ? 'Edit Gallery Photo' : 'Add Photo to Section'}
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

          {/* Primary Device / Phone / Computer Storage Upload Picker */}
          <div>
            <label className="block text-sm font-semibold text-ink mb-1.5">
              Choose Photo from Phone or Computer Storage
            </label>
            <label className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-4 rounded-xl border-2 border-dashed border-[#165B38]/40 bg-[#E7F8F0]/40 hover:bg-[#E7F8F0]/70 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-lg bg-[#165B38] text-white flex items-center justify-center text-lg shrink-0">
                  📁
                </span>
                <div>
                  <div className="text-sm font-bold text-ink">
                    {uploading
                      ? 'Loading photo...'
                      : selectedFileName
                      ? `Selected: ${selectedFileName}`
                      : 'Browse Phone Gallery or Computer Files'}
                  </div>
                  <div className="text-xs text-muted">
                    Supports JPG, PNG, WebP (up to 15 MB)
                  </div>
                </div>
              </div>
              <span className="px-4 py-2 rounded-lg bg-[#165B38] text-white text-xs font-bold shrink-0">
                {uploading ? 'Uploading...' : 'Select Image'}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-ink mb-1">Gallery Section (Optional)</label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
              >
                {GALLERY_SECTIONS.map((sec) => (
                  <option key={sec} value={sec}>
                    {sec}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink mb-1">Photo Title (Optional)</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Optional (defaults to section name)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-ink mb-1">Caption / Subtitle (Optional)</label>
              <input
                type="text"
                value={form.caption}
                onChange={(e) => setForm({ ...form, caption: e.target.value })}
                placeholder="Optional caption..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-ink mb-1">Location / Batch (Optional)</label>
              <input
                type="text"
                value={form.locationOrBatch}
                onChange={(e) => setForm({ ...form, locationOrBatch: e.target.value })}
                placeholder="Optional location or batch..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-9">
              <label className="block text-sm font-semibold text-ink mb-1">
                Selected Photo (Choose from Storage or Paste URL)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={form.imageUrl}
                  onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                  placeholder="Selected file path or /images/..."
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
                />
                <label className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-ink text-xs font-bold cursor-pointer shrink-0 flex items-center">
                  {uploading ? 'Uploading...' : 'Browse Storage'}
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
            <div className="sm:col-span-3">
              <label className="block text-sm font-semibold text-ink mb-1">Sort Order (Optional)</label>
              <input
                type="number"
                min={0}
                value={form.sortOrder}
                onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
            <div className="flex flex-wrap items-center gap-5">
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.active}
                  onChange={(e) => setForm({ ...form, active: e.target.checked })}
                  className="w-4 h-4 accent-[#165B38] rounded"
                />
                <span className="text-sm font-medium text-ink">Active (Public)</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.showOnHome}
                  onChange={(e) => setForm({ ...form, showOnHome: e.target.checked })}
                  className="w-4 h-4 accent-[#165B38] rounded"
                />
                <span className="text-sm font-medium text-ink">Show on Homepage</span>
              </label>
            </div>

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
                className="px-5 py-2.5 rounded-xl bg-[#165B38] hover:bg-[#11472c] disabled:opacity-60 text-white text-sm font-bold shadow-sm transition-colors"
              >
                {saving ? 'Saving...' : editingId != null ? 'Update Photo' : 'Add Photo'}
              </button>
            </div>
          </div>
        </div>

        {/* Live Framed Preview */}
        <div className="lg:col-span-4 flex flex-col">
          <span className="text-xs font-bold uppercase tracking-wider text-muted mb-2">
            Live Photo Preview
          </span>
          <div className="w-full h-56 rounded-xl overflow-hidden shrink-0 bg-slate-100 border border-slate-200 relative">
            {form.imageUrl ? (
              <img
                src={form.imageUrl}
                alt={form.title || 'Preview'}
                className="w-full h-full object-cover object-top"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-xs font-semibold text-slate-400">
                Upload or paste an image URL to preview
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/75 to-transparent text-white">
              <div className="text-[11px] font-semibold text-white/80">{form.category}</div>
              <div className="font-heading text-sm font-bold truncate">
                {form.caption || form.title || 'Photo Title'}
              </div>
            </div>
          </div>
        </div>
      </form>

      {/* Filter & Gallery Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-heading text-lg font-bold text-ink">
            All Gallery Photos ({filteredItems.length})
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {['ALL', ...GALLERY_SECTIONS].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setFilterSection(sec)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  filterSection === sec
                    ? 'bg-[#E7F8F0] text-[#165B38]'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {sec === 'ALL' ? 'All Sections' : sec}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center text-sm text-muted">
            Loading gallery photos...
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-100 p-10 text-center text-sm text-muted">
            No gallery photos in this section yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col justify-between h-full"
              >
                <div>
                  <div className="w-full h-52 overflow-hidden shrink-0 bg-slate-100 relative">
                    <img
                      src={item.imageUrl || item.fileUrl}
                      alt={item.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          item.active ? 'bg-[#165B38] text-white' : 'bg-slate-700 text-white'
                        }`}
                      >
                        {item.active ? 'Active' : 'Hidden'}
                      </span>
                      {item.showOnHome && (
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-[#E7F8F0] text-[#165B38]">
                          Homepage
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-white/90 text-ink">
                        #{item.sortOrder ?? 0}
                      </span>
                    </div>
                  </div>

                  <div className="p-4">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-brand-crimson/10 text-brand-crimson mb-1.5">
                      {item.category || item.categoryLabel}
                    </span>
                    <h3 className="font-heading text-base font-extrabold text-ink">
                      {item.title}
                    </h3>
                    {(item.caption || item.captionTitle) && (
                      <p className="text-xs text-muted mt-1">{item.caption || item.captionTitle}</p>
                    )}
                    {item.locationOrBatch && (
                      <p className="text-[11px] text-slate-400 mt-1">{item.locationOrBatch}</p>
                    )}
                  </div>
                </div>

                <div className="px-4 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => handleToggleActive(item)}
                    className="text-xs font-semibold text-slate-600 hover:text-[#165B38]"
                  >
                    {item.active ? 'Hide' : 'Publish'}
                  </button>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="px-3 py-1.5 rounded-lg bg-[#E7F8F0] text-[#165B38] hover:bg-[#165B38] hover:text-white text-xs font-bold transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white text-xs font-bold transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
