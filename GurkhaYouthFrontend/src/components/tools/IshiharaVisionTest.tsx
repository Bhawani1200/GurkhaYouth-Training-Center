import React, { useEffect, useRef, useState } from 'react';

interface PlateConfig {
  id: number;
  expected: string;
  options: string[];
  type: 'control' | 'red-green';
  fgColors: string[];
  bgColors: string[];
  note: string;
}

const PLATES: PlateConfig[] = [
  {
    id: 1,
    expected: '12',
    options: ['12', '15', '72', 'I see nothing'],
    type: 'control',
    fgColors: ['#E05A2B', '#D94E2A', '#EA783C'],
    bgColors: ['#5B7E8C', '#6A93A2', '#7BA5B4', '#4B6D7A'],
    note: 'Control plate: everyone with normal or color-deficient vision should read 12.'
  },
  {
    id: 2,
    expected: '8',
    options: ['8', '3', '6', 'I see nothing'],
    type: 'red-green',
    fgColors: ['#D95B43', '#E37356', '#C94832'],
    bgColors: ['#6E9B5B', '#84AD6F', '#5E884D', '#9BBF82'],
    note: 'Tests red-green color discrimination.'
  },
  {
    id: 3,
    expected: '29',
    options: ['29', '70', '20', 'I see nothing'],
    type: 'red-green',
    fgColors: ['#DF6046', '#EC7D5B', '#C94A34'],
    bgColors: ['#719A5C', '#89B072', '#5F844C', '#A1C086'],
    note: 'Commonly misread as 70 by red-green color-deficient viewers.'
  },
  {
    id: 4,
    expected: '5',
    options: ['5', '2', '8', 'I see nothing'],
    type: 'red-green',
    fgColors: ['#6D9E57', '#80B168', '#5B8947'],
    bgColors: ['#DB6B4A', '#E68362', '#C55437', '#EDA07E'],
    note: 'Inverted green-on-red plate.'
  },
  {
    id: 5,
    expected: '74',
    options: ['74', '21', '71', 'I see nothing'],
    type: 'red-green',
    fgColors: ['#72A35C', '#87B870', '#5E8C4A'],
    bgColors: ['#DF6D4A', '#EA8765', '#C85636', '#F0A484'],
    note: 'Tests subtle green-on-orange/red separation.'
  },
  {
    id: 6,
    expected: '6',
    options: ['6', '9', '8', 'I see nothing'],
    type: 'red-green',
    fgColors: ['#D95B43', '#E47659', '#C44731'],
    bgColors: ['#6B9A5D', '#83B073', '#5A854D', '#9BC288'],
    note: 'Final red-green discrimination check.'
  }
];

function createSeededRng(seed: number) {
  let s = seed * 9301 + 49297;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

const IshiharaCanvas: React.FC<{ plate: PlateConfig }> = ({ plate }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const size = 280;
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Build offscreen mask for the expected number
    const mask = document.createElement('canvas');
    mask.width = size;
    mask.height = size;
    const mctx = mask.getContext('2d');
    if (!mctx) return;

    mctx.fillStyle = '#000';
    mctx.fillRect(0, 0, size, size);
    mctx.fillStyle = '#FFF';
    mctx.font = `900 ${plate.expected.length > 1 ? 116 : 138}px Montserrat, Arial, sans-serif`;
    mctx.textAlign = 'center';
    mctx.textBaseline = 'middle';
    mctx.fillText(plate.expected, size / 2, size / 2 + 4);
    const maskData = mctx.getImageData(0, 0, size, size).data;

    ctx.clearRect(0, 0, size, size);

    const rng = createSeededRng(plate.id * 137);
    const circles: Array<{ x: number; y: number; r: number }> = [];
    const center = size / 2;
    const maxR = size / 2 - 6;

    for (let attempt = 0; attempt < 4200 && circles.length < 780; attempt++) {
      const r = 3.2 + rng() * 6.8;
      const angle = rng() * Math.PI * 2;
      const dist = Math.sqrt(rng()) * (maxR - r);
      const x = center + Math.cos(angle) * dist;
      const y = center + Math.sin(angle) * dist;

      let overlaps = false;
      for (let i = 0; i < circles.length; i++) {
        const c = circles[i];
        const dx = c.x - x;
        const dy = c.y - y;
        if (dx * dx + dy * dy < (c.r + r + 1.3) * (c.r + r + 1.3)) {
          overlaps = true;
          break;
        }
      }
      if (overlaps) continue;
      circles.push({ x, y, r });

      const px = Math.min(size - 1, Math.max(0, Math.round(x)));
      const py = Math.min(size - 1, Math.max(0, Math.round(y)));
      const isFg = maskData[(py * size + px) * 4] > 128;

      const palette = isFg ? plate.fgColors : plate.bgColors;
      ctx.fillStyle = palette[Math.floor(rng() * palette.length)];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }, [plate]);

  return (
    <canvas
      ref={canvasRef}
      className="w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] rounded-full bg-white shadow-inner border border-slate-200 mx-auto block"
    />
  );
};

