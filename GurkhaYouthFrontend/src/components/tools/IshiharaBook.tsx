import React, { useEffect, useRef, useState } from 'react';

interface BookPlate {
  id: number;
  expected: string;
  options: string[];
  type: 'control' | 'red-green';
  fgColors: string[];
  bgColors: string[];
  hint: string;
}

const BOOK_PLATES: BookPlate[] = [
  {
    id: 1,
    expected: '12',
    options: ['12', '15', '72', "Nothing / Can't See"],
    type: 'control',
    fgColors: ['#E05A2B', '#D94E2A', '#EA783C'],
    bgColors: ['#5B7E8C', '#6A93A2', '#7BA5B4', '#4B6D7A'],
    hint: 'Control plate — visible to everyone.'
  },
  {
    id: 2,
    expected: '8',
    options: ['8', '3', '6', "Nothing / Can't See"],
    type: 'red-green',
    fgColors: ['#D95B43', '#E37356', '#C94832'],
    bgColors: ['#6E9B5B', '#84AD6F', '#5E884D', '#9BBF82'],
    hint: 'Red-green deficient viewers may see 3.'
  },
  {
    id: 3,
    expected: '29',
    options: ['29', '70', '20', "Nothing / Can't See"],
    type: 'red-green',
    fgColors: ['#DF6046', '#EC7D5B', '#C94A34'],
    bgColors: ['#719A5C', '#89B072', '#5F844C', '#A1C086'],
    hint: 'Red-green deficient viewers may see 70.'
  },
  {
    id: 4,
    expected: '5',
    options: ['5', '2', '8', "Nothing / Can't See"],
    type: 'red-green',
    fgColors: ['#6D9E57', '#80B168', '#5B8947'],
    bgColors: ['#DB6B4A', '#E68362', '#C55437', '#EDA07E'],
    hint: 'Red-green deficient viewers may see 2.'
  },
  {
    id: 5,
    expected: '74',
    options: ['74', '21', '71', "Nothing / Can't See"],
    type: 'red-green',
    fgColors: ['#72A35C', '#87B870', '#5E8C4A'],
    bgColors: ['#DF6D4A', '#EA8765', '#C85636', '#F0A484'],
    hint: 'Red-green deficient viewers may see 21.'
  },
  {
    id: 6,
    expected: '6',
    options: ['6', '8', '9', "Nothing / Can't See"],
    type: 'red-green',
    fgColors: ['#D85A45', '#E87A61', '#C24633'],
    bgColors: ['#739C5D', '#8BB274', '#5F864B', '#A3C58D'],
    hint: 'Red-green deficient viewers may see nothing.'
  },
  {
    id: 7,
    expected: '45',
    options: ['45', '48', '15', "Nothing / Can't See"],
    type: 'red-green',
    fgColors: ['#DF6248', '#EB7D63', '#C94D35'],
    bgColors: ['#6F9B5A', '#87B172', '#5C8549', '#9EC288'],
    hint: 'Red-green deficient viewers may see nothing.'
  },
  {
    id: 8,
    expected: '16',
    options: ['16', '18', '76', "Nothing / Can't See"],
    type: 'red-green',
    fgColors: ['#6F9F58', '#83B36B', '#5A8946'],
    bgColors: ['#DC6948', '#E98463', '#C75234', '#EF9E7D'],
    hint: 'Red-green deficient viewers may see nothing.'
  }
];

