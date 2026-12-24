import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';
import type { Inquiry } from '../../types';

export const AdminInquiriesPage: React.FC = () => {
  const [inquiries, setInquiries] = useState<Array<Inquiry & { read?: boolean }>>([]);
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<(Inquiry & { read?: boolean }) | null>(null);
  const [note, setNote] = useState('');
  const [newStatus, setNewStatus] = useState('NEW');

  const load = () => {
    adminApi.listInquiries(statusFilter, '').then(setInquiries).catch(() => {});
  };

  useEffect(() => {
    load();
  }, [statusFilter]);

  const openModal = async (inq: Inquiry & { read?: boolean }) => {
    setSelected(inq);
    setNote(inq.adminNotes || '');
    setNewStatus(inq.status);
    if (!inq.read) {
      await adminApi.markInquiryRead(inq.id).catch(() => {});
      load();
    }
  };

  const saveFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    await adminApi.updateInquiryStatus(selected.id, newStatus, note);
    setSelected(null);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-ink">Contact Messages CRM</h1>
          <p className="text-sm text-slate-500">Live submissions from public Contact &amp; Consultation forms.</p>
        </div>
        <a
          href="/api/bff/admin/inquiries/export"
          className="px-4 py-2.5 rounded-xl bg-[#2D9CDB] text-white text-xs font-bold uppercase tracking-wider shadow-sm"
        >
          ↓ Export CSV
        </a>
      </div>

      <div className="flex flex-wrap gap-2">
        {['', 'NEW', 'CONTACTED', 'ENROLLED', 'ARCHIVED'].map((st) => (
          <button
            key={st || 'ALL'}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              statusFilter === st ? 'bg-[#00B074] text-white' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {st || 'ALL'}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
        <table className="w-full min-w-[700px] text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <th className="py-3.5 px-5">Candidate</th>
              <th className="py-3.5 px-4">Track</th>
              <th className="py-3.5 px-4">Message</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {inquiries.map((inq) => (
              <tr key={inq.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 px-5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-ink">{inq.fullName}</span>
                    {!inq.read && (
                      <span className="px-1.5 py-0.5 rounded bg-[#FF5B5B] text-white text-[9px] font-bold">
                        NEW
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-400">{inq.phone} · {inq.district || 'Nepal'}</div>
                </td>
                <td className="py-3.5 px-4 text-xs font-semibold text-slate-600">
                  {inq.preferredTrack || inq.selectedProgram || 'General'}
                </td>
                <td className="py-3.5 px-4 text-xs text-slate-500 max-w-xs truncate">{inq.message || '—'}</td>
                <td className="py-3.5 px-4">
                  <span className="px-2.5 py-1 rounded-full bg-[#E7F8F0] text-[#00B074] text-[11px] font-bold">
                    {inq.status}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-right">
                  <button
                    type="button"
                    onClick={() => openModal(inq)}
                    className="px-3.5 py-1.5 rounded-lg bg-[#E8F4FD] text-[#2D9CDB] text-xs font-bold"
                  >
                    Open
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={saveFollowUp} className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="font-heading font-extrabold text-lg text-ink">{selected.fullName}</h3>
                <div className="text-xs text-slate-400">{selected.phone} · {selected.email || 'No email'}</div>
              </div>
              <button type="button" onClick={() => setSelected(null)} className="text-slate-400 hover:text-ink">✕</button>
            </div>
            <p className="text-sm text-ink bg-slate-50 p-4 rounded-xl border border-slate-100">
              {selected.message || 'No message body provided.'}
            </p>
            <div className="grid grid-cols-1 gap-3 text-sm">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Status</label>
                <select value={newStatus} onChange={(e) => setNewStatus(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                  <option value="NEW">NEW</option>
                  <option value="CONTACTED">CONTACTED</option>
                  <option value="ENROLLED">ENROLLED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Internal Follow-Up Note</label>
                <textarea rows={3} value={note} onChange={(e) => setNote(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
            </div>
            <div className="flex items-center justify-between pt-2">
              <a
                href={`https://wa.me/${(selected.phone || '').replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-xl bg-[#E7F8F0] text-[#00B074] text-xs font-bold"
              >
                Reply on WhatsApp
              </a>
              <button type="submit" className="px-5 py-2 rounded-xl bg-[#00B074] text-white text-xs font-bold">
                Save Note
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
