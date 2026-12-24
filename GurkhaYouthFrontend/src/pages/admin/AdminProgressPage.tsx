import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';

interface ProgressLogItem {
  id: number;
  weekNumber: number;
  heavesCount: number;
  runningSeconds: number;
  runningTimeFormatted: string;
  otherActivityName: string;
  otherActivityScore: number;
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
  avgHeaves: number;
  avgRunningFormatted: string;
  avgOtherScore: number;
  overallReadinessPct: number;
  rating: 'EXCELLENT' | 'GOOD' | 'IN_PROGRESS' | 'NEEDS_FOCUS';
  logs: ProgressLogItem[];
}

const RATING_BADGES: Record<string, string> = {
  EXCELLENT: 'bg-[#E7F8F0] text-[#00B074]',
  GOOD: 'bg-[#E8F4FD] text-[#2D9CDB]',
  IN_PROGRESS: 'bg-[#FFF4E5] text-[#F2994A]',
  NEEDS_FOCUS: 'bg-[#FDECEC] text-[#FF5B5B]'
};

export const AdminProgressPage: React.FC = () => {
  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [rows, setRows] = useState<MonthlyMemberProgress[]>([]);
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [sending, setSending] = useState(false);

  const [form, setForm] = useState({
    memberId: '',
    weekNumber: 1,
    heavesCount: 18,
    runningTime: '2:10',
    otherActivityName: '25kg Doko Climb',
    otherActivityScore: 85,
    remarks: ''
  });

  const load = () => {
    adminApi.getMonthlyProgress(month).then((data) => {
      setRows(data);
      if (data.length > 0 && !form.memberId) {
        setForm((f) => ({ ...f, memberId: String(data[0].memberId) }));
      }
    }).catch(() => {});
  };

  useEffect(() => {
    load();
  }, [month]);

  const handleLogSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    await adminApi.logProgress({
      memberId: Number(form.memberId),
      logMonth: month,
      weekNumber: Number(form.weekNumber),
      heavesCount: Number(form.heavesCount),
      runningTime: form.runningTime,
      otherActivityName: form.otherActivityName,
      otherActivityScore: Number(form.otherActivityScore),
      remarks: form.remarks
    });
    setNotice('Weekly drill logged and monthly readiness recalculated.');
    load();
  };

  const handleSendAll = async () => {
    setSending(true);
    setNotice(null);
    try {
      const res = await adminApi.sendAllProgress(month);
      setNotice(`Reports processed for ${res.totalMembers} members (${res.emailedCount} emailed, ${res.skippedCount} skipped). ${res.note}`);
    } finally {
      setSending(false);
    }
  };

  const buildWhatsAppLink = (r: MonthlyMemberProgress) => {
    const cleanPhone = (r.phone || '').replace(/[^0-9]/g, '');
    const text = `Namaste ${r.fullName}, here is your GurkhaYouth Monthly Progress (${r.logMonth}):\n- Weeks Logged: ${r.weeksLogged}/4\n- Avg Heaves: ${r.avgHeaves}\n- Avg Run: ${r.avgRunningFormatted}\n- Avg Other Score: ${r.avgOtherScore}%\n- Overall Readiness: ${r.overallReadinessPct}% (${r.rating})`;
    return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-ink">1-Month Recruit Progress Tracker</h1>
          <p className="text-sm text-slate-500">Log weekly drills (heaves, running mm:ss, other scores) and dispatch monthly reports.</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-bold text-ink"
          />
          <button
            type="button"
            disabled={sending}
            onClick={handleSendAll}
            className="px-4 py-2.5 rounded-xl bg-[#00B074] hover:bg-[#165B38] text-white text-xs font-bold uppercase tracking-wider shadow-sm transition"
          >
            {sending ? 'Sending...' : '✉ Send Report to All Members'}
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-4 rounded-2xl bg-[#E7F8F0] border border-[#00B074]/30 text-[#165B38] text-sm font-semibold">
          {notice}
        </div>
      )}

      {/* Quick Log Form */}
      <form onSubmit={handleLogSubmit} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4">
        <h2 className="font-heading font-extrabold text-base text-ink">+ Log Weekly Drill</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4 text-sm">
          <div className="lg:col-span-2">
            <label className="block text-xs font-bold text-slate-500 mb-1">Select Recruit</label>
            <select
              required
              value={form.memberId}
              onChange={(e) => setForm({ ...form, memberId: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            >
              {rows.map((r) => (
                <option key={r.memberId} value={r.memberId}>
                  {r.fullName} ({r.targetForce.replace('_', ' ')})
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Week (1–5)</label>
            <select
              value={form.weekNumber}
              onChange={(e) => setForm({ ...form, weekNumber: Number(e.target.value) })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            >
              {[1, 2, 3, 4, 5].map((w) => (
                <option key={w} value={w}>Week {w}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Heaves Count</label>
            <input
              type="number"
              min={0}
              required
              value={form.heavesCount}
              onChange={(e) => setForm({ ...form, heavesCount: Number(e.target.value) })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Run Time (mm:ss)</label>
            <input
              required
              placeholder="2:10"
              value={form.runningTime}
              onChange={(e) => setForm({ ...form, runningTime: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Other Score (%)</label>
            <input
              type="number"
              min={0}
              max={100}
              required
              value={form.otherActivityScore}
              onChange={(e) => setForm({ ...form, otherActivityScore: Number(e.target.value) })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm items-end">
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Other Activity Name</label>
            <input
              value={form.otherActivityName}
              onChange={(e) => setForm({ ...form, otherActivityName: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 mb-1">Remarks</label>
            <input
              value={form.remarks}
              onChange={(e) => setForm({ ...form, remarks: e.target.value })}
              placeholder="Optional coach feedback..."
              className="w-full rounded-xl border border-slate-200 px-3 py-2"
            />
          </div>
          <div>
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-[#2D9CDB] hover:bg-[#1e87c4] text-white text-xs font-bold uppercase tracking-wider transition"
            >
              Save Weekly Log
            </button>
          </div>
        </div>
      </form>

      {/* Monthly Aggregation Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-x-auto">
        <table className="w-full min-w-[820px] text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50/80 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-100">
              <th className="py-3.5 px-5">Recruit</th>
              <th className="py-3.5 px-4">Weeks</th>
              <th className="py-3.5 px-4">Avg Heaves</th>
              <th className="py-3.5 px-4">Avg Run</th>
              <th className="py-3.5 px-4">Other %</th>
              <th className="py-3.5 px-4">Readiness</th>
              <th className="py-3.5 px-5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((r) => (
              <React.Fragment key={r.memberId}>
                <tr className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-5">
                    <div className="font-bold text-ink">{r.fullName}</div>
                    <div className="text-xs text-slate-400">{r.targetForce.replace('_', ' ')} · {r.batchName}</div>
                  </td>
                  <td className="py-3.5 px-4 font-semibold">{r.weeksLogged} / 4</td>
                  <td className="py-3.5 px-4 font-bold">{r.avgHeaves}</td>
                  <td className="py-3.5 px-4 font-bold">{r.avgRunningFormatted}</td>
                  <td className="py-3.5 px-4 font-semibold">{r.avgOtherScore}%</td>
                  <td className="py-3.5 px-4">
                    <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${RATING_BADGES[r.rating] || 'bg-slate-100'}`}>
                      {r.overallReadinessPct}% · {r.rating}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right space-x-2">
                    <button
                      type="button"
                      onClick={() => setExpandedId(expandedId === r.memberId ? null : r.memberId)}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 text-xs font-bold text-ink"
                    >
                      {expandedId === r.memberId ? 'Hide' : 'Logs'}
                    </button>
                    <a
                      href={buildWhatsAppLink(r)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block px-3 py-1.5 rounded-lg bg-[#E7F8F0] text-[#00B074] text-xs font-bold"
                    >
                      WhatsApp
                    </a>
                  </td>
                </tr>
                {expandedId === r.memberId && (
                  <tr>
                    <td colSpan={7} className="bg-slate-50/70 px-6 py-4">
                      {r.logs.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          {r.logs.map((l) => (
                            <div key={l.id} className="bg-white rounded-xl border border-slate-200 p-3 text-xs space-y-1">
                              <div className="flex items-center justify-between">
                                <strong className="text-[#00B074]">Week {l.weekNumber}</strong>
                                <button
                                  type="button"
                                  onClick={async () => {
                                    await adminApi.deleteProgressLog(l.id);
                                    load();
                                  }}
                                  className="text-[#FF5B5B] font-bold hover:underline"
                                >
                                  Delete
                                </button>
                              </div>
                              <div>Heaves: <strong>{l.heavesCount}</strong> · Run: <strong>{l.runningTimeFormatted}</strong></div>
                              <div>{l.otherActivityName}: <strong>{l.otherActivityScore}%</strong></div>
                              {l.remarks && <div className="text-slate-400 italic">{l.remarks}</div>}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-xs text-slate-400">No weekly logs recorded for {month}.</div>
                      )}
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
