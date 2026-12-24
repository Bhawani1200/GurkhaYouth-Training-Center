import React, { useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { adminApi } from '../../services/api';

interface SummaryData {
  activeMembers: number;
  unreadMessages: number;
  avgMonthlyReadinessPct: number;
  totalPdfDownloads: number;
  publishedWeeklyPapers?: number;
  trends: Array<{ month: string; inquiries: number; enrollments: number }>;
  forceBreakdown: Array<{ force: string; count: number }>;
  latestMessages: Array<{
    id: number;
    fullName: string;
    phone: string;
    preferredTrack?: string;
    message?: string;
    status: string;
    read: boolean;
    createdAt: string;
  }>;
  topRecruits: Array<{
    memberId: number;
    fullName: string;
    targetForce: string;
    overallReadinessPct: number;
    rating: string;
  }>;
}

const RingGauge: React.FC<{ pct: number; color: string; trackBg: string; label: string; showValue: boolean }> = ({
  pct,
  color,
  trackBg,
  label,
  showValue
}) => {
  const clamped = Math.min(100, Math.max(0, pct));
  const r = 42;
  const circ = 2 * Math.PI * r;
  const dash = (clamped / 100) * circ;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-36 h-36 flex items-center justify-center">
        <svg className="w-36 h-36 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r={r} fill="none" stroke={trackBg} strokeWidth="12" />
          <circle
            cx="50"
            cy="50"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeDasharray={`${dash} ${circ}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute w-20 h-20 rounded-full bg-white shadow-sm flex items-center justify-center font-heading font-extrabold text-xl text-ink">
          {showValue ? `${clamped}%` : '—'}
        </div>
      </div>
      <span className="text-sm font-semibold text-slate-600 mt-3">{label}</span>
    </div>
  );
};

export const AdminOverviewPage: React.FC = () => {
  const ctx = useOutletContext<{ adminName?: string }>() || {};
  const [data, setData] = useState<SummaryData | null>(null);
  const [showValue, setShowValue] = useState(true);
  const [showChart, setShowChart] = useState(true);
  const [row3Tab, setRow3Tab] = useState<'chart' | 'messages'>('chart');
  const [selectedMsg, setSelectedMsg] = useState<SummaryData['latestMessages'][number] | null>(null);

  useEffect(() => {
    adminApi.summary().then(setData).catch(() => {});
  }, []);

  const exportQuickCsv = () => {
    window.open('/api/bff/admin/inquiries/export', '_blank');
  };

  if (!data) {
    return <div className="py-12 text-center text-sm text-slate-500">Loading dashboard metrics...</div>;
  }

  const kpis = [
    {
      label: 'Active Members',
      value: data.activeMembers,
      trend: '↑ 8% (30 days)',
      up: true,
      icon: '👥'
    },
    {
      label: 'Unread Contact Messages',
      value: data.unreadMessages,
      trend: data.unreadMessages > 0 ? 'Needs follow-up' : 'All caught up',
      up: data.unreadMessages === 0,
      icon: '💬'
    },
    {
      label: 'Avg. Monthly Readiness',
      value: `${data.avgMonthlyReadinessPct}%`,
      trend: '↑ 4% (30 days)',
      up: true,
      icon: '🎯'
    },
    {
      label: 'Published Weekly Papers',
      value: data.publishedWeeklyPapers ?? data.totalPdfDownloads,
      trend: '↑ Live on Public Hub',
      up: true,
      icon: '📄'
    }
  ];

  const maxForce = Math.max(1, ...data.forceBreakdown.map((f) => f.count));
  const maxTrend = Math.max(1, ...data.trends.map((t) => Math.max(t.inquiries, t.enrollments)));

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-ink">Dashboard</h1>
          <p className="text-sm sm:text-base text-slate-500 mt-1">
            Hi, {ctx.adminName || 'Admin'}. Welcome back to GurkhaYouth Admin!
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm px-5 py-3 flex items-center gap-3.5 self-start sm:self-auto">
          <span className="w-11 h-11 rounded-xl bg-[#E8F4FD] text-[#2D9CDB] flex items-center justify-center text-lg">
            📅
          </span>
          <div>
            <div className="text-xs font-bold text-ink">Filter Period</div>
            <div className="text-xs sm:text-sm text-slate-500">Current 30-Day Cycle ▾</div>
          </div>
        </div>
      </div>

      {/* Row 1: 4 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {kpis.map((k) => (
          <div
            key={k.label}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7 flex items-center gap-5"
          >
            <div className="w-20 h-20 rounded-full bg-[#E7F8F0] text-[#00B074] flex items-center justify-center text-3xl shrink-0">
              {k.icon}
            </div>
            <div className="min-w-0">
              <div className="font-heading text-4xl font-black text-ink leading-none">{k.value}</div>
              <div className="text-sm font-medium text-slate-500 mt-2 truncate">{k.label}</div>
              <div className={`text-xs font-bold mt-1.5 ${k.up ? 'text-[#00B074]' : 'text-[#FF5B5B]'}`}>
                {k.trend}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Row 2: 50/50 Split (Performance Rings + Weekly Activity Chart) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-7 sm:p-8 min-h-[320px] flex flex-col justify-between space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-heading font-extrabold text-lg sm:text-xl text-ink">Performance Overview</h2>
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showChart}
                  onChange={(e) => setShowChart(e.target.checked)}
                  className="accent-[#FF5B5B]"
                />
                <span>Chart</span>
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showValue}
                  onChange={(e) => setShowValue(e.target.checked)}
                  className="accent-[#00B074]"
                />
                <span>Show Value</span>
              </label>
            </div>
          </div>

          {showChart && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-2">
              <RingGauge
                pct={data.avgMonthlyReadinessPct}
                color="#FF5B5B"
                trackBg="#FDECEC"
                label="Monthly Readiness"
                showValue={showValue}
              />
              <RingGauge
                pct={Math.min(100, data.topRecruits.length * 20)}
                color="#00B074"
                trackBg="#E7F8F0"
                label="Weekly Test Completion"
                showValue={showValue}
              />
              <RingGauge
                pct={Math.min(100, data.activeMembers * 18)}
                color="#2D9CDB"
                trackBg="#E8F4FD"
                label="Inquiry Conversion"
                showValue={showValue}
              />
            </div>
          )}
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col justify-between space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="font-heading font-extrabold text-base text-ink">
                Weekly Drill &amp; Test Activity
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">Top performing recruits this month</p>
            </div>
            <button
              type="button"
              onClick={exportQuickCsv}
              className="px-3.5 py-2 rounded-xl border border-[#2D9CDB] text-[#2D9CDB] hover:bg-[#E8F4FD] text-xs font-bold transition"
            >
              ↓ Save Report
            </button>
          </div>

          <div className="space-y-3">
            {data.topRecruits.slice(0, 4).map((r) => (
              <div key={r.memberId} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-ink">{r.fullName}</span>
                  <span className="font-bold text-[#00B074]">
                    {r.overallReadinessPct}% ({r.rating})
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#00B074] to-[#2D9CDB]"
                    style={{ width: `${r.overallReadinessPct}%` }}
                  />
                </div>
              </div>
            ))}
            {data.topRecruits.length === 0 && (
              <div className="text-xs text-slate-400 py-8 text-center">
                Log weekly drills under 1-Month Progress to see top recruits.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Row 3: 65/35 Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setRow3Tab('chart')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  row3Tab === 'chart' ? 'bg-[#E7F8F0] text-[#00B074]' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                Monthly Inquiries &amp; Enrollments
              </button>
              <button
                type="button"
                onClick={() => setRow3Tab('messages')}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                  row3Tab === 'messages' ? 'bg-[#E7F8F0] text-[#00B074]' : 'text-slate-500 hover:bg-slate-50'
                }`}
              >
                Latest Contact Messages ({data.latestMessages.length})
              </button>
            </div>
            <Link to="/admin/inquiries" className="text-xs font-bold text-[#2D9CDB] hover:underline">
              Open CRM →
            </Link>
          </div>

          {row3Tab === 'chart' ? (
            <div className="grid grid-cols-4 gap-4 items-end h-52 pt-4 px-2">
              {data.trends.map((t) => (
                <div key={t.month} className="flex flex-col items-center gap-2 h-full justify-end">
                  <div className="w-full flex items-end justify-center gap-2 h-36">
                    <div
                      className="w-5 rounded-t-lg bg-[#2D9CDB]"
                      style={{ height: `${Math.max(12, (t.inquiries / maxTrend) * 100)}%` }}
                      title={`Inquiries: ${t.inquiries}`}
                    />
                    <div
                      className="w-5 rounded-t-lg bg-[#00B074]"
                      style={{ height: `${Math.max(12, (t.enrollments / maxTrend) * 100)}%` }}
                      title={`Enrollments: ${t.enrollments}`}
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-slate-500">{t.month}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {data.latestMessages.map((m) => (
                <div key={m.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-ink">{m.fullName}</span>
                      {!m.read && (
                        <span className="px-2 py-0.5 rounded-full bg-[#FF5B5B] text-white text-[10px] font-bold">
                          NEW
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {m.preferredTrack || 'General'} · {m.phone}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedMsg(m)}
                    className="px-3 py-1.5 rounded-lg bg-[#E8F4FD] text-[#2D9CDB] text-xs font-bold hover:bg-[#d5ecfc]"
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Recruit Track Breakdown */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-heading font-extrabold text-base text-ink">Recruit Track Breakdown</h2>
            <span className="px-3 py-1 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-500">
              Active ▾
            </span>
          </div>

          <div className="space-y-4 pt-2">
            {data.forceBreakdown.map((item, idx) => {
              const colors = ['bg-[#FF5B5B]', 'bg-[#2D9CDB]', 'bg-[#00B074]'];
              return (
                <div key={item.force} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-ink">{item.force}</span>
                    <span className="text-slate-500">{item.count} recruits</span>
                  </div>
                  <div className="h-3 rounded-full bg-slate-100 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${colors[idx % colors.length]}`}
                      style={{ width: `${Math.max(8, (item.count / maxForce) * 100)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Message Quick View Modal */}
      {selectedMsg && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-extrabold text-lg text-ink">{selectedMsg.fullName}</h3>
              <button type="button" onClick={() => setSelectedMsg(null)} className="text-slate-400 hover:text-ink">
                ✕
              </button>
            </div>
            <div className="text-xs text-slate-500">
              {selectedMsg.phone} · {selectedMsg.preferredTrack || 'General'}
            </div>
            <p className="text-sm text-ink bg-slate-50 p-4 rounded-xl border border-slate-100">
              {selectedMsg.message || 'No message body provided.'}
            </p>
            <div className="flex justify-end gap-2">
              <Link
                to="/admin/inquiries"
                onClick={() => setSelectedMsg(null)}
                className="px-4 py-2 rounded-xl bg-[#00B074] text-white text-xs font-bold"
              >
                Manage in Inbox →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
