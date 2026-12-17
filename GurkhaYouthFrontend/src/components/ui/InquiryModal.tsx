import React, { useState } from 'react';
import { publicApi } from '../../services/api';

interface InquiryModalProps {
  open: boolean;
  onClose: () => void;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({ open, onClose }) => {
  const [form, setForm] = useState({
    fullName: '',
    age: '',
    phone: '',
    email: '',
    district: '',
    selectedProgram: 'British Army',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    try {
      const res = await publicApi.submitInquiry({
        ...form,
        age: form.age ? Number(form.age) : null,
        preferredTrack: form.selectedProgram,
        inquiryType: 'CONSULTATION'
      });
      setFeedback({ ok: true, text: res.message || 'Thank you! We will contact you shortly.' });
      setForm({ fullName: '', age: '', phone: '', email: '', district: '', selectedProgram: 'British Army', message: '' });
    } catch (err: any) {
      setFeedback({ ok: false, text: err?.response?.data?.message || 'Could not submit inquiry.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div onClick={onClose} className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div onClick={(e) => e.stopPropagation()} className="animate-modal-in bg-white rounded max-w-lg w-full shadow-2xl overflow-hidden border-t-4 border-brand-crimson">
        <div className="bg-brand-surface text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h3 className="font-heading font-bold text-lg uppercase tracking-wide">Inquire Now</h3>
            <p className="text-xs text-slate-300">Book a free consultation, baseline physical check &amp; batch guidance</p>
          </div>
          <button type="button" onClick={onClose} className="text-white/80 hover:text-white text-2xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {feedback && (
            <div className={`p-3 rounded text-sm border ${feedback.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-red-50 border-red-200 text-red-700'}`}>
              {feedback.text}
            </div>
          )}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">Full Name *</label>
              <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                     className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm" placeholder="e.g. Kiran Gurung" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">Age (18–21)</label>
              <input type="number" min={14} max={40} value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })}
                     className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm" placeholder="19" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">Phone / WhatsApp *</label>
              <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                     className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm" placeholder="98XXXXXXXX" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">Email</label>
              <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                     className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm" placeholder="you@example.com" />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">District</label>
              <input value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })}
                     className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm" placeholder="e.g. Kaski / Syangja" />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase text-ink mb-1">Select Program</label>
              <select value={form.selectedProgram} onChange={(e) => setForm({ ...form, selectedProgram: e.target.value })}
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm bg-white">
                <option value="British Army">British Army</option>
                <option value="Singapore Police Force">Singapore Police Force</option>
                <option value="Physical Only">Physical Only</option>
                <option value="Academic & Interview">Academic &amp; Interview</option>
                <option value="Hostel + Full Training">Hostel + Full Training</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-ink mb-1">Message</label>
            <textarea rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full rounded-sm border border-slate-300 px-3 py-2 text-sm" placeholder="Share your goals, age, or batch questions..." />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-xs font-bold uppercase rounded-sm border border-slate-300 text-muted">Cancel</button>
            <button type="submit" disabled={submitting} className="px-5 py-2.5 text-xs font-bold uppercase rounded-sm bg-brand-crimson hover:bg-brand-accent text-white transition">
              {submitting ? 'Submitting...' : 'Submit Inquiry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
