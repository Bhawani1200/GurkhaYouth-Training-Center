import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminApi } from '../../services/api';

interface Member {
  id: number;
  fullName: string;
  age: number;
  phone: string;
  email?: string;
  district?: string;
  targetForce: string;
  batchName: string;
  heightCm?: number;
  weightKg?: number;
  status: string;
  joinedAt: string;
}

const EMPTY_FORM = {
  fullName: '',
  age: 19,
  phone: '',
  email: '',
  district: '',
  targetForce: 'BRITISH_ARMY',
  batchName: 'Intake 2026 - Batch A',
  heightCm: 170,
  weightKg: 62,
  status: 'ACTIVE',
  joinedAt: new Date().toISOString().slice(0, 10)
};

export const AdminMembersPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [members, setMembers] = useState<Member[]>([]);
  const [q, setQ] = useState(searchParams.get('q') || '');
  const [targetForce, setTargetForce] = useState('');
  const [status, setStatus] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [form, setForm] = useState<typeof EMPTY_FORM>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = () => {
    adminApi.listMembers({ targetForce, status, q }).then(setMembers).catch(() => {});
  };

  useEffect(() => {
    load();
  }, [targetForce, status]);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (m: Member) => {
    setEditing(m);
    setForm({
      fullName: m.fullName,
      age: m.age,
      phone: m.phone,
      email: m.email || '',
      district: m.district || '',
      targetForce: m.targetForce,
      batchName: m.batchName,
      heightCm: m.heightCm || 170,
      weightKg: m.weightKg || 62,
      status: m.status,
      joinedAt: m.joinedAt || new Date().toISOString().slice(0, 10)
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editing) await adminApi.updateMember(editing.id, form);
      else await adminApi.createMember(form);
      setModalOpen(false);
      load();
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (m: Member) => {
    if (!window.confirm(`Delete ${m.fullName}? This will also remove all their progress logs.`)) return;
    await adminApi.deleteMember(m.id);
    load();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-ink">Members Management</h1>
          <p className="text-sm text-slate-500">Manage enrolled trainees across British Army, SPF &amp; Nepal Army tracks.</p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="px-5 py-2.5 rounded-xl bg-[#00B074] hover:bg-[#165B38] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition"
        >
          + Add Member
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load()}
          placeholder="Search name, phone, district..."
          className="flex-1 min-w-[200px] rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-[#00B074]"
        />
        <select
          value={targetForce}
          onChange={(e) => setTargetForce(e.target.value)}
          className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        >
          <option value="">All Forces</option>
          <option value="BRITISH_ARMY">British Army</option>
          <option value="SINGAPORE_POLICE">Singapore Police</option>
          <option value="NEPAL_ARMY">Nepal Army</option>
        </select>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
        >
          <option value="">All Statuses</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="COMPLETED">COMPLETED</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>
        <button
          type="button"
          onClick={load}
          className="px-4 py-2 rounded-xl bg-[#E7F8F0] text-[#00B074] text-xs font-bold"
        >
          Apply
        </button>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
        <table className="w-full min-w-[780px] text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <th className="py-3.5 px-5">Trainee</th>
              <th className="py-3.5 px-5">Target Force</th>
              <th className="py-3.5 px-5">Batch</th>
              <th className="py-3.5 px-5">Physical</th>
              <th className="py-3.5 px-5">Status</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((m) => (
              <tr key={m.id} className="hover:bg-slate-50/70">
                <td className="py-3.5 px-5">
                  <div className="font-bold text-ink">{m.fullName} ({m.age}y)</div>
                  <div className="text-xs text-slate-400">{m.phone} · {m.district || 'Nepal'}</div>
                </td>
                <td className="py-3.5 px-5">
                  <span className="px-2.5 py-1 rounded-lg bg-[#E8F4FD] text-[#2D9CDB] text-xs font-bold">
                    {m.targetForce.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-xs font-medium text-slate-600">{m.batchName}</td>
                <td className="py-3.5 px-5 text-xs text-slate-600">
                  {m.heightCm || '—'} cm · {m.weightKg || '—'} kg
                </td>
                <td className="py-3.5 px-5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      m.status === 'ACTIVE'
                        ? 'bg-[#E7F8F0] text-[#00B074]'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {m.status}
                  </span>
                </td>
                <td className="py-3.5 px-5 text-right space-x-2">
                  <button
                    type="button"
                    onClick={() => openEdit(m)}
                    className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-bold text-ink"
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(m)}
                    className="px-3 py-1.5 rounded-lg bg-[#FDECEC] hover:bg-red-100 text-xs font-bold text-[#FF5B5B]"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr>
                <td colSpan={6} className="py-10 text-center text-sm text-slate-400">
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white rounded-2xl max-w-xl w-full p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-heading font-extrabold text-lg text-ink">
                {editing ? 'Edit Member' : 'Add New Member'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-ink">✕</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
                <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Age *</label>
                <input type="number" min={16} max={30} required value={form.age} onChange={(e) => setForm({ ...form, age: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Phone / WhatsApp *</label>
                <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">District</label>
                <input value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Target Force</label>
                <select value={form.targetForce} onChange={(e) => setForm({ ...form, targetForce: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                  <option value="BRITISH_ARMY">British Army</option>
                  <option value="SINGAPORE_POLICE">Singapore Police</option>
                  <option value="NEPAL_ARMY">Nepal Army</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Batch Name</label>
                <input required value={form.batchName} onChange={(e) => setForm({ ...form, batchName: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Height (cm)</label>
                <input type="number" step="0.5" value={form.heightCm} onChange={(e) => setForm({ ...form, heightCm: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Weight (kg)</label>
                <input type="number" step="0.5" value={form.weightKg} onChange={(e) => setForm({ ...form, weightKg: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Join Date</label>
                <input type="date" value={form.joinedAt} onChange={(e) => setForm({ ...form, joinedAt: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
              <button type="button" onClick={() => setModalOpen(false)} className="px-4 py-2 rounded-xl bg-slate-100 text-xs font-bold text-slate-600">Cancel</button>
              <button type="submit" disabled={saving} className="px-5 py-2 rounded-xl bg-[#00B074] text-white text-xs font-bold">
                {saving ? 'Saving...' : 'Save Member'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
