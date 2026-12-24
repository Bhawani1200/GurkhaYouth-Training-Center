import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';

const SECTIONS = [
  { key: 'force_guides', label: 'Force Guides' },
  { key: 'banners_ticker', label: 'Banners & Urgent Ticker' },
  { key: 'mission_vision_stats', label: 'Mission, Vision & Stats' },
  { key: 'daily_timetable', label: 'Daily Residential Timetable' }
];

export const AdminDynamicContentPage: React.FC = () => {
  const [blocks, setBlocks] = useState<any[]>([]);
  const [activeKey, setActiveKey] = useState('force_guides');
  const [title, setTitle] = useState('');
  const [payloadJson, setPayloadJson] = useState('{}');
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    adminApi.listContentBlocks().then((rows) => {
      setBlocks(rows);
      const match = rows.find((r) => r.sectionKey === activeKey);
      if (match) {
        setTitle(match.title);
        setPayloadJson(match.payloadJson);
      }
    }).catch(() => {});
  }, []);

  const selectTab = (key: string) => {
    setActiveKey(key);
    setSavedMsg(null);
    const match = blocks.find((r) => r.sectionKey === key);
    if (match) {
      setTitle(match.title);
      setPayloadJson(match.payloadJson);
    } else {
      setTitle(SECTIONS.find((s) => s.key === key)?.label || key);
      setPayloadJson('{}');
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated = await adminApi.saveContentBlock(activeKey, { title, payloadJson, active: true });
    setBlocks((prev) => prev.map((b) => (b.sectionKey === activeKey ? updated : b)));
    setSavedMsg(`Saved "${updated.title}" to PostgreSQL.`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-extrabold text-ink">Dynamic Site Info Manager</h1>
        <p className="text-sm text-slate-500">Edit live public content blocks stored in PostgreSQL.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SECTIONS.map((s) => (
          <button
            key={s.key}
            type="button"
            onClick={() => selectTab(s.key)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition ${
              activeKey === s.key ? 'bg-[#00B074] text-white' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {savedMsg && <div className="p-3 rounded-xl bg-[#E7F8F0] text-[#00B074] text-xs font-bold">{savedMsg}</div>}

      <form onSubmit={handleSave} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-4 text-sm">
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Block Title</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">JSON Payload</label>
          <textarea rows={8} required value={payloadJson} onChange={(e) => setPayloadJson(e.target.value)} className="w-full font-mono text-xs rounded-xl border border-slate-200 px-3 py-2" />
        </div>
        <button type="submit" className="px-6 py-2.5 rounded-xl bg-[#00B074] text-white text-xs font-bold uppercase tracking-wider">
          Save Content Block
        </button>
      </form>
    </div>
  );
};
