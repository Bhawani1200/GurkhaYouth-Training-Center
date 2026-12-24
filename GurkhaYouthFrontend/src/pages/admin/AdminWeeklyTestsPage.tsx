import React, { useEffect, useState } from 'react';
import { adminApi } from '../../services/api';

export const AdminWeeklyTestsPage: React.FC = () => {
  const [sets, setSets] = useState<any[]>([]);
  const [selectedSet, setSelectedSet] = useState<any | null>(null);
  const [questions, setQuestions] = useState<any[]>([]);
  const [msg, setMsg] = useState<string | null>(null);

  const [setForm, setSetForm] = useState({
    title: '',
    weekNumber: 1,
    track: 'BRITISH_ARMY',
    category: 'Mathematics',
    durationMinutes: 30,
    description: '',
    status: 'PUBLISHED'
  });

  const [qForm, setQForm] = useState({
    questionText: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    correctOption: 'A',
    explanation: ''
  });

  const loadSets = () => {
    adminApi.listWeeklyTests().then(setSets).catch(() => {});
  };

  useEffect(() => {
    loadSets();
  }, []);

  const openQuestions = (s: any) => {
    setSelectedSet(s);
    adminApi.listWeeklyQuestions(s.id).then(setQuestions).catch(() => {});
  };

  const handleCreateSet = async (e: React.FormEvent) => {
    e.preventDefault();
    const now = new Date();
    const release = new Date(now.getTime() + 24 * 60 * 60 * 1000);
    await adminApi.createWeeklyTest({
      ...setForm,
      publishAt: now.toISOString(),
      answerReleaseAt: release.toISOString()
    });
    setSetForm({ ...setForm, title: '', description: '' });
    setMsg('Weekly test created.');
    loadSets();
  };

  const handleAddQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSet) return;
    await adminApi.addWeeklyQuestion(selectedSet.id, {
      questionOrder: questions.length + 1,
      questionType: 'MCQ',
      questionText: qForm.questionText,
      optionsJson: JSON.stringify([qForm.optA, qForm.optB, qForm.optC, qForm.optD]),
      correctOption: qForm.correctOption,
      explanation: qForm.explanation
    });
    setQForm({ questionText: '', optA: '', optB: '', optC: '', optD: '', correctOption: 'A', explanation: '' });
    openQuestions(selectedSet);
  };

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !selectedSet) return;
    const imported = await adminApi.importWeeklyCsv(selectedSet.id, file);
    setMsg(`Imported ${imported.length} questions from CSV.`);
    openQuestions(selectedSet);
  };

  const downloadCsvTemplate = () => {
    const csv = 'question,optionA,optionB,optionC,optionD,correctOption,explanation\n"What is 15% of 200?","25","30","35","40","B","15/100 * 200 = 30"\n';
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'weekly-questions-template.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-extrabold text-ink">Weekly Questions &amp; Mock Sets</h1>
          <p className="text-sm text-slate-500">Create practice sets, add MCQs inline, or bulk-import via CSV.</p>
        </div>
        <button
          type="button"
          onClick={downloadCsvTemplate}
          className="px-4 py-2 rounded-xl border border-[#2D9CDB] text-[#2D9CDB] text-xs font-bold"
        >
          ↓ CSV Template
        </button>
      </div>

      {msg && <div className="p-3 rounded-xl bg-[#E7F8F0] text-[#00B074] text-xs font-bold">{msg}</div>}

      <form onSubmit={handleCreateSet} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 text-sm items-end">
        <div className="lg:col-span-2">
          <label className="block text-xs font-bold text-slate-500 mb-1">Test Set Title *</label>
          <input required value={setForm.title} onChange={(e) => setSetForm({ ...setForm, title: e.target.value })} placeholder="Week 15: British Army Math" className="w-full rounded-xl border border-slate-200 px-3 py-2" />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Track</label>
          <select value={setForm.track} onChange={(e) => setSetForm({ ...setForm, track: e.target.value })} className="w-full rounded-xl border border-slate-200 px-3 py-2">
            <option value="BRITISH_ARMY">British Army</option>
            <option value="SINGAPORE_POLICE">Singapore Police</option>
            <option value="COMBINED">Combined</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-1">Week #</label>
          <input type="number" min={1} value={setForm.weekNumber} onChange={(e) => setSetForm({ ...setForm, weekNumber: Number(e.target.value) })} className="w-full rounded-xl border border-slate-200 px-3 py-2" />
        </div>
        <button type="submit" className="py-2.5 rounded-xl bg-[#00B074] text-white text-xs font-bold uppercase tracking-wider">
          + Create Set
        </button>
      </form>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100">
          {sets.map((s) => (
            <div key={s.id} className={`p-4 flex items-center justify-between gap-3 ${selectedSet?.id === s.id ? 'bg-[#E7F8F0]/60' : ''}`}>
              <div className="min-w-0">
                <div className="font-bold text-sm text-ink truncate">{s.title}</div>
                <div className="text-xs text-slate-400">Week {s.weekNumber} · {s.track} · {s.status}</div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button type="button" onClick={() => openQuestions(s)} className="px-3 py-1.5 rounded-lg bg-[#E8F4FD] text-[#2D9CDB] text-xs font-bold">
                  Questions
                </button>
                <button
                  type="button"
                  onClick={async () => {
                    await adminApi.deleteWeeklyTest(s.id);
                    if (selectedSet?.id === s.id) setSelectedSet(null);
                    loadSets();
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-[#FDECEC] text-[#FF5B5B] text-xs font-bold"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 shadow-sm p-6 space-y-5">
          {selectedSet ? (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
                <h3 className="font-heading font-extrabold text-base text-ink">{selectedSet.title}</h3>
                <label className="px-3.5 py-1.5 rounded-xl bg-[#E7F8F0] text-[#00B074] text-xs font-bold cursor-pointer">
                  ↑ Import CSV
                  <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
                </label>
              </div>

              <form onSubmit={handleAddQuestion} className="space-y-3 text-sm bg-slate-50 p-4 rounded-xl">
                <input required value={qForm.questionText} onChange={(e) => setQForm({ ...qForm, questionText: e.target.value })} placeholder="Question text..." className="w-full rounded-xl border border-slate-200 px-3 py-2 bg-white" />
                <div className="grid grid-cols-2 gap-2">
                  <input required value={qForm.optA} onChange={(e) => setQForm({ ...qForm, optA: e.target.value })} placeholder="Option A" className="rounded-xl border border-slate-200 px-3 py-1.5 bg-white" />
                  <input required value={qForm.optB} onChange={(e) => setQForm({ ...qForm, optB: e.target.value })} placeholder="Option B" className="rounded-xl border border-slate-200 px-3 py-1.5 bg-white" />
                  <input required value={qForm.optC} onChange={(e) => setQForm({ ...qForm, optC: e.target.value })} placeholder="Option C" className="rounded-xl border border-slate-200 px-3 py-1.5 bg-white" />
                  <input required value={qForm.optD} onChange={(e) => setQForm({ ...qForm, optD: e.target.value })} placeholder="Option D" className="rounded-xl border border-slate-200 px-3 py-1.5 bg-white" />
                </div>
                <div className="flex flex-wrap gap-2 items-center">
                  <select value={qForm.correctOption} onChange={(e) => setQForm({ ...qForm, correctOption: e.target.value })} className="rounded-xl border border-slate-200 px-3 py-1.5 bg-white">
                    <option value="A">Correct: A</option>
                    <option value="B">Correct: B</option>
                    <option value="C">Correct: C</option>
                    <option value="D">Correct: D</option>
                  </select>
                  <input value={qForm.explanation} onChange={(e) => setQForm({ ...qForm, explanation: e.target.value })} placeholder="Explanation..." className="flex-1 rounded-xl border border-slate-200 px-3 py-1.5 bg-white" />
                  <button type="submit" className="px-4 py-2 rounded-xl bg-[#00B074] text-white text-xs font-bold">+ Add MCQ</button>
                </div>
              </form>

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {questions.map((q, i) => (
                  <div key={q.id} className="p-3 rounded-xl border border-slate-100 text-xs">
                    <div className="font-bold text-ink">{i + 1}. {q.questionText}</div>
                    <div className="text-slate-400 mt-1">Answer: {q.correctOption}</div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-sm text-slate-400 py-12 text-center">Select a test set on the left to manage questions or import CSV.</div>
          )}
        </div>
      </div>
    </div>
  );
};