export const IshiharaVisionTest: React.FC = () => {
  const [step, setStep] = useState<'intro' | 'test' | 'result'>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [customInput, setCustomInput] = useState('');

  const currentPlate = PLATES[currentIdx];

  const submitAnswer = (ans: string) => {
    const clean = ans.trim() || 'I see nothing';
    const nextAnswers = { ...answers, [currentPlate.id]: clean };
    setAnswers(nextAnswers);
    setCustomInput('');
    if (currentIdx + 1 < PLATES.length) {
      setCurrentIdx((i) => i + 1);
    } else {
      setStep('result');
    }
  };

  const resetTest = () => {
    setAnswers({});
    setCurrentIdx(0);
    setCustomInput('');
    setStep('intro');
  };

  const score = PLATES.filter((p) => (answers[p.id] || '').trim() === p.expected).length;

  return (
    <div className="space-y-6">
      {step === 'intro' && (
        <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-10 shadow-sm max-w-3xl mx-auto space-y-6">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-brand-crimson">
              Pre-Medical Vision Screening
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-ink mt-1">
              Ishihara Color Vision Check
            </h2>
            <p className="text-sm text-muted mt-2 leading-relaxed">
              Normal red-green color vision is mandatory for Singapore Police Force (GC) and British Army medical clearance.
            </p>
          </div>

          <div className="bg-subtle border border-slate-200 rounded-sm p-5 space-y-2.5 text-sm text-ink">
            <div className="font-bold uppercase text-xs tracking-wider text-brand-surface">
              Before You Start:
            </div>
            <ul className="list-disc pl-5 space-y-1.5 text-muted">
              <li>Turn off Night Light, True Tone, or Blue Light filters on your phone/laptop.</li>
              <li>Set your screen brightness to a comfortable normal level.</li>
              <li>Sit approximately <strong>60–75 cm</strong> away from the screen.</li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <span className="text-xs text-muted">6 interactive dot-matrix plates · Takes ~1 minute</span>
            <button
              type="button"
              onClick={() => setStep('test')}
              className="px-7 py-3 rounded-sm bg-brand-crimson hover:bg-brand-accent text-white text-xs font-bold uppercase tracking-wider shadow transition"
            >
              Start Vision Check →
            </button>
          </div>
        </div>
      )}

      {step === 'test' && (
        <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-10 shadow-sm max-w-3xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-crimson">
              Plate {currentIdx + 1} of {PLATES.length}
            </span>
            <button
              type="button"
              onClick={resetTest}
              className="text-xs font-bold text-muted hover:text-ink underline"
            >
              Restart
            </button>
          </div>

          <IshiharaCanvas plate={currentPlate} />

          <div className="text-center">
            <h3 className="font-heading text-lg font-extrabold text-ink">
              What number do you see inside the circle?
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {currentPlate.options.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => submitAnswer(opt)}
                className="py-3 px-4 rounded-sm border border-slate-300 bg-white hover:bg-brand-surface hover:text-white hover:border-brand-surface text-sm font-bold transition"
              >
                {opt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (customInput.trim()) submitAnswer(customInput);
            }}
            className="flex gap-2 pt-2 border-t border-slate-100"
          >
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              placeholder="Or type the number you see..."
              className="flex-1 rounded-sm border border-slate-300 px-4 py-2.5 text-sm focus:border-brand-crimson focus:outline-none"
            />
            <button
              type="submit"
              className="px-5 py-2.5 rounded-sm bg-brand-surface hover:bg-brand-crimson text-white text-xs font-bold uppercase tracking-wider transition"
            >
              Next →
            </button>
          </form>
        </div>
      )}

      {step === 'result' && (
        <div className="bg-white border border-slate-200 rounded-sm p-6 sm:p-10 shadow-sm max-w-4xl mx-auto space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-5">
            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-brand-crimson">
                Screening Summary
              </div>
              <h2 className="font-heading text-3xl font-extrabold text-ink mt-1">
                {score} / {PLATES.length} Plates Correct
              </h2>
            </div>
            <button
              type="button"
              onClick={resetTest}
              className="px-5 py-2.5 rounded-sm bg-brand-surface hover:bg-brand-crimson text-white text-xs font-bold uppercase tracking-wider transition"
            >
              Retake Test
            </button>
          </div>

          <div
            className={`p-4 rounded-sm border text-sm ${
              score === PLATES.length
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-amber-50 border-amber-200 text-amber-950'
            }`}
          >
            {score === PLATES.length ? (
              <span>
                <strong>All plates read accurately!</strong> You passed all {PLATES.length} preliminary screening plates.
              </span>
            ) : (
              <span>
                <strong>Notice:</strong> You missed {PLATES.length - score} plate(s). Because screen calibration affects colors, we recommend booking a formal printed Ishihara book test with a licensed optometrist.
              </span>
            )}
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-sm">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-subtle text-xs font-extrabold uppercase tracking-wider text-ink border-b border-slate-200">
                  <th className="py-3 px-4">Plate</th>
                  <th className="py-3 px-4">Your Answer</th>
                  <th className="py-3 px-4">Expected</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PLATES.map((p) => {
                  const userAns = answers[p.id] || '—';
                  const ok = userAns === p.expected;
                  return (
                    <tr key={p.id}>
                      <td className="py-3 px-4 font-bold text-ink">Plate #{p.id}</td>
                      <td className="py-3 px-4">{userAns}</td>
                      <td className="py-3 px-4 font-bold">{p.expected}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2.5 py-0.5 rounded-sm text-xs font-bold ${
                            ok ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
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

          <p className="text-xs text-muted bg-subtle border border-slate-200 p-3.5 rounded-sm">
            <strong>Medical Disclaimer:</strong> Digital displays vary in color calibration and brightness. This online check is for preliminary self-awareness only and does not replace an official military or optometrist Ishihara examination.
          </p>
        </div>
      )}
    </div>
  );
};