function createRng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function drawIshiharaPlate(canvas: HTMLCanvasElement, plate: BookPlate) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const size = 320;
  const dpr = window.devicePixelRatio || 1;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const maskCanvas = document.createElement('canvas');
  maskCanvas.width = size;
  maskCanvas.height = size;
  const mctx = maskCanvas.getContext('2d');
  if (!mctx) return;

  mctx.fillStyle = '#000';
  mctx.fillRect(0, 0, size, size);
  mctx.fillStyle = '#fff';
  mctx.textAlign = 'center';
  mctx.textBaseline = 'middle';
  mctx.font = `900 ${plate.expected.length > 1 ? 126 : 156}px "Inter", "Arial Black", sans-serif`;
  mctx.fillText(plate.expected, size / 2, size / 2 + 4);
  const maskData = mctx.getImageData(0, 0, size, size).data;

  ctx.clearRect(0, 0, size, size);
  const center = size / 2;
  const outerRadius = size / 2 - 8;

  ctx.fillStyle = '#F7F5EE';
  ctx.beginPath();
  ctx.arc(center, center, outerRadius, 0, Math.PI * 2);
  ctx.fill();

  const rng = createRng(plate.id * 9187 + 137);
  const circles: Array<{ x: number; y: number; r: number }> = [];
  const radii = [10, 8, 6.5, 5, 3.8];

  for (const baseR of radii) {
    for (let attempt = 0; attempt < 900; attempt++) {
      const r = baseR + (rng() - 0.5) * 1.4;
      const angle = rng() * Math.PI * 2;
      const dist = Math.sqrt(rng()) * (outerRadius - r - 3);
      const x = center + Math.cos(angle) * dist;
      const y = center + Math.sin(angle) * dist;

      let overlaps = false;
      for (let i = 0; i < circles.length; i++) {
        const c = circles[i];
        const dx = x - c.x;
        const dy = y - c.y;
        const minDist = r + c.r + 1.5;
        if (dx * dx + dy * dy < minDist * minDist) {
          overlaps = true;
          break;
        }
      }
      if (overlaps) continue;

      circles.push({ x, y, r });
      const px = Math.min(size - 1, Math.max(0, Math.round(x)));
      const py = Math.min(size - 1, Math.max(0, Math.round(y)));
      const isForeground = maskData[(py * size + px) * 4] > 128;
      const palette = isForeground ? plate.fgColors : plate.bgColors;
      ctx.fillStyle = palette[Math.floor(rng() * palette.length)];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}

export const IshiharaBook: React.FC = () => {
  const [stage, setStage] = useState<'cover' | 'book' | 'summary'>('cover');
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [customInput, setCustomInput] = useState('');
  const [transitioning, setTransitioning] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const currentPlate = BOOK_PLATES[index];

  useEffect(() => {
    if (stage === 'book' && canvasRef.current) {
      drawIshiharaPlate(canvasRef.current, currentPlate);
    }
  }, [stage, currentPlate]);

  useEffect(() => {
    setCustomInput(answers[currentPlate.id] || '');
  }, [currentPlate.id, answers]);

  const flipTo = (nextIdx: number) => {
    setTransitioning(true);
    window.setTimeout(() => {
      setIndex(nextIdx);
      setTransitioning(false);
    }, 140);
  };

  const selectAnswer = (val: string) => {
    setAnswers((prev) => ({ ...prev, [currentPlate.id]: val }));
    setCustomInput(val);
  };

  const handleNext = () => {
    if (index < BOOK_PLATES.length - 1) {
      flipTo(index + 1);
    } else {
      setStage('summary');
    }
  };

  const handlePrev = () => {
    if (index > 0) flipTo(index - 1);
  };

  const handleRestart = () => {
    setAnswers({});
    setCustomInput('');
    setIndex(0);
    setStage('cover');
  };

  if (stage === 'cover') {
    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden max-w-3xl mx-auto">
        <div className="bg-gradient-to-br from-brand-surface via-[#165B38] to-brand-dark text-white p-7 sm:p-10">
          <span className="inline-block px-3 py-1 rounded-sm bg-white/10 border border-white/15 text-[11px] font-bold uppercase tracking-[0.2em] text-brand-accent">
            Digital Pre-Medical Book • 8 Plates
          </span>
          <h2 className="font-heading text-2xl sm:text-3xl font-extrabold mt-3">
            Ishihara Color Vision Screening Book
          </h2>
          <p className="text-slate-200 text-sm sm:text-base mt-2 max-w-xl">
            British Army (Brigade of Gurkhas), Singapore Police Force, and Nepal Army medical boards test red-green color vision using the Ishihara book.
          </p>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div className="p-4 rounded-xl bg-subtle border border-slate-200">
              <div className="font-bold text-ink mb-1">1. Disable Night Light</div>
              <p className="text-muted text-xs leading-relaxed">
                Turn off Blue Light Filter / True Tone / Night Light and set normal screen brightness.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-subtle border border-slate-200">
              <div className="font-bold text-ink mb-1">2. Viewing Distance &amp; Pace</div>
              <p className="text-muted text-xs leading-relaxed">
                Sit ~60–75 cm from your screen and answer within 3–5 seconds per plate.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <p className="text-xs text-muted max-w-md">
              Preliminary self-screening only. Screen calibration differs from printed clinical Ishihara books.
            </p>
            <button
              type="button"
              onClick={() => setStage('book')}
              className="px-6 py-3 rounded-xl bg-brand-crimson hover:bg-brand-crimson/90 text-white font-bold text-sm shadow-sm transition-colors"
            >
              Open Ishihara Book →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'summary') {
    const score = BOOK_PLATES.filter(
      (p) => (answers[p.id] || '').trim().toLowerCase() === p.expected.toLowerCase()
    ).length;
    const allCorrect = score === BOOK_PLATES.length;

    return (
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8 max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-5 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-crimson">
              Screening Complete
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink mt-1">
              {score} / {BOOK_PLATES.length} Plates Correct
            </h2>
          </div>
          <span
            className={`px-4 py-2 rounded-full text-xs font-extrabold uppercase tracking-wider self-start sm:self-center ${
              allCorrect
                ? 'bg-[#E7F8F0] text-[#165B38] border border-[#165B38]/20'
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }`}
          >
            {allCorrect ? 'Normal Color Vision Indicated' : 'Formal Clinic Check Recommended'}
          </span>
        </div>

        <div
          className={`p-4 rounded-xl border text-sm font-medium ${
            allCorrect
              ? 'bg-[#E7F8F0] border-[#165B38]/20 text-[#165B38]'
              : 'bg-amber-50 border-amber-200 text-amber-900'
          }`}
        >
          {allCorrect
            ? 'Normal color vision indicated on this screening.'
            : 'Possible red-green color vision difficulty detected. Visit an eye clinic for an official printed Ishihara book test before selection.'}
        </div>

        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-sm">
            <thead className="bg-subtle text-xs uppercase tracking-wider text-muted border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Plate #</th>
                <th className="px-4 py-3">Your Answer</th>
                <th className="px-4 py-3">Normal Vision</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {BOOK_PLATES.map((p) => {
                const userAns = answers[p.id] || '—';
                const ok = userAns.trim().toLowerCase() === p.expected.toLowerCase();
                return (
                  <tr key={p.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-bold text-ink">Plate {p.id}</td>
                    <td className="px-4 py-3 text-ink">{userAns}</td>
                    <td className="px-4 py-3 font-bold text-[#165B38]">{p.expected}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          ok ? 'bg-[#E7F8F0] text-[#165B38]' : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {ok ? 'Correct' : 'Missed'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-2">
          <p className="text-xs text-muted max-w-xl">
            <strong>Medical Disclaimer:</strong> Digital displays vary in brightness and color calibration. This interactive book is for preliminary self-check only and does not replace an official optometrist or military medical board examination.
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="px-5 py-2.5 rounded-xl bg-[#165B38] hover:bg-[#11472c] text-white text-sm font-bold shrink-0 transition-colors"
          >
            Restart Book
          </button>
        </div>
      </div>
    );
  }

  const progressPct = ((index + 1) / BOOK_PLATES.length) * 100;
  const selectedVal = answers[currentPlate.id] || '';

  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-sm max-w-4xl mx-auto overflow-hidden">
      {/* Book Top Progress Bar */}
      <div className="px-6 py-4 bg-subtle border-b border-slate-200 space-y-2">
        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted">
          <span>
            Plate {index + 1} of {BOOK_PLATES.length}
          </span>
          <span>{currentPlate.type === 'control' ? 'Control Plate' : 'Red-Green Screening'}</span>
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#165B38] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Book Spread */}
      <div
        className={`p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center transition-opacity duration-200 ${
          transitioning ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="md:col-span-6 flex flex-col items-center justify-center bg-[#FAF8F2] rounded-xl border border-slate-200 p-5">
          <canvas
            ref={canvasRef}
            className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] rounded-full shadow-md"
          />
        </div>

        <div className="md:col-span-6 space-y-5">
          <div>
            <h3 className="font-heading text-xl font-extrabold text-ink">
              What number do you see?
            </h3>
            <p className="text-xs text-muted mt-1">
              Answer within 3–5 seconds using a quick-select button or by typing below.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {currentPlate.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => selectAnswer(opt)}
                className={`px-4 py-3 rounded-xl border text-sm font-bold transition-all ${
                  selectedVal === opt
                    ? 'bg-[#165B38] text-white border-[#165B38] shadow-sm'
                    : 'bg-white text-ink border-slate-200 hover:border-[#165B38]/50 hover:bg-slate-50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5">
              Or Type Number
            </label>
            <input
              type="text"
              value={customInput}
              onChange={(e) => {
                setCustomInput(e.target.value);
                setAnswers((prev) => ({ ...prev, [currentPlate.id]: e.target.value }));
              }}
              placeholder="Type number you see..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B38]/30"
            />
          </div>

          <div className="flex items-center justify-between gap-3 pt-2">
            <button
              type="button"
              disabled={index === 0}
              onClick={handlePrev}
              className="px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-muted hover:bg-slate-50 disabled:opacity-40"
            >
              ← Previous Plate
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="px-6 py-2.5 rounded-xl bg-brand-crimson hover:bg-brand-crimson/90 text-white text-sm font-bold shadow-sm transition-colors"
            >
              {index === BOOK_PLATES.length - 1 ? 'Finish & View Summary →' : 'Next Plate →'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
