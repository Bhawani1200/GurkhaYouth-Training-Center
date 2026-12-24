import React, { useEffect, useMemo, useState } from 'react';
import { adminApi } from '../../services/api';

interface ProgressLogItem {
  id: number;
  weekNumber: number;
  heavesCount: number;
  run800mSeconds: number;
  run800mTimeFormatted: string;
  englishScore: number;
  mathScore: number;
  remarks?: string;
}

interface MonthlyMemberProgress {
  memberId: number;
  fullName: string;
  phone: string;
  email?: string;
  targetForce: string;
  batchName: string;
  logMonth: string;
  weeksLogged: number;
  totalHeaves: number;
  avgHeaves: number;
  avgRun800mSeconds: number;
  avgRun800mFormatted: string;
  totalEnglish: number;
  avgEnglish: number;
  totalMath: number;
  avgMath: number;
  overallReadinessPct: number;
  rating: 'EXCELLENT' | 'GOOD' | 'IN_PROGRESS' | 'NEEDS_FOCUS';
  logs: ProgressLogItem[];
}

const RATING_BADGES: Record<string, { cls: string; label: string }> = {
  EXCELLENT: { cls: 'bg-[#E7F8F0] text-[#00B074]', label: 'EXCELLENT' },
  GOOD: { cls: 'bg-[#E8F4FD] text-[#2D9CDB]', label: 'GOOD' },
  IN_PROGRESS: { cls: 'bg-[#FFF4E5] text-[#F2994A]', label: 'IN PROGRESS' },
  NEEDS_FOCUS: { cls: 'bg-[#FDECEC] text-[#FF5B5B]', label: 'NEEDS FOCUS' }
};

