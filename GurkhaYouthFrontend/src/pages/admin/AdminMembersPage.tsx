import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { adminApi } from '../../services/api';

interface Member {
  id: number;
  fullName: string;
  address?: string;
  district?: string;
  age: number;
  gender: string;
  bloodType?: string;
  targetForce: string;
  phone: string;
  email?: string;
  emergencyContact?: string;
  batchName: string;
  heightCm?: number;
  weightKg?: number;
  status: string;
  joinedAt: string;
}

interface MemberDetail {
  member: Member;
  bmi?: number | null;
  latestProgress?: {
    logMonth: string;
    weeksLogged: number;
    avgHeaves: number;
    avgRun800mFormatted: string;
    avgEnglish: number;
    avgMath: number;
    overallReadinessPct: number;
    rating: string;
  } | null;
}

const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

const EMPTY_FORM = {
  fullName: '',
  address: '',
  district: '',
  age: 19,
  gender: 'MALE',
  bloodType: 'O+',
  targetForce: 'BRITISH_ARMY',
  phone: '',
  email: '',
  emergencyContact: '',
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
  const [bloodType, setBloodType] = useState('');
  const [gender, setGender] = useState('');
  const [status, setStatus] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Member | null>(null);
  const [detail, setDetail] = useState<MemberDetail | null>(null);
  const [form, setForm] = useState<typeof EMPTY_FORM>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const load = () => {
    adminApi.listMembers({ targetForce, status, bloodType, gender, q }).then(setMembers).catch(() => {});
  };

  useEffect(() => {
    load();
  }, [targetForce, status, bloodType, gender]);

  const openAdd = () => {
    setEditing(null);
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (m: Member) => {
    setEditing(m);
    setForm({
      fullName: m.fullName,
      address: m.address || '',
      district: m.district || '',
      age: m.age,
      gender: m.gender || 'MALE',
      bloodType: m.bloodType || 'O+',
      targetForce: m.targetForce,
      phone: m.phone,
      email: m.email || '',
      emergencyContact: m.emergencyContact || '',
      batchName: m.batchName,
      heightCm: m.heightCm || 170,
      weightKg: m.weightKg || 62,
      status: m.status,
      joinedAt: m.joinedAt || new Date().toISOString().slice(0, 10)
    });
    setModalOpen(true);
  };

  const openDetail = async (m: Member) => {
    const data = await adminApi.getMemberDetail(m.id).catch(() => null);
    if (data) setDetail(data);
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
          <h1 className="font-heading text-3xl font-extrabold text-ink">Members Management</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">
            Manage trainee profiles, blood groups, emergency contacts, and target forces.
          </p>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="px-6 py-3 rounded-xl bg-[#165B38] hover:bg-[#00B074] text-white text-sm font-bold uppercase tracking-wider shadow-sm transition self-start sm:self-auto"
        >
          + Add Member
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && load()}
          placeholder="Search name, phone, address..."
          className="lg:col-span-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm focus:outline-none focus:border-[#165B38]"
        />
        <select value={targetForce} onChange={(e) => setTargetForce(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
          <option value="">All Forces</option>
          <option value="BRITISH_ARMY">British Army</option>
          <option value="SINGAPORE_POLICE">Singapore Police</option>
          <option value="NEPAL_ARMY">Nepal Army</option>
          <option value="OTHER">Other</option>
        </select>
        <select value={bloodType} onChange={(e) => setBloodType(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
          <option value="">Blood Group</option>
          {BLOOD_TYPES.map((bt) => <option key={bt} value={bt}>{bt}</option>)}
        </select>
        <select value={gender} onChange={(e) => setGender(e.target.value)} className="rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
          <option value="">All Genders</option>
          <option value="MALE">Male</option>
          <option value="FEMALE">Female</option>
          <option value="OTHER">Other</option>
        </select>
        <div className="flex gap-2">
          <select value={status} onChange={(e) => setStatus(e.target.value)} className="flex-1 rounded-xl border border-slate-200 px-3 py-2.5 text-sm">
            <option value="">All Status</option>
            <option value="ACTIVE">ACTIVE</option>
            <option value="COMPLETED">COMPLETED</option>
            <option value="INACTIVE">INACTIVE</option>
          </select>
          <button type="button" onClick={load} className="px-4 py-2.5 rounded-xl bg-[#E7F8F0] text-[#165B38] text-xs font-bold">
            Go
          </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
        <table className="w-full min-w-[920px] text-left border-collapse text-sm sm:text-base">
          <thead>
            <tr className="bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <th className="py-4 px-5">Trainee</th>
              <th className="py-4 px-4">Blood &amp; Gender</th>
              <th className="py-4 px-4">Target Force</th>
              <th className="py-4 px-4">Batch &amp; Address</th>
              <th className="py-4 px-4">Status</th>
              <th className="py-4 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((m) => (
              <tr key={m.id} className="hover:bg-slate-50/70">
                <td className="py-4 px-5">
                  <div className="font-bold text-ink">{m.fullName} ({m.age}y)</div>
                  <div className="text-xs text-slate-400">{m.phone}</div>
                </td>
                <td className="py-4 px-4">
                  <span className="inline-block px-2.5 py-0.5 rounded-md bg-[#FDECEC] text-[#C81E2B] text-xs font-extrabold mr-2">
                    {m.bloodType || '—'}
                  </span>
                  <span className="text-xs font-semibold text-slate-600">{m.gender}</span>
                </td>
                <td className="py-4 px-4">
                  <span className="px-2.5 py-1 rounded-lg bg-[#E8F4FD] text-[#2563EB] text-xs font-bold">
                    {m.targetForce.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-4 px-4 text-xs sm:text-sm text-slate-600">
                  <div className="font-semibold text-ink">{m.batchName}</div>
                  <div className="text-xs text-slate-400">{m.address || m.district || 'Nepal'}</div>
                </td>
                <td className="py-4 px-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-bold ${m.status === 'ACTIVE' ? 'bg-[#E7F8F0] text-[#165B38]' : 'bg-slate-100 text-slate-600'}`}>
                    {m.status}
                  </span>
                </td>
                <td className="py-4 px-5 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openDetail(m)}
                      title="View Member Detail"
                      className="w-9 h-9 rounded-lg bg-[#E7F8F0] hover:bg-[#d2f3e4] text-[#165B38] flex items-center justify-center text-base transition"
                    >
                      👁
                    </button>
                    <button
                      type="button"
                      onClick={() => openEdit(m)}
                      title="Edit Member"
                      className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-slate-200 text-ink flex items-center justify-center text-sm transition"
                    >
                      ✏️
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(m)}
                      title="Delete Member"
                      className="w-9 h-9 rounded-lg bg-[#FDECEC] hover:bg-red-100 text-[#C81E2B] flex items-center justify-center text-sm transition"
                    >
                      🗑️
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {members.length === 0 && (
              <tr>
                <td colSpan={6} className="py-12 text-center text-sm text-slate-400">
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Member Detail Slide-Over Drawer */}
      {detail && (
        <div onClick={() => setDetail(null)} className="fixed inset-0 z-50 bg-black/50 flex justify-end">
          <div onClick={(e) => e.stopPropagation()} className="bg-white w-full max-w-lg h-full overflow-y-auto p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="px-2.5 py-1 rounded-md bg-[#E7F8F0] text-[#165B38] text-xs font-bold">
                  {detail.member.targetForce.replace('_', ' ')}
                </span>
                <h2 className="font-heading text-2xl font-extrabold text-ink mt-2">{detail.member.fullName}</h2>
                <p className="text-sm text-slate-500">{detail.member.batchName} · Joined {detail.member.joinedAt}</p>
              </div>
              <button type="button" onClick={() => setDetail(null)} className="text-slate-400 hover:text-ink text-xl">✕</button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-400 font-bold uppercase">Age &amp; Gender</div>
                <div className="font-bold text-ink mt-1">{detail.member.age} yrs · {detail.member.gender}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FDECEC]/60 border border-red-100">
                <div className="text-xs text-[#C81E2B] font-bold uppercase">Blood Type</div>
                <div className="font-extrabold text-[#C81E2B] text-lg mt-0.5">{detail.member.bloodType || 'Not set'}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-400 font-bold uppercase">Phone / WhatsApp</div>
                <div className="font-bold text-ink mt-1">{detail.member.phone}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-400 font-bold uppercase">Emergency Contact</div>
                <div className="font-bold text-ink mt-1">{detail.member.emergencyContact || '—'}</div>
              </div>
              <div className="col-span-2 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-400 font-bold uppercase">Address &amp; Email</div>
                <div className="font-semibold text-ink mt-1">{detail.member.address || detail.member.district || 'Nepal'}</div>
                <div className="text-xs text-slate-500 mt-0.5">{detail.member.email || 'No email provided'}</div>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                <div className="text-xs text-slate-400 font-bold uppercase">Height / Weight</div>
                <div className="font-bold text-ink mt-1">{detail.member.heightCm || '—'} cm · {detail.member.weightKg || '—'} kg</div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#E7F8F0] border border-emerald-100">
                <div className="text-xs text-[#165B38] font-bold uppercase">Calculated BMI</div>
                <div className="font-extrabold text-[#165B38] text-lg mt-0.5">{detail.bmi ?? '—'}</div>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-5 space-y-3">
              <h3 className="font-heading font-extrabold text-base text-ink">Latest 1-Month Progress</h3>
              {detail.latestProgress && detail.latestProgress.weeksLogged > 0 ? (
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-ink">{detail.latestProgress.logMonth} ({detail.latestProgress.weeksLogged}/4 weeks)</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E7F8F0] text-[#165B38] text-xs font-extrabold">
                      {detail.latestProgress.overallReadinessPct}% · {detail.latestProgress.rating}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                    <div>Avg Heaves: <strong className="text-ink">{detail.latestProgress.avgHeaves}</strong></div>
                    <div>Avg 800m Run: <strong className="text-ink">{detail.latestProgress.avgRun800mFormatted}</strong></div>
                    <div>Avg English: <strong className="text-ink">{detail.latestProgress.avgEnglish}%</strong></div>
                    <div>Avg Math: <strong className="text-ink">{detail.latestProgress.avgMath}%</strong></div>
                  </div>
                </div>
              ) : (
                <div className="text-sm text-slate-400">No progress logs recorded for this month yet.</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleSave} className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-heading font-extrabold text-xl text-ink">
                {editing ? 'Edit Member' : 'Add New Member'}
              </h3>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-ink text-xl">✕</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-600 mb-1">Full Name *</label>
                <input required value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Address / District</label>
                <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value, district: e.target.value })} placeholder="Pokhara-10, Kaski" className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Age *</label>
                <input type="number" min={16} max={30} required value={form.age} onChange={(e) => setForm({ ...form, age: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Gender</label>
                <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5">
                  <option value="MALE">MALE</option>
                  <option value="FEMALE">FEMALE</option>
                  <option value="OTHER">OTHER</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Blood Type</label>
                <select value={form.bloodType} onChange={(e) => setForm({ ...form, bloodType: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5">
                  {BLOOD_TYPES.map((bt) => <option key={bt} value={bt}>{bt}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Phone / WhatsApp *</label>
                <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Emergency Contact Phone</label>
                <input value={form.emergencyContact} onChange={(e) => setForm({ ...form, emergencyContact: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Email</label>
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Target Force</label>
                <select value={form.targetForce} onChange={(e) => setForm({ ...form, targetForce: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5">
                  <option value="BRITISH_ARMY">British Army</option>
                  <option value="SINGAPORE_POLICE">Singapore Police</option>
                  <option value="NEPAL_ARMY">Nepal Army</option>
                  <option value="OTHER">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Batch Name</label>
                <input required value={form.batchName} onChange={(e) => setForm({ ...form, batchName: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Height (cm)</label>
                <input type="number" step="0.5" value={form.heightCm} onChange={(e) => setForm({ ...form, heightCm: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Weight (kg)</label>
                <input type="number" step="0.5" value={form.weightKg} onChange={(e) => setForm({ ...form, weightKg: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Join Date</label>
                <input type="date" value={form.joinedAt} onChange={(e) => setForm({ ...form, joinedAt: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Status</label>
                <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5">
                  <option value="ACTIVE">ACTIVE</option>
                  <option value="COMPLETED">COMPLETED</option>
                  <option value="INACTIVE">INACTIVE</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button type="button" onClick={() => setModalOpen(false)} className="px-5 py-2.5 rounded-xl bg-slate-100 text-sm font-bold text-slate-600">Cancel</button>
              <button type="submit" disabled={saving} className="px-6 py-2.5 rounded-xl bg-[#165B38] text-white text-sm font-bold">
                {saving ? 'Saving...' : 'Save Member'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
