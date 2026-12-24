import React, { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { publicApi } from '../../services/api';
import type { PracticeSetDetail, PracticeSetSummary } from '../../types';
import { WeeklyPapersSection } from '../../components/notices/WeeklyPapersSection';

export const PracticeListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const track = searchParams.get('track') || 'ALL';
  const category = searchParams.get('category') || 'ALL';
  const [sets, setSets] = useState<PracticeSetSummary[]>([]);

  useEffect(() => {
    publicApi.getPracticeSets(track, category).then(setSets).catch(() => {});
  }, [track, category]);

  return (
    <>
      <section className="bg-brand-surface text-white py-20 pt-24">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-sm font-bold uppercase tracking-[0.2em] text-brand-accent">Open Access — No Login Required</div>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold mt-2">Weekly Practice Questions Portal</h1>
          <p className="text-slate-300 mt-3 max-w-2xl text-base sm:text-lg">Practice Mathematics, English, GK, IQ reasoning, and Interview prompts every week. Supports English &amp; Nepali (देवनागरी).</p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="bg-subtle border border-slate-200 rounded p-4 flex flex-wrap gap-4">
          <select value={track} onChange={(e) => setSearchParams({ track: e.target.value, category })} className="rounded-sm border border-slate-300 px-3 py-2 text-sm bg-white">
            <option value="ALL">All Tracks</option>
            <option value="BRITISH_ARMY">British Army</option>
            <option value="SINGAPORE_POLICE">Singapore Police Force</option>
            <option value="COMBINED">Combined</option>
          </select>
          <select value={category} onChange={(e) => setSearchParams({ track, category: e.target.value })} className="rounded-sm border border-slate-300 px-3 py-2 text-sm bg-white">
            <option value="ALL">All Categories</option>
            {['Combined', 'English', 'Mathematics', 'General Knowledge', 'IQ/Reasoning', 'Interview'].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {sets.map((s) => (
            <article key={s.id} className="bg-white rounded border border-slate-200 p-6 shadow-sm flex flex-col">
              <div className="flex items-center justify-between text-xs mb-3">
                <span className="px-2.5 py-1 rounded-sm bg-brand-crimson text-white font-bold">Week {s.weekNumber}</span>
                <span className={s.answersUnlocked ? 'text-emerald-700 font-semibold' : 'text-amber-700 font-semibold'}>
                  {s.answersUnlocked ? '🔓 Unlocked' : '🔒 Locked'}
                </span>
              </div>
              <h2 className="font-heading font-bold text-lg text-ink">{s.title}</h2>
              <p className="text-sm text-muted mt-2 flex-1">{s.description}</p>
              <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-muted flex justify-between">
                <span>{s.category} • {s.durationMinutes} mins</span>
                <span>{s.questionCount} Qs</span>
              </div>
              <Link to={`/practice/${s.slug}`} className="mt-4 block text-center py-2.5 rounded-sm bg-brand-surface hover:bg-brand-crimson text-white text-xs font-bold uppercase tracking-wider transition">
                Open Practice Runner →
              </Link>
            </article>
          ))}
        </div>

        <div className="pt-8 border-t border-slate-200">
          <WeeklyPapersSection />
        </div>
      </section>
    </>
  );
};

export const PracticeRunnerPage: React.FC = () => {
  const { slug } = useParams();
  const [detail, setDetail] = useState<PracticeSetDetail | null>(null);
  const [secondsLeft, setSecondsLeft] = useState(1800);
  const [running, setRunning] = useState(false);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [openModels, setOpenModels] = useState<Record<number, boolean>>({});
  const [submittedScore, setSubmittedScore] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    publicApi.getPracticeSet(slug).then((d) => {
      setDetail(d);
      setSecondsLeft((d.practiceSet.durationMinutes || 30) * 60);
    }).catch(() => {});
  }, [slug]);

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(t);
  }, [running]);

  if (!detail) return <div className="p-16 text-center text-muted">Loading practice set...</div>;
  const { practiceSet, questions } = detail;
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const submitAll = () => {
    const mcqs = questions.filter((q) => q.questionType === 'MCQ');
    if (practiceSet.answersUnlocked) {
      let correct = 0;
      mcqs.forEach((q) => { if (answers[q.id] === q.correctOption) correct++; });
      setSubmittedScore(`Your MCQ Score: ${correct} / ${mcqs.length}`);
    } else {
      const answered = mcqs.filter((q) => answers[q.id]).length;
      setSubmittedScore(`Attempt recorded (${answered}/${mcqs.length} answered). Official answers unlock on ${new Date(practiceSet.answerReleaseAt).toLocaleString()}.`);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <Link to="/practice" className="text-sm font-bold text-brand-crimson hover:underline">← Back to Weekly Practice</Link>
      <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink mt-3">{practiceSet.title}</h1>
      <p className="text-sm text-muted mt-1">{practiceSet.description}</p>

      {!practiceSet.answersUnlocked && (
        <div className="my-5 p-4 rounded bg-amber-50 border border-amber-300 text-amber-900 text-sm">
          🔒 <strong>Answers Locked:</strong> Official answers &amp; Answer Key PDF unlock on {new Date(practiceSet.answerReleaseAt).toLocaleString()}.
        </div>
      )}

      <div className="sticky top-16 z-30 bg-white border border-slate-200 rounded p-4 shadow-sm my-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-2xl font-extrabold text-brand-surface">{mins}:{secs}</span>
          <button type="button" onClick={() => setRunning(true)} className="px-3 py-1.5 rounded-sm bg-brand-surface text-white text-xs font-bold">Start</button>
          <button type="button" onClick={() => setRunning(false)} className="px-3 py-1.5 rounded-sm bg-slate-100 text-ink text-xs font-bold">Pause</button>
          <button type="button" onClick={() => { setRunning(false); setSecondsLeft((practiceSet.durationMinutes || 30) * 60); }} className="px-3 py-1.5 rounded-sm border text-xs font-bold">Reset</button>
        </div>
        <div className="flex gap-2">
          {practiceSet.questionPdfUrl && <a href={practiceSet.questionPdfUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-sm bg-slate-100 text-xs font-bold">📄 Question PDF</a>}
          {practiceSet.answersUnlocked && practiceSet.answerPdfUrl && <a href={practiceSet.answerPdfUrl} target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-sm bg-emerald-100 text-emerald-900 text-xs font-bold">✅ Answer PDF</a>}
        </div>
      </div>

      <div className="space-y-6">
        {questions.map((q, idx) => {
          const opts: Array<{ key: string; text: string }> = q.optionsJson ? JSON.parse(q.optionsJson) : [];
          return (
            <div key={q.id} className="bg-white border border-slate-200 rounded p-6 shadow-sm">
              <div className="text-xs font-bold uppercase text-brand-crimson mb-2">Question {q.questionOrder || idx + 1} • {q.questionType}</div>
              <div className="font-semibold text-ink whitespace-pre-line">{q.questionText}</div>
              {q.questionType === 'MCQ' ? (
                <div className="mt-4 space-y-2">
                  {opts.map((o) => (
                    <label key={o.key} className="flex items-center gap-3 p-3 rounded border border-slate-200 cursor-pointer hover:bg-subtle">
                      <input type="radio" name={`q_${q.id}`} value={o.key} checked={answers[q.id] === o.key} onChange={() => setAnswers({ ...answers, [q.id]: o.key })} />
                      <span className="text-sm"><strong>{o.key}.</strong> {o.text}</span>
                    </label>
                  ))}
                  {practiceSet.answersUnlocked && (
                    <button type="button" onClick={() => setChecked({ ...checked, [q.id]: true })} className="mt-2 px-4 py-1.5 rounded-sm bg-slate-100 text-xs font-bold">
                      Check Answer
                    </button>
                  )}
                  {checked[q.id] && practiceSet.answersUnlocked && (
                    <div className={`mt-2 p-3 rounded text-sm ${answers[q.id] === q.correctOption ? 'bg-emerald-50 text-emerald-800' : 'bg-red-50 text-red-700'}`}>
                      {answers[q.id] === q.correctOption ? 'Correct!' : `Incorrect. Correct option: ${q.correctOption}`} {q.explanation && `— ${q.explanation}`}
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <textarea rows={3} placeholder="Write your response..." className="w-full rounded border border-slate-300 p-3 text-sm" />
                  {practiceSet.answersUnlocked && q.modelAnswer && (
                    <>
                      <button type="button" onClick={() => setOpenModels({ ...openModels, [q.id]: !openModels[q.id] })} className="px-4 py-1.5 rounded-sm bg-slate-100 text-xs font-bold">
                        View Model Answer ▾
                      </button>
                      {openModels[q.id] && <div className="p-3 rounded bg-emerald-50 text-emerald-900 text-sm">{q.modelAnswer}</div>}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 text-center space-y-4">
        <button type="button" onClick={submitAll} className="px-8 py-3.5 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white font-bold text-sm uppercase tracking-wider">
          Submit Practice Set
        </button>
        {submittedScore && <div className="p-4 rounded bg-subtle border border-slate-200 font-bold text-ink">{submittedScore}</div>}
      </div>
    </div>
  );
};