function formatSecondsToMinSec(totalSec: number) {
  if (!totalSec || totalSec <= 0) return '0:00';
  const m = Math.floor(totalSec / 60);
  const s = Math.round(totalSec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

export const AdminProgressPage: React.FC = () => {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [batchFilter, setBatchFilter] = useState('');
  const [forceFilter, setForceFilter] = useState('');
  const [search, setSearch] = useState('');
  const [rows, setRows] = useState<MonthlyMemberProgress[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    memberId: '',
    weekNumber: 1,
    heavesCount: 18,
    run800mTime: '2:10',
    englishScore: 80,
    mathScore: 82,
    remarks: ''
  });

  const load = () => {
    adminApi
      .getMonthlyProgress(month, batchFilter, forceFilter)
      .then((data) => {
        setRows(data);
        if (data.length > 0 && !form.memberId) {
          setForm((f) => ({ ...f, memberId: String(data[0].memberId) }));
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, [month, batchFilter, forceFilter]);

  const filteredRows = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return rows;
    return rows.filter((r) => `${r.fullName} ${r.batchName} ${r.targetForce}`.toLowerCase().includes(q));
  }, [rows, search]);

  const kpiStats = useMemo(() => {
    const logged = filteredRows.filter((r) => r.weeksLogged > 0);
    const avgHeaves = logged.length
      ? (logged.reduce((acc, r) => acc + r.avgHeaves, 0) / logged.length).toFixed(1)
      : '0.0';
    const avgRunSec = logged.length
      ? Math.round(logged.reduce((acc, r) => acc + r.avgRun800mSeconds, 0) / logged.length)
      : 0;
    const avgWritten = logged.length
      ? (logged.reduce((acc, r) => acc + (r.avgEnglish + r.avgMath) / 2, 0) / logged.length).toFixed(1)
      : '0.0';
    return {
      totalMembers: filteredRows.length,
      avgRunFormatted: formatSecondsToMinSec(avgRunSec),
      avgHeaves,
      avgWritten
    };
  }, [filteredRows]);

  const openLogModal = (member?: MonthlyMemberProgress, weekNum = 1) => {
    const targetMember = member || rows[0];
    const existingLog = targetMember?.logs.find((l) => l.weekNumber === weekNum);
    setForm({
      memberId: targetMember ? String(targetMember.memberId) : '',
      weekNumber: weekNum,
      heavesCount: existingLog ? existingLog.heavesCount : 18,
      run800mTime: existingLog ? existingLog.run800mTimeFormatted : '2:10',
      englishScore: existingLog ? existingLog.englishScore : 80,
      mathScore: existingLog ? existingLog.mathScore : 82,
      remarks: existingLog?.remarks || ''
    });
    setModalOpen(true);
  };

  const handleLogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setNotice(null);
    try {
      await adminApi.logProgress({
        memberId: Number(form.memberId),
        logMonth: month,
        weekNumber: Number(form.weekNumber),
        heavesCount: Number(form.heavesCount),
        run800mTime: form.run800mTime,
        englishScore: Number(form.englishScore),
        mathScore: Number(form.mathScore),
        remarks: form.remarks
      });
      setModalOpen(false);
      setNotice('Weekly score saved and 1-month averages recalculated.');
      load();
    } finally {
      setSaving(false);
    }
  };

  const buildWhatsAppLink = (r: MonthlyMemberProgress) => {
    let digits = (r.phone || '').replace(/[^0-9]/g, '');
    if (digits.length === 10) digits = `977${digits}`;
    const text = `Namaste ${r.fullName},\nHere is your GurkhaYouth 1-Month Progress Report (${r.logMonth}):\n\n• Weeks Tracked: ${r.weeksLogged}/4\n• Avg Heaving: ${r.avgHeaves} reps\n• Avg 800m Run: ${r.avgRun800mFormatted}\n• Avg English Score: ${r.avgEnglish}%\n• Avg Math Score: ${r.avgMath}%\n• Overall Readiness: ${r.overallReadinessPct}% (${r.rating})\n\nKeep training hard! — GurkhaYouth Training Center`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  };

  const uniqueBatches = Array.from(new Set(rows.map((r) => r.batchName).filter(Boolean)));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink">
            1-Month Recruit Progress Tracker
          </h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">
            Track weekly Heaving, 800m Running, English &amp; Math scores and share reports on WhatsApp.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openLogModal()}
          className="px-6 py-3.5 rounded-xl bg-[#00B074] hover:bg-[#165B38] text-white text-sm font-bold uppercase tracking-wider shadow-sm transition self-start lg:self-auto"
        >
          + Log Weekly Score
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Month</label>
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm sm:text-base font-bold text-ink focus:outline-none focus:border-[#00B074]"
          />
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Force Track</label>
          <select
            value={forceFilter}
            onChange={(e) => setForceFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm sm:text-base font-medium focus:outline-none focus:border-[#00B074]"
          >
            <option value="">All Forces</option>
            <option value="BRITISH_ARMY">British Army</option>
            <option value="SINGAPORE_POLICE">Singapore Police</option>
            <option value="NEPAL_ARMY">Nepal Army</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Batch</label>
          <select
            value={batchFilter}
            onChange={(e) => setBatchFilter(e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm sm:text-base font-medium focus:outline-none focus:border-[#00B074]"
          >
            <option value="">All Batches</option>
            {uniqueBatches.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Search Member</label>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name..."
            className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm sm:text-base focus:outline-none focus:border-[#00B074]"
          />
        </div>
      </div>

      {/* 4 Mini Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#E7F8F0] text-[#00B074] flex items-center justify-center text-2xl shrink-0">👥</div>
          <div>
            <div className="font-heading text-3xl font-black text-ink">{kpiStats.totalMembers}</div>
            <div className="text-sm font-medium text-slate-500 mt-1">Total Members Tracked</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#E8F4FD] text-[#2D9CDB] flex items-center justify-center text-2xl shrink-0">⏱️</div>
          <div>
            <div className="font-heading text-3xl font-black text-ink">{kpiStats.avgRunFormatted}</div>
            <div className="text-sm font-medium text-slate-500 mt-1">Avg. 800m Run Time</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#FFF4E5] text-[#F2994A] flex items-center justify-center text-2xl shrink-0">💪</div>
          <div>
            <div className="font-heading text-3xl font-black text-ink">{kpiStats.avgHeaves}</div>
            <div className="text-sm font-medium text-slate-500 mt-1">Avg. Heaves (reps)</div>
          </div>
        </div>
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-[#E7F8F0] text-[#165B38] flex items-center justify-center text-2xl shrink-0">📝</div>
          <div>
            <div className="font-heading text-3xl font-black text-ink">{kpiStats.avgWritten}%</div>
            <div className="text-sm font-medium text-slate-500 mt-1">Avg. Written (Eng + Math)</div>
          </div>
        </div>
      </div>

      {notice && (
        <div className="p-4 rounded-2xl bg-[#E7F8F0] border border-[#00B074]/30 text-[#165B38] text-sm sm:text-base font-semibold">
          {notice}
        </div>
      )}

      {/* All-Members 1-Month Progress Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
        <table className="w-full min-w-[1040px] text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/90 text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <th className="py-4 px-5">Member</th>
              <th className="py-4 px-4">Weekly Pills</th>
              <th className="py-4 px-4">Avg Heaves</th>
              <th className="py-4 px-4">Avg 800m Run</th>
              <th className="py-4 px-4">Avg English</th>
              <th className="py-4 px-4">Avg Math</th>
              <th className="py-4 px-4">1-Month Rating</th>
              <th className="py-4 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm sm:text-base">
            {filteredRows.map((r) => {
              const badge = RATING_BADGES[r.rating] || RATING_BADGES.NEEDS_FOCUS;
              const isExpanded = expandedId === r.memberId;
              return (
                <React.Fragment key={r.memberId}>
                  <tr className="hover:bg-slate-50/70 transition-colors">
                    <td
                      onClick={() => setExpandedId(isExpanded ? null : r.memberId)}
                      className="py-4 px-5 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-ink text-base">
                        <span>{isExpanded ? '▾' : '▸'}</span>
                        <span>{r.fullName}</span>
                      </div>
                      <div className="text-xs sm:text-sm text-slate-400 mt-0.5 pl-4">
                        {r.batchName} · {r.targetForce.replace('_', ' ')}
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="flex items-center gap-1.5">
                        {[1, 2, 3, 4].map((wk) => {
                          const hasLog = r.logs.some((l) => l.weekNumber === wk);
                          return (
                            <button
                              key={wk}
                              type="button"
                              onClick={() => openLogModal(r, wk)}
                              title={hasLog ? `Edit Week ${wk}` : `Log Week ${wk}`}
                              className={`w-9 h-9 rounded-lg text-xs font-extrabold transition ${
                                hasLog
                                  ? 'bg-[#00B074] text-white shadow-sm hover:bg-[#165B38]'
                                  : 'bg-slate-100 text-slate-500 hover:bg-[#E7F8F0] hover:text-[#00B074]'
                              }`}
                            >
                              W{wk}
                            </button>
                          );
                        })}
                      </div>
                    </td>

                    <td className="py-4 px-4">
                      <div className="font-extrabold text-ink text-base">{r.avgHeaves}</div>
                      <div className="text-xs text-slate-400">Total: {r.totalHeaves}</div>
                    </td>

                    <td className="py-4 px-4 font-extrabold text-ink text-base">
                      {r.avgRun800mFormatted}
                    </td>

                    <td className="py-4 px-4 font-bold text-ink">{r.avgEnglish}%</td>
                    <td className="py-4 px-4 font-bold text-ink">{r.avgMath}%</td>

                    <td className="py-4 px-4">
                      <span className={`inline-block px-3 py-1.5 rounded-full text-xs font-extrabold ${badge.cls}`}>
                        {r.overallReadinessPct}% · {badge.label}
                      </span>
                    </td>

                    <td className="py-4 px-5 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openLogModal(r, Math.min(4, r.weeksLogged + 1))}
                          className="px-4 py-2.5 rounded-xl bg-[#E8F4FD] hover:bg-[#d5ecfc] text-[#2D9CDB] text-xs sm:text-sm font-bold transition"
                        >
                          + Log Week
                        </button>
                        <a
                          href={buildWhatsAppLink(r)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-4 py-2.5 rounded-xl bg-[#00B074] hover:bg-[#165B38] text-white text-xs sm:text-sm font-bold transition"
                        >
                          Send WhatsApp
                        </a>
                      </div>
                    </td>
                  </tr>

                  {isExpanded && (
                    <tr>
                      <td colSpan={8} className="bg-slate-50/80 px-6 py-5">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                          {[1, 2, 3, 4].map((wk) => {
                            const log = r.logs.find((l) => l.weekNumber === wk);
                            return (
                              <div key={wk} className="bg-white rounded-xl border border-slate-200 p-4 text-sm space-y-2 shadow-sm">
                                <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                                  <strong className="text-[#00B074]">Week {wk}</strong>
                                  {log ? (
                                    <div className="space-x-2 text-xs">
                                      <button type="button" onClick={() => openLogModal(r, wk)} className="text-[#2D9CDB] font-bold hover:underline">
                                        Edit
                                      </button>
                                      <button
                                        type="button"
                                        onClick={async () => {
                                          await adminApi.deleteProgressLog(log.id);
                                          load();
                                        }}
                                        className="text-[#FF5B5B] font-bold hover:underline"
                                      >
                                        Delete
                                      </button>
                                    </div>
                                  ) : (
                                    <button type="button" onClick={() => openLogModal(r, wk)} className="text-xs font-bold text-[#00B074] hover:underline">
                                      + Add
                                    </button>
                                  )}
                                </div>
                                {log ? (
                                  <div className="space-y-1 text-xs sm:text-sm text-slate-600">
                                    <div>Heaving: <strong className="text-ink">{log.heavesCount} reps</strong></div>
                                    <div>800m Run: <strong className="text-ink">{log.run800mTimeFormatted}</strong></div>
                                    <div>English: <strong className="text-ink">{log.englishScore}%</strong></div>
                                    <div>Math: <strong className="text-ink">{log.mathScore}%</strong></div>
                                    {log.remarks && <div className="text-xs text-slate-400 italic pt-1">{log.remarks}</div>}
                                  </div>
                                ) : (
                                  <div className="text-xs text-slate-400 py-4 text-center">Not logged yet</div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              );
            })}

            {filteredRows.length === 0 && (
              <tr>
                <td colSpan={8} className="py-12 text-center text-base text-slate-400">
                  No members found. Add recruits in the Members tab first.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Log Weekly Score Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <form onSubmit={handleLogSubmit} className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-heading text-xl sm:text-2xl font-extrabold text-ink">
                  Log Weekly Drill &amp; Written Score
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">Month: {month}</p>
              </div>
              <button type="button" onClick={() => setModalOpen(false)} className="text-slate-400 hover:text-ink text-xl">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm sm:text-base">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Member *</label>
                <select
                  required
                  value={form.memberId}
                  onChange={(e) => setForm({ ...form, memberId: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5"
                >
                  {rows.map((r) => (
                    <option key={r.memberId} value={r.memberId}>
                      {r.fullName} ({r.targetForce.replace('_', ' ')})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Week *</label>
                <select
                  value={form.weekNumber}
                  onChange={(e) => setForm({ ...form, weekNumber: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5"
                >
                  {[1, 2, 3, 4].map((w) => (
                    <option key={w} value={w}>Week {w}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Heaving (reps) *</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  required
                  value={form.heavesCount}
                  onChange={(e) => setForm({ ...form, heavesCount: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">800m Run Time (m:ss) *</label>
                <input
                  required
                  placeholder="2:10"
                  value={form.run800mTime}
                  onChange={(e) => setForm({ ...form, run800mTime: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">English Score (0–100) *</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="0.5"
                  required
                  value={form.englishScore}
                  onChange={(e) => setForm({ ...form, englishScore: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Math Score (0–100) *</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="0.5"
                  required
                  value={form.mathScore}
                  onChange={(e) => setForm({ ...form, mathScore: Number(e.target.value) })}
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Instructor Remark</label>
                <textarea
                  rows={2}
                  value={form.remarks}
                  onChange={(e) => setForm({ ...form, remarks: e.target.value })}
                  placeholder="Optional feedback..."
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-5 py-3 rounded-xl bg-slate-100 text-sm font-bold text-slate-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-3 rounded-xl bg-[#00B074] hover:bg-[#165B38] text-white text-sm font-bold"
              >
                {saving ? 'Saving...' : 'Save Weekly Score'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
